const express = require ("express")
const router = express.Router()
const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middleware/auth.middleware");

/*POST /api/auth/register */
router.post("/register", authController.userRegisterController)

/*POST /api/auth/login */
router.post("/login", authController.userLoginController)

/*POST /api/auth/logout */
router.post("/logout", authController.userLogoutController)

/* POST /api/auth/transaction-pin */
router.post(
    "/transaction-pin",
    authMiddleware.authMiddleware,
    authController.manageTransactionPinController
);

/* POST /api/auth//verify-transaction-pin */
router.post(
    "/verify-transaction-pin",
    authMiddleware.authMiddleware,
    authController.verifyTransactionPinController
);

router.get(
    "/transaction-pin/status",
    authMiddleware.authMiddleware,
    authController.getTransactionPinStatusController
);

module.exports = router