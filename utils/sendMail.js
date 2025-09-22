const nodemailer = require("nodemailer");

// Async function to send mail
const sendEmail = async (to, subject, text) => {
    try {
        // Create a transporter
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com", 
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // Mail options
        const mailOptions = {
            from: `"Connect Hub" <${process.env.EMAIL_USER}>`,
            to: to,             
            subject: subject,
            text: text,  
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent:", info.messageId);
        return true;
    } catch (error) {
        console.error("Error sending email:", error);
        return false;
    }
};

module.exports = sendEmail;
