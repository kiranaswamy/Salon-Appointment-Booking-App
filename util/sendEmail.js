const axios = require('axios');
require('dotenv').config();


async function sendEmail(toEmail, userName, salonName, date, time) {
    const url = "https://api.brevo.com/v3/smtp/email";

    const emailData = {
        sender: {
            name: "Unity Coding",
            email: "kiranswamygowda72@gmail.com" 
        },
        to: [
            { email: toEmail }
        ],
        subject: "Booking Confirmation",
        htmlContent: `
            <html>
            <body>
                <h2>Hello ${userName},</h2>
                <p>Your appointment at <strong>${salonName}</strong> has been booked successfully!</p>
                <p><strong>Date:</strong> ${date}</p>
                <p><strong>Time:</strong> ${time}</p>
                <p>Thank you for using our service.</p>
            </body>
            </html>
        `
    };

    try {
        const response = await axios.post(url, emailData, {
            headers: {
                'Content-Type': 'application/json',
                'api-key': process.env.BREVO_API_KEY
            }
        });
        console.log("Email sent successfully:", response.data);
    } catch (err) {
        console.error("Error sending email:", err.response ? err.response.data : err.message);
    }
}

module.exports = sendEmail;
