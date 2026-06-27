const notaRepo = require('../repositories/nota.repository');

// Listar todas las notas
const list = () => notaRepo.findAll();

// Listar notas por alumno
const listByAlumno = (alumnoId) => notaRepo.findByAlumno(alumnoId);

// Obtener nota por ID
const get = async (id) => {
  const nota = await notaRepo.findById(id);
  if (!nota) {
    const error = new Error('Nota no encontrada');
    error.status = 404;
    throw error;
  }
  return nota;
};

// Crear nota
const create = (data) => notaRepo.create(data);

// Actualizar nota
const update = async (id, data) => {
  const nota = await notaRepo.update(id, data);
  if (!nota) {
    const error = new Error('Nota no encontrada');
    error.status = 404;
    throw error;
  }
  return nota;
};

// Eliminar nota
const remove = async (id) => {
  const nota = await notaRepo.remove(id);
  if (!nota) {
    const error = new Error('Nota no encontrada');
    error.status = 404;
    throw error;
  }
  return nota;
};

module.exports = {
  list,
  listByAlumno,
  get,
  create,
  update,
  remove
};
