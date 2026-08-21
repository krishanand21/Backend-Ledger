const express = require("express")
const cookieParser = require("cookie-parser")
const errorMiddleware = require("./middleware/error.middleware");
const cors = require("cors");

const app = express()

app.use(express.json())
app.use(cors());
app.use(cookieParser())

/**
 * - Routes required
 */
const authRouter = require("./routes/auth.routes")
const accountRouter = require("./routes/account.routes")
const transactionRoutes = require("./routes/transaction.routes")

/**
 * - Routes used
 */

app.get("/health", (req, res) => {
    res.json({ status: "ok", service: "ledger-backend" });
});

app.use("/api/auth", authRouter)
app.use("/api/accounts", accountRouter)
app.use("/api/transactions", transactionRoutes)

app.use(errorMiddleware);




module.exports = app