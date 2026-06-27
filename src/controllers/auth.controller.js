const authService = require('../services/auth.service');

const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);

    const safeUser = {
      id: user._id,
      email: user.email,
      nombre: user.nombre,
      rol: user.rol
    };

    res.status(201).json({
      message: 'Usuario registrado. Revisá tu email para activar la cuenta.',
      user: safeUser
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const err = new Error('Email y contraseña son obligatorios');
      err.status = 400;
      throw err;
    }

    const result = await authService.login(email, password);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

// ⭐ NUEVO: verificación de email
const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.params;

    const result = await authService.verifyEmail(token);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, verifyEmail };
