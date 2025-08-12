const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // Use 'gmail', 'yahoo', etc.
  auth: {
    user: 'your-email@gmail.com', // Replace with your email
    pass: 'your-email-password'   // Replace with your password or app-specific password
  }
});

const mailOptions = {
  from: 'your-email@gmail.com',
  to: 'your-email@gmail.com', // Replace with your email
  subject: 'Test Email from Node.js',
  text: 'This is a test email sent from Node.js using Nodemailer!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error:', error);
  } else {
    console.log('Email sent:', info.response);
  }
});
