const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")


const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is required for creating a user"],
        trim: true, //Removes outer spaces
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"], // Regex for email validation]
        unique: [true, "Email already exists"]
    },
    name: {
        type: String,
        required: [true, 'Name is required for creating an account']
    },
    password: {
        type: String,
        required: [true, 'Password is required for creating an account'],
        minlength: [6, 'Password too short,should be minimum 6 characters'],
        select: false // Critical: Prevents the password from being returned in default database queries.
    },
    transactionPin: {
        type: String,
        default: null,
        select: false
    },
    systemUser: {
        type: Boolean,
        default: false,
        immutable: true, //cant change once set
        select: false
    }
}, {
    timestamps: true //automatically adds two fields to every document: createdAt,updatedAt
})

// Pre-save hook: Hashes the password before saving it to the database
userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return// Skips hashing if the password wasn't modified.
    }
    const hash = await bcrypt.hash(this.password, 10)
    this.password = hash
    return
});

// Custom Method: Compares the candidate password during login
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password) // Returns a boolean.
}

module.exports = mongoose.model('user', userSchema);