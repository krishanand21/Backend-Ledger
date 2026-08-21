const transactionModel = require("src/models/transaction.model")
const ledgerModel = require("src/models/ledger.model")
const accountModel = require("src/models/account.model")
const emailService = require("../services/email.service")
const mongoose = require("mongoose")

/**
 * ✨ Create a new transaction
 * THE 10-STEP TRANSFER FLOW:
 * 1. Validate request
 * 2. Validate idempotency key
 * 3. Check account status
 * 4. Derive sender balance from ledger
 * 5. Create transaction (PENDING)
 * 6. Create DEBIT ledger entry
 * 7. Create CREDIT ledger entry
 * 8. Mark transaction COMPLETED
 * 9. Commit MongoDB session
 * 10. Send email notification
 */

async function createTransaction(req, res) {
    /**
     * 1. Validate request
     */
    const { toAccount, amount, idempotencyKey } = req.body

    if (!toAccount || !amount || !idempotencyKey) {
        return res.status(400).json({
            message: "toAccount, amount and idempotencyKey are required"
        });
    }
    if (typeof amount !== "number" || !Number.isFinite(amount)) {
        return res.status(400).json({
            message: "Amount must be a valid number"
        });
    }

    if (amount <= 0) {
        return res.status(400).json({
            message: "Amount must be greater than 0"
        });
    }
    if (!mongoose.Types.ObjectId.isValid(toAccount)) {
        return res.status(400).json({
            message: "Invalid receiver account ID"
        });
    }

    const fromUserAccount = await accountModel.findOne({
        user: req.user._id
    });

    const toUserAccount = await accountModel.findOne({
        _id: toAccount,
    });

    if (fromUserAccount._id.equals(toUserAccount._id)) {
        return res.status(400).json({
            message: "You cannot transfer money to your own account"
        });
    }

    if (!fromUserAccount || !toUserAccount) {
        return res.status(400).json({
            message: "Invalid account details",
        });
    }
    const fromAccount = fromUserAccount._id;
    /**
      * - Validate Idempotency Key
     */

    const isTransactionAlreadyExists = await transactionModel.findOne({
        idempotencyKey: idempotencyKey
    })

    if (isTransactionAlreadyExists) {

        if (isTransactionAlreadyExists.status === "COMPLETED") {
            return res.status(200).json({
                message: "Transaction already completed",
                transaction: isTransactionAlreadyExists
            });
        }

        if (isTransactionAlreadyExists.status === "PENDING") {
            return res.status(202).json({
                message: "Transaction is already being processed"
            });
        }

        if (isTransactionAlreadyExists.status === "FAILED") {
            return res.status(500).json({
                message: "Transaction processing failed, please retry"
            });
        }

        if (isTransactionAlreadyExists.status === "REVERSED") {
            return res.status(500).json({
                message: "Transaction was reversed, please retry"
            });
        }

    }

    /**
     * 3. Check account status
     */

    if (fromUserAccount.status !== "ACTIVE") {
        return res.status(400).json({
            message: "Your account is not active"
        });
    }

    if (toUserAccount.status !== "ACTIVE") {
        return res.status(400).json({
            message: "Receiver account is not active"
        });
    }

    /**
     * 4. Derive sender balance from ledger
     */

    const balance = await fromUserAccount.getBalance();

    if (balance < amount) {
        return res.status(400).json({
            message: `Insufficient balance. Current balance is ${balance}. Requested amount is ${amount}`
        });
    }

    let transaction, session;

    try {

        session = await mongoose.startSession();

        session.startTransaction();

        transaction = new transactionModel({
            fromAccount,
            toAccount,
            amount,
            idempotencyKey,
            status: "PENDING"
        });

        await transaction.save({ session });


        /**
         * 6. Create DEBIT ledger entry
         */

        await ledgerModel.create([{
            account: fromAccount,
            amount: amount,
            transaction: transaction._id,
            type: "DEBIT"
        }], { session });

      
        /**
         * 7. Create CREDIT ledger entry
         */

        await ledgerModel.create([{
            account: toAccount,
            amount: amount,
            transaction: transaction._id,
            type: "CREDIT"
        }], { session });


        /**
         * 8. Mark transaction COMPLETED
         */

        await transactionModel.findOneAndUpdate(
            { _id: transaction._id },
            { status: "COMPLETED" },
            { session }
        );
        transaction.status = "COMPLETED";


        /**
         * 9. Commit MongoDB transaction
         */

        await session.commitTransaction();


    } catch (error) {

        console.error("Transaction error:", error);

        if (session) {
            await session.abortTransaction();
        }

        return res.status(400).json({
            message: "Transaction failed. Please retry after some time"
        });


    } finally {

        if (session) {
            session.endSession();
        }

    }

    /**
     * 10. Send email notification
     */

    await emailService.sendTransactionEmail(
        req.user.email,
        req.user.name,
        amount,
        toAccount
    );

    return res.status(201).json({
        message: "Transaction completed successfully",
        transaction: transaction
    });

}

async function createInitialFundsTransaction(req, res) {
    const { toAccount, amount, idempotencyKey } = req.body;

    if (!toAccount || !amount || !idempotencyKey) {
        return res.status(400).json({
            message: "toAccount, amount and idempotencyKey are required"
        });
    }
    const toUserAccount = await accountModel.findOne({
        _id: toAccount,
    });

    if (!toUserAccount) {
        return res.status(400).json({
            message: "Invalid toAccount"
        });
    }

    const fromUserAccount = await accountModel.findOne({
        user: req.user._id
    });

    if (!fromUserAccount) {
        return res.status(400).json({
            message: "System user account not found"
        });
    }

    const existingTransaction = await transactionModel.findOne({
        idempotencyKey
    });

    if (existingTransaction) {
        return res.status(200).json({
            message: "Transaction already processed",
            transaction: existingTransaction
        });
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    const transaction = new transactionModel({
        fromAccount: fromUserAccount._id,
        toAccount,
        amount,
        idempotencyKey,
        status: "PENDING"
    });

    // IMPORTANT: create transaction first so transaction._id exists
    await transaction.save({ session });

    const debitLedgerEntry = await ledgerModel.create([
        {
            account: fromUserAccount._id,
            amount: amount,
            transaction: transaction._id,
            type: "DEBIT"
        }
    ], { session });

    const creditLedgerEntry = await ledgerModel.create([{
        account: toAccount,
        amount: amount,
        transaction: transaction._id,
        type: "CREDIT"
    }], { session });

    transaction.status = "COMPLETED";

    await transaction.save({ session });

    await session.commitTransaction();

    session.endSession();

    return res.status(201).json({
        message: "Initial funds transaction completed successfully",
        transaction: transaction
    });
}
async function getTransactionHistoryController(req, res, next) {

    try {
        const account = await accountModel.findOne({
            user: req.user._id
        });

        if (!account) {
            return res.status(404).json({
                message: "Account not found"
            });
        }

        const page = Number(req.query.page) || 1;

        if (page < 1) {
            return res.status(400).json({
                message: "Page must be greater than 0"
            });
        }

        const limit = Number(req.query.limit) || 5;

        if (limit < 1) {
            return res.status(400).json({
                message: "Limit must be greater than 0"
            });
        }

        if (limit > 100) {
            return res.status(400).json({
                message: "Maximum limit is 100"
            });
        }
        const { type } = req.query;
        if (type && !["CREDIT", "DEBIT"].includes(type)) {
            return res.status(400).json({
                message: "Type must be CREDIT or DEBIT"
            });
        }

        const skip = (page - 1) * limit;

        const filter = {
            account: account._id
        };

        if (type) {
            filter.type = type;
        }

        const totalTransactions = await ledgerModel.countDocuments(filter);

        const totalPages = Math.ceil(totalTransactions / limit);

        if (page > totalPages && totalTransactions > 0) {
            return res.status(400).json({
                message: "Invalid page number"
            });
        }

        const hasNextPage = page < totalPages;
        const hasPreviousPage = page > 1;

        const history = await ledgerModel
            .find(filter)
            .populate("transaction")
            .sort({
                createdAt: -1
            })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            currentPage: page,
            limit,
            totalTransactions,
            totalPages,
            hasNextPage,
            hasPreviousPage,
            history
        });

    } catch (error) {

        next(error);

    }
}
async function getTransactionDetailsController(req, res) {

    const account = await accountModel.findOne({
        user: req.user._id
    });
    if (!account) {
        return res.status(404).json({
            message: "Account not found"
        });
    }

    const { transactionId } = req.params;
    const ledger = await ledgerModel.findOne({
        account: account._id,
        transaction: transactionId
    }).populate("transaction");
    if (!ledger) {
        return res.status(404).json({
            message: "Transaction not found"
        });
    }
    return res.status(200).json({
        transaction: ledger
    });
}
module.exports = {
    createTransaction,
    createInitialFundsTransaction,
    getTransactionHistoryController,
    getTransactionDetailsController
}