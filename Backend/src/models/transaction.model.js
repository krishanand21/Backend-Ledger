const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({
    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "Transaction must be assosiated with a from account"],
        index: true
    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "Transaction must be assosiated with a to account"],
        index: true
    },
    status: {
        type: String,
        enum: {
            values: ["PENDING", "COMPLETED", "FAILED", "REVERSED"],
            message: "Status can be either PENDING, COMPLETED, FAILED or REVERSED",
        },
        default: "PENDING"
    },
    amount: {
        type: Number,
        required: [true, "Amount is required for creating a transaction"],
        min: [0, "Transaction amount cannot be negative"]
    },
    
    idempotencyKey: {
        type: String,
        required: [true, "Idempotency Key is reuired for creating a transaction"],
        index: true,
        unique: true
    } //An Idempotency Key is a unique identifier used to ensure that the same transaction or request is processed only once. It prevents duplicate operations that may occur due to network failures, retries, timeouts, or multiple button clicks. Before processing a request, the server checks whether a transaction with the same idempotency key already exists. If it exists, the server returns the previous result instead of creating a new transaction, thereby maintaining data consistency and preventing duplicate payments or transfers.
}, {
    timestamps: true
})

const transactionModel = mongoose.model("transaction", transactionSchema)

module.exports = transactionModel