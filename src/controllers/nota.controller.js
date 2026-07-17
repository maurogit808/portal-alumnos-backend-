const notaService = require('../services/nota.service');
const { success, error } = require('../utils/response');

const list = async (req, res, next) => {
  try {
    const items = await notaService.list();
    success(res, items, 'Notas obtenidas correctamente');
  } catch (e) {
    next(e);
  }
};

const listByAlumno = async (req, res, next) => {
  try {
    const items = await notaService.listByAlumno(req.params.alumnoId);
    success(res, items, 'Notas del alumno obtenidas');
  } catch (e) {
    next(e);
  }
};

const get = async (req, res, next) => {
  try {
    const item = await notaService.get(req.params.id);
    if (!item) return error(res, 'Nota no encontrada.', 404);
    success(res, item);
  } catch (e) {
    next(e);
  }
};

const create = async (req, res, next) => {
  try {
    // Las validaciones de rango (1-10) y tipos se manejan en el middleware
    const item = await notaService.create(req.body);
    success(res, item, 'Nota creada exitosamente.', 201);
  } catch (e) {
    next(e);
  }
};

const update = async (req, res, next) => {
  try {
    const item = await notaService.update(req.params.id, req.body);
    if (!item) return error(res, 'No se encontró la nota.', 404);
    success(res, item, 'Nota actualizada correctamente');
  } catch (e) {
    next(e);
  }
};

const remove = async (req, res, next) => {
  try {
    await notaService.remove(req.params.id);
    success(res, null, 'Nota eliminada.', 204);
  } catch (e) {
    next(e);
  }
};

module.exports = { list, listByAlumno, get, create, update, remove };