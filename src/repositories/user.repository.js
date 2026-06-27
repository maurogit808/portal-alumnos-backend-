const User = require('../models/user.model');

// Buscar usuario por email (para login)
const findByEmail = (email) => User.findOne({ email });

// Buscar usuario por ID
const findById = (id) => User.findById(id);

// Listar todos los usuarios (opcional)
const findAll = () => User.find();

// Crear usuario
const createUser = (data) => new User(data).save();

// Actualizar usuario
const update = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true });

// Eliminar usuario
const remove = (id) => User.findByIdAndDelete(id);

//  NUEVO: Buscar usuario por token de verificación
const findByVerificationToken = (token) => {
  return User.findOne({ verificationToken: token });
};

module.exports = {
  findByEmail,
  findById,
  findAll,
  createUser,
  update,
  remove,
  findByVerificationToken //  importante exportarlo
};
