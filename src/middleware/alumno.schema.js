const Joi = require('joi');

const createAlumnoSchema = Joi.object({
  nombre: Joi.string().trim().min(3).required(),
  apellido: Joi.string().trim().min(3).required(),
  dni: Joi.number().integer().required(),
  curso: Joi.string()
});

module.exports = { createAlumnoSchema };