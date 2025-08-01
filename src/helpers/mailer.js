import nodemailer from 'nodemailer';
import crypto from 'crypto';
import User from '@/models/userModel';
import {verifyEmailTemplate,resetPasswordTemplate} from './emailTemplates';
export const sendEmail = async ({ email, emailType, userId }) => {
    try {
        let token;
        if (emailType === "VERIFY") {
            if (!userId) {
                throw new Error("User ID is required for email verification.");
            }
            const user = await User.findById(userId);
            if (!user) {
                throw new Error("User not found.");
            }
            const verifyToken = crypto.randomBytes(32).toString('hex');
            token=verifyToken;
            const verifyTokenExpiry = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
            user.verifyToken = verifyToken;
            user.verifyTokenExpiry = verifyTokenExpiry;
            await user.save();
        } else if (emailType === "RESET") {
            if (!userId) {
                throw new Error("User ID is required for password reset.");
            }
            const user = await User.findById(userId);
            if (!user) {
                throw new Error("User not found.");
            }
            const forgotPasswordToken = crypto.randomBytes(32).toString('hex');
            token=forgotPasswordToken;
            const forgotPasswordTokenExpiry = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
            user.forgotPasswordToken = forgotPasswordToken;
            user.forgotPasswordTokenExpiry = forgotPasswordTokenExpiry;
            await user.save();
        }

        const transporter = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: "a8975c4663dc84", // wrong way
                pass: "6df30ef00365f7" // wrong way
            }
        });

        const mailOptions = {
            from: 'dummy@gmail.com',
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email address" : "Reset your password",
            html: emailType === "VERIFY"
                ? verifyEmailTemplate(token)
                : resetPasswordTemplate(token),
        }

        const mailResponse = await transporter.sendMail(mailOptions);
        console.log(mailResponse);

        return mailResponse;
    }
    catch (error) {
        console.log("The error is :", error);
    }
}