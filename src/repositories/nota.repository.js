const Nota = require('../models/nota.model');

// Listar todas las notas
const findAll = () => Nota.find().populate('alumno materia');

// Listar notas por alumno
const findByAlumno = (alumnoId) =>
  Nota.find({ alumno: alumnoId }).populate('materia');

// Obtener nota por ID
const findById = (id) =>
  Nota.findById(id).populate('alumno materia');

// Crear nota
const create = (data) => new Nota(data).save();

// Actualizar nota
const update = (id, data) =>
  Nota.findByIdAndUpdate(id, data, { new: true });

// Eliminar nota
const remove = (id) => Nota.findByIdAndDelete(id);

module.exports = {
  findAll,
  findByAlumno,
  findById,
  create,
  update,
  remove
};
