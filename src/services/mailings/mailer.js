import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create a transporter object using your email provider's SMTP settings
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,  // Example: smtp.gmail.com
  port: process.env.EMAIL_PORT,  // Example: 587 for Gmail
  secure: process.env.EMAIL_SECURE === 'true', // Use TLS/SSL
  auth: {
    user: process.env.EMAIL_USER,  // Your email address
    pass: process.env.EMAIL_PASSWORD, // Your email password or app-specific password
  },
});

// Function to send an email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,  // Recipient's email
      subject,  // Email subject
      text,  // Plain text version of the email
      html,  // HTML version of the email (template)
    });
    console.log('Email sent: %s', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

export default sendEmail;
