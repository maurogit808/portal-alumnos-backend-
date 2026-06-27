const materiaRepo = require('../repositories/materia.repository');

// Listar todas las materias
const list = () => materiaRepo.findAll();

// Obtener una materia por ID
const get = async (id) => {
  const materia = await materiaRepo.findById(id);
  if (!materia) {
    const error = new Error('Materia no encontrada');
    error.status = 404;
    throw error;
  }
  return materia;
};

// Crear una materia
const create = (data) => materiaRepo.create(data);

// Agregar una nota a una materia
const addNota = async (idMateria, notaData) => {
  const materia = await materiaRepo.addNota(idMateria, notaData);
  if (!materia) {
    const error = new Error('Materia no encontrada');
    error.status = 404;
    throw error;
  }
  return materia;
};

// Obtener todas las notas de una materia
const getNotas = async (idMateria) => {
  const notas = await materiaRepo.getNotas(idMateria);
  if (!notas) {
    const error = new Error('Materia no encontrada');
    error.status = 404;
    throw error;
  }
  return notas;
};

// Obtener notas filtradas por alumno
const getNotasByAlumno = async (idMateria, idAlumno) => {
  const notas = await materiaRepo.getNotasByAlumno(idMateria, idAlumno);
  if (!notas) {
    const error = new Error('Materia no encontrada');
    error.status = 404;
    throw error;
  }
  return notas;
};

// Actualizar una nota dentro de una materia
const updateNota = async (idMateria, idNota, data) => {
  const materia = await materiaRepo.updateNota(idMateria, idNota, data);
  if (!materia) {
    const error = new Error('Materia o nota no encontrada');
    error.status = 404;
    throw error;
  }
  return materia;
};

// Eliminar una nota dentro de una materia
const deleteNota = async (idMateria, idNota) => {
  const materia = await materiaRepo.deleteNota(idMateria, idNota);
  if (!materia) {
    const error = new Error('Materia o nota no encontrada');
    error.status = 404;
    throw error;
  }
  return materia;
};

const getPromedio = async (idMateria, idAlumno) => {
  const result = await materiaRepo.getPromedio(idMateria, idAlumno);

  if (!result) {
    const error = new Error('Materia no encontrada');
    error.status = 404;
    throw error;
  }

  return result;
};

module.exports = {
  list,
  get,
  create,
  addNota,
  getNotas,
  getNotasByAlumno,
  updateNota,
  deleteNota,
  getPromedio
};
