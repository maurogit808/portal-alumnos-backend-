const Materia = require('../models/materia.model');

// Obtener todas las materias
const findAll = () => Materia.find();

// Obtener una materia por ID
const findById = (id) => Materia.findById(id);

// Crear una materia
const create = (data) => Materia.create(data);

// Agregar una nota a una materia
const addNota = async (idMateria, notaData) => {
  const materia = await Materia.findById(idMateria);
  if (!materia) return null;

  materia.notas.push(notaData);
  return materia.save();
};

// Obtener todas las notas de una materia
const getNotas = async (idMateria) => {
  const materia = await Materia.findById(idMateria).populate('notas.alumno');
  if (!materia) return null;

  return materia.notas;
};

// Obtener notas filtradas por alumno
const getNotasByAlumno = async (idMateria, idAlumno) => {
  const materia = await Materia.findById(idMateria);
  if (!materia) return null;

  return materia.notas.filter(nota => nota.alumno.toString() === idAlumno);
};

// Actualizar una nota dentro de una materia
const updateNota = async (idMateria, idNota, data) => {
  const materia = await Materia.findById(idMateria);
  if (!materia) return null;

  const nota = materia.notas.id(idNota);
  if (!nota) return null;

  Object.assign(nota, data);
  return materia.save();
};

// Eliminar una nota dentro de una materia
const deleteNota = async (idMateria, idNota) => {
  const materia = await Materia.findById(idMateria);
  if (!materia) return null;

  const nota = materia.notas.id(idNota);
  if (!nota) return null;

  nota.remove();
  return materia.save();
};

const getPromedio = async (idMateria, idAlumno = null) => {
  const materia = await Materia.findById(idMateria);

  if (!materia) return null;

  let notas = materia.notas;

  // Filtrar por alumno si viene en query
  if (idAlumno) {
    notas = notas.filter(n => n.alumno.toString() === idAlumno);
  }

  if (notas.length === 0) return { promedio: 0 };

  const suma = notas.reduce((acc, n) => acc + n.valor, 0);
  const promedio = suma / notas.length;

  return { promedio };
};

module.exports = {
  findAll,
  findById,
  create,
  addNota,
  getNotas,
  getNotasByAlumno,
  updateNota,
  deleteNota,
  getPromedio
};
