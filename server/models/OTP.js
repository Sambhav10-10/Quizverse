const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true
        },
        otp: {
            type: String,
            required: true
        },
        purpose: {
            type: String,
            enum: ['email-verification', 'password-reset'],
            default: 'email-verification'
        },
        isVerified: {
            type: Boolean,
            default: false
        },
        attempts: {
            type: Number,
            default: 0
        },
        maxAttempts: {
            type: Number,
            default: 5
        },
        createdAt: {
            type: Date,
            default: Date.now,
            expires: 600
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('OTP', otpSchema);
