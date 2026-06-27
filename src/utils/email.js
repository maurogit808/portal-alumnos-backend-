const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT || 465),
  secure: true,
  auth: {
    user: process.env.GMAIL_USERNAME || process.env.EMAIL_USER,
    pass: process.env.GMAIL_PASSWORD || process.env.EMAIL_PASS
  }
});

const sendVerificationEmail = async (userEmail, token) => {
  const baseUrl = process.env.URL_BACKEND || process.env.BASE_URL || 'http://localhost:3000';
  const verifyUrl = `${baseUrl}/api/auth/verify/${token}`;

  const html = `
    <h2>Verificá tu cuenta</h2>
    <p>Gracias por registrarte. Para activar tu cuenta hacé clic en el siguiente enlace:</p>
    <a href="${verifyUrl}" target="_blank">Verificar cuenta</a>
    <p>Si no creaste esta cuenta, ignorá este mensaje.</p>
  `;

  const fromAddress = process.env.GMAIL_USERNAME || process.env.EMAIL_USER;

  await transporter.sendMail({
    from: `"Portal UTN" <${fromAddress}>`,
    to: userEmail,
    subject: 'Verificación de cuenta',
    html
  });
};

module.exports = { sendVerificationEmail };
