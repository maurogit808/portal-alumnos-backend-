// middlewares/schemas/nota.schema.js
const Joi = require('joi');

const createNotaSchema = Joi.object({
  alumno: Joi.string().hex().length(24).required(), // Valida que sea un ID de Mongo válido
  materia: Joi.string().hex().length(24).required(),
  valor: Joi.number().integer().min(1).max(10).required(),
  descripcion: Joi.string().trim().required()
});

module.exports = { createNotaSchema };