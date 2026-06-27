const nodemailer = require('nodemailer');

const sendMail = async ({ to, subject, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USERNAME,
        pass: process.env.GMAIL_PASSWORD
      }
    });

    const mailOptions = {
      from: `"Portal Alumnos" <${process.env.GMAIL_USERNAME}>`,
      to,
      subject,
      html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('📧 Email enviado:', info.messageId);
    return info;

  } catch (error) {
    console.error('❌ Error enviando email:', error);
    throw error;
  }
};

module.exports = { sendMail };
