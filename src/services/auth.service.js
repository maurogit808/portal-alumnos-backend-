const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const userRepo = require('../repositories/user.repository');
const { sendVerificationEmail } = require('../utils/email');

// ⭐ REGISTRO
const register = async (data) => {
  // Validar email único
  const existing = await userRepo.findByEmail(data.email);
  if (existing) {
    const err = new Error('El email ya está registrado');
    err.status = 400;
    throw err;
  }

  // Hashear contraseña
  data.password = await bcrypt.hash(data.password, 10);

  // Generar token de verificación
  const verificationToken = crypto.randomBytes(32).toString('hex');

  // Agregar campos nuevos
  data.verificationToken = verificationToken;
  data.isVerified = false;

  // Crear usuario
  const user = await userRepo.createUser(data);

  // Enviar email de verificación
  await sendVerificationEmail(user.email, verificationToken);

  // Nunca devolver password ni token
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    role: user.role,
    message: 'Usuario creado. Revisá tu email para activar la cuenta.'
  };
};

// ⭐ LOGIN
const login = async (email, password) => {
  if (!email || !password) {
    const err = new Error('Email y contraseña son obligatorios');
    err.status = 400;
    throw err;
  }

  const user = await userRepo.findByEmail(email);
  if (!user) {
    const err = new Error('Usuario no encontrado');
    err.status = 404;
    throw err;
  }

  // Bloquear login si no verificó email
  if (!user.isVerified) {
    const err = new Error('Debes verificar tu email antes de iniciar sesión');
    err.status = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const err = new Error('Contraseña incorrecta');
    err.status = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  const safeUser = {
    id: user._id,
    email: user.email,
    name: user.name,
    role: user.role
  };

  return { token, user: safeUser };
};

// ⭐ VERIFICAR EMAIL
const verifyEmail = async (token) => {
  const user = await userRepo.findByVerificationToken(token);

  if (!user) {
    const err = new Error('Token inválido o expirado');
    err.status = 400;
    throw err;
  }

  user.isVerified = true;
  user.verificationToken = null;

  await user.save();

  return {
    message: 'Email verificado correctamente. Ya podés iniciar sesión.'
  };
};

module.exports = { register, login, verifyEmail };
