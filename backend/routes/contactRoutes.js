require("dotenv").config()
const express = require("express");
const router = express.Router();
const sendMessageNotification = require("../utils/messageNotification")

// Contact form submission
router.post("/", async (req, res) => {
    try {
        const { name, email, message, subject } = req.body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ message: "Name, email, and message are required" });
        }

        // Send email notification to admin
        await sendMessageNotification(
            email,
            name,
            `Subject: ${subject || 'Contact Form'}\n\nMessage: ${message}`,
            "siddhantmanze@gmail.com"
        );

        return res.status(200).json({ 
            message: "Thank you for your message! We'll get back to you soon." 
        });

    } catch (error) {
        console.log("Contact form error:", error);
        return res.status(500).json({ message: "Failed to send message" });
    }
});

module.exports = router;

