const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require("../services/email.service")
const tokenBlacklistModel = require("../models/blacklist.model")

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

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })

    res.cookie("token", token)

    res.status(201).json({
        token,
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        }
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
        token:token
    })

    return res.status(200).json({
        message: "User logged out successfully"
    });
}

module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController
}