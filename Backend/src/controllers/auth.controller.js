const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require("../services/email.service")
const tokenBlacklistModel = require("../models/blacklist.model")
const bcrypt = require("bcryptjs")
const accountModel = require("../models/account.model");

/**
 * - user register controller
 * - POST /api/auth/register
*/
async function userRegisterController(req, res) {
    const { email, password, name } = req.body

    const isExist = await userModel.findOne({
        email: email
    })
    if (isExist) {
        return res.status(422).json({
            message: "User already exists with email.",
            status: "failed"
        })
    }
    const user = await userModel.create({
        email, password, name
    })
    const account = await accountModel.create({
        user: user._id
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })

    res.cookie("token", token)

    res.status(201).json({
        token,
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        account
    })

    await emailService.sendRegistrationEmail(user.email, user.name)
}

/**
 * - user login controller
 * - POST /api/auth/login
 */
async function userLoginController(req, res) {
    const { email, password } = req.body;

    // Retrieves the user AND explicitly selects the password field (which is normally hidden)
    const user = await userModel.findOne({ email }).select("+password")
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isValid = await user.comparePassword(password); // Uses the custom method created in the schema.
    if (!isValid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '3d' });
    res.cookie('token', token);
    return res.status(200).json({ user, token });
};

/**
 * - set transaction PIN controller
 * - POST /api/auth/transaction-pin
 */
async function manageTransactionPinController(req, res) {

    const {
        currentPin,
        newPin,
        confirmPin
    } = req.body;

    // 1. Check new PIN and confirmation
    if (!newPin || !confirmPin) {
        return res.status(400).json({
            message: "New PIN and confirmation PIN are required"
        });
    }

    // 2. New PIN must be exactly 4 digits
    if (!/^\d{4}$/.test(newPin)) {
        return res.status(400).json({
            message: "PIN must be exactly 4 digits"
        });
    }

    // 3. New PINs must match
    if (newPin !== confirmPin) {
        return res.status(400).json({
            message: "New PINs do not match"
        });
    }

    // 4. Find logged-in user
    // transactionPin must be explicitly selected
    const user = await userModel
        .findById(req.user._id)
        .select("+transactionPin");

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    // 5. Check whether PIN already exists
    const hasExistingPin = Boolean(user.transactionPin);

    // 6. If PIN exists, verify current PIN
    if (hasExistingPin) {

        if (!currentPin) {
            return res.status(400).json({
                message: "Current PIN is required"
            });
        }

        if (!/^\d{4}$/.test(currentPin)) {
            return res.status(400).json({
                message: "Current PIN must be exactly 4 digits"
            });
        }

        const isCurrentPinValid = await bcrypt.compare(
            currentPin,
            user.transactionPin
        );

        if (!isCurrentPinValid) {
            return res.status(401).json({
                message: "Current PIN is incorrect"
            });
        }
    }

    // 7. Hash new PIN
    const hashedPin = await bcrypt.hash(newPin, 10);

    // 8. Save new PIN
    user.transactionPin = hashedPin;

    await user.save();

    // 9. Return appropriate response
    return res.status(200).json({
        message: hasExistingPin
            ? "Transaction PIN updated successfully"
            : "Transaction PIN created successfully"
    });
}
async function getTransactionPinStatusController(req, res) {

    const user = await userModel
        .findById(req.user._id)
        .select("+transactionPin");

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    return res.status(200).json({
        hasTransactionPin: Boolean(user.transactionPin)
    });
}

async function verifyTransactionPinController(req, res) {

    const { pin } = req.body;

    if (!pin) {
        return res.status(400).json({
            message: "Transaction PIN is required"
        });
    }

    if (!/^\d{4}$/.test(pin)) {
        return res.status(400).json({
            message: "Transaction PIN must be exactly 4 digits"
        });
    }

    const user = await userModel
        .findById(req.user._id)
        .select("+transactionPin");

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (!user.transactionPin) {
        return res.status(400).json({
            message: "Transaction PIN has not been set"
        });
    }

    const isValid = await bcrypt.compare(
        pin,
        user.transactionPin
    );

    if (!isValid) {
        return res.status(401).json({
            message: "Invalid transaction PIN"
        });
    }

    return res.status(200).json({
        message: "Transaction PIN verified successfully"
    });
}
/**
 * - User Logout Controller
 * - POST /api/auth/logout
 */

async function userLogoutController(req, res) {
    const token =
        req.cookies.token ||
        req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(200).json({
            message: "User logged out successfully"
        });
    }

    res.clearCookie("token");

    await tokenBlacklistModel.create({
        token: token
    })

    return res.status(200).json({
        message: "User logged out successfully"
    });
}

module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController,
    manageTransactionPinController,
    getTransactionPinStatusController,
    verifyTransactionPinController
}