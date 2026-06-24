const mongoose = require("mongoose")
const ledgerModel = require("../models/ledger.model")

const accountSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "Account must be registered with a user"],
        index: true, //helps to find user easily from the DB. Uses B+ Tree data structure
        
    },
    status: {
        type: String,
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Status can be either ACTIVE, FROZEN or CLOSED"
        },
        default: "ACTIVE"
    },
    currency: {
        type: String,
        required: [true, "Currency is required for creating an account"],
        default: "INR"
    }
}, { timestamps: true })

accountSchema.index({ user: 1, status: 1 }) //Compound index

accountSchema.methods.getBalance = async function () {
    const ledgerModel = require('./ledger.model');
    const balanceData = await ledgerModel.aggregate([
        { $match: { account: this._id } }, // Matches all ledgers for this specific account
        {
            $group: {
                _id: null,
                totalCredit: {
                    $sum:
                    {
                        $cond: [{ $eq: ['$type', 'CREDIT'] }, '$amount', 0]
                    }
                }, // Sums if type is credit
                totalDebit: {
                    $sum: {
                        $cond: [{ $eq: ['$type', 'DEBIT'] }, '$amount', 0]
                    }
                }    // Sums if type is debit
            }
        },
        {
            $project: { balance: { $subtract: ['$totalCredit', '$totalDebit'] } } // Calculates final balance
        }
    ]);
    return balanceData.length > 0 ? balanceData[0].balance : 0; // Returns 0 if no ledgers exist
};


module.exports = mongoose.model("account", accountSchema)