const crypto = require('crypto');
const nodemailer = require('nodemailer');

const generateOTP = () => {
    return crypto.randomInt(100000, 999999).toString();
};

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

const sendOTPEmail = async (email, otp, purpose = 'email-verification') => {
    try {
        let subject, htmlContent;

        if (purpose === 'email-verification') {
            subject = 'QuizVerse Email Verification OTP';
            htmlContent = `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
          <div style="background-color: white; padding: 20px; border-radius: 5px; max-width: 500px; margin: 0 auto;">
            <h2 style="color: #333;">Email Verification</h2>
            <p>Your QuizVerse email verification code is:</p>
            <div style="background-color: #007bff; color: white; padding: 15px; border-radius: 5px; text-align: center; font-size: 24px; font-weight: bold; margin: 20px 0;">
              ${otp}
            </div>
            <p style="color: #666;">This code will expire in 10 minutes.</p>
            <p style="color: #666;">If you didn't request this code, please ignore this email.</p>
          </div>
        </div>
      `;
        } else if (purpose === 'password-reset') {
            subject = 'QuizVerse Password Reset OTP';
            htmlContent = `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
          <div style="background-color: white; padding: 20px; border-radius: 5px; max-width: 500px; margin: 0 auto;">
            <h2 style="color: #333;">Password Reset</h2>
            <p>Your QuizVerse password reset code is:</p>
            <div style="background-color: #28a745; color: white; padding: 15px; border-radius: 5px; text-align: center; font-size: 24px; font-weight: bold; margin: 20px 0;">
              ${otp}
            </div>
            <p style="color: #666;">This code will expire in 10 minutes.</p>
            <p style="color: #666;">If you didn't request this code, please ignore this email.</p>
          </div>
        </div>
      `;
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: subject,
            html: htmlContent
        };

        await transporter.sendMail(mailOptions);
        return { success: true, message: 'OTP sent successfully' };
    } catch (error) {
        console.error('Error sending OTP email:', error);
        return { success: false, message: 'Failed to send OTP' };
    }
};

module.exports = {
    generateOTP,
    sendOTPEmail,
    transporter
};
