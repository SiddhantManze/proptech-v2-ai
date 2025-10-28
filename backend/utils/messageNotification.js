require("dotenv").config()
const nodemailer = require("nodemailer")

const sendMessageNotification = async (senderEmail, senderName, messageText, receiverEmail) => {
    try {
        const transporter = nodemailer.createTransporter({
            service: "Gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: receiverEmail, // This will be siddhantmanze@gmail.com
            subject: `New Message from ${senderName} - PropTech`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">New Message Received</h2>
                    <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <p><strong>From:</strong> ${senderName} (${senderEmail})</p>
                        <p><strong>Message:</strong></p>
                        <div style="background-color: white; padding: 15px; border-left: 4px solid #2563eb; margin: 10px 0;">
                            ${messageText}
                        </div>
                        <p style="color: #64748b; font-size: 14px; margin-top: 15px;">
                            <strong>Time:</strong> ${new Date().toLocaleString()}
                        </p>
                    </div>
                    <div style="text-align: center; margin-top: 30px;">
                        <a href="http://localhost:5173" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                            View in PropTech App
                        </a>
                    </div>
                </div>
            `
        }

        let info = await transporter.sendMail(mailOptions)
        console.log("Message notification email sent:", info.response);
        return "Message notification sent"
        
    } catch (error) {
        console.log("Failed to send message notification:", error);
        return "Failed to send notification"
    }
}

module.exports = sendMessageNotification

