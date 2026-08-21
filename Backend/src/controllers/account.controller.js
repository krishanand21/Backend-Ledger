const accountModel = require("../models/account.model");

async function createAccountController(req, res) {

    const user = req.user;

    const account = await accountModel.create({
        user: user._id
    })

    res.status(201).json({
        account
    })

}

async function getUserAccountsController(req, res) {

    const accounts = await accountModel.find({
        user: req.user._id
    });

    const accountsWithBalance = await Promise.all(

        accounts.map(async (account) => {

            const balance = await account.getBalance();

            return {
                ...account.toObject(),
                balance
            };

        })

    );

    res.status(200).json({
        accounts: accountsWithBalance
    });

}

async function getAccountBalanceController(req, res) {


    const account = await accountModel.findOne({
        user: req.user._id
    });

    if (!account) {
        return res.status(404).json({
            message: "Account not found"
        });
    }

    const balance = await account.getBalance();

    return res.status(200).json({
        accountId: account._id,
        balance: balance,
    });
}


module.exports = {
    createAccountController,
    getUserAccountsController,
    getAccountBalanceController
}