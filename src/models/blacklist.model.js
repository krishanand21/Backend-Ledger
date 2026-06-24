const mongoose = require("mongoose")

const tokenBlacklistSchema = new mongoose.Schema({
    token: { 
        type: String, 
        required: [true, "Token is required to blacklist"], 
        unique: [true, "Token is already blacklisted"] 
    }
    
}, { timestamps: true });

// TTL Index: Automatically deletes the token from the database after 3 days to save space.
tokenBlacklistSchema.index({ createdAt: 1 }, { expireAfterSeconds: 3 * 24 * 60 * 60 });

const tokenBlacklistModel = mongoose.model("tokenBlacklist", tokenBlacklistSchema)
module.exports = tokenBlacklistModel