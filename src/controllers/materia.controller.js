const materiaService = require('../services/materia.service');

// Obtener todas las materias
const list = async (req, res, next) => {
  try {
    const items = await materiaService.list();
    res.json(items);
  } catch (e) {
    next(e);
  }
};

// Obtener una materia por ID
const get = async (req, res, next) => {
  try {
    const item = await materiaService.get(req.params.id);
    res.json(item);
  } catch (e) {
    next(e);
  }
};

// Crear una materia
const create = async (req, res, next) => {
  try {
    const item = await materiaService.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

// Agregar una nota a una materia
const addNota = async (req, res, next) => {
  try {
    const item = await materiaService.addNota(req.params.idMateria, req.body);
    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

// Obtener todas las notas de una materia
const getNotas = async (req, res, next) => {
  try {
    const notas = await materiaService.getNotas(req.params.idMateria);
    res.json(notas);
  } catch (e) {
    next(e);
  }
};

// Obtener notas filtradas por alumno
const getNotasByAlumno = async (req, res, next) => {
  try {
    const notas = await materiaService.getNotasByAlumno(
      req.params.idMateria,
      req.query.alumno
    );
    res.json(notas);
  } catch (e) {
    next(e);
  }
};

// Actualizar una nota dentro de una materia
const updateNota = async (req, res, next) => {
  try {
    const item = await materiaService.updateNota(
      req.params.idMateria,
      req.params.idNota,
      req.body
    );
    res.json(item);
  } catch (e) {
    next(e);
  }
};

// Eliminar una nota dentro de una materia
const deleteNota = async (req, res, next) => {
  try {
    await materiaService.deleteNota(req.params.idMateria, req.params.idNota);
    res.status(204).send();
  } catch (e) {
    next(e);
  }
};

// Obtener promedio de notas por alumno
const getPromedio = async (req, res, next) => {
  try {
    const result = await materiaService.getPromedio(
      req.params.idMateria,
      req.query.alumno
    );
    res.json(result);
  } catch (e) {
    next(e);
  }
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
