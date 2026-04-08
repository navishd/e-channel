const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    // Create a transporter using your SMTP credentials
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.example.com',
        port: process.env.SMTP_PORT || 587,
        auth: {
            user: process.env.SMTP_USER || 'user@example.com',
            pass: process.env.SMTP_PASS || 'password',
        },
    });

    const mailOptions = {
        from: `E-Channel System <${process.env.SMTP_USER || 'noreply@echannel.com'}>`,
        to: options.email,
        subject: options.subject,
        text: options.message,
    };

    await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
