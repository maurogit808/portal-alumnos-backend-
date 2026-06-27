const notaService = require('../services/nota.service');

// Listar todas las notas
const list = async (req, res, next) => {
  try {
    const items = await notaService.list();
    res.json(items);
  } catch (e) {
    next(e);
  }
};

// Listar notas por alumno
const listByAlumno = async (req, res, next) => {
  try {
    if (!req.params.alumnoId) {
      return res.status(400).json({ message: 'El ID del alumno es requerido.' });
    }
    const items = await notaService.listByAlumno(req.params.alumnoId);
    res.json(items);
  } catch (e) {
    next(e);
  }
};

// Obtener nota por ID
const get = async (req, res, next) => {
  try {
    const item = await notaService.get(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Nota no encontrada.' });
    }
    res.json(item);
  } catch (e) {
    next(e);
  }
};

// Crear nota
const create = async (req, res, next) => {
  try {
    const { alumnoId, materiaId, valor } = req.body;

    // 1. Validar que existan los campos obligatorios
    if (!alumnoId || !materiaId || valor === undefined || valor === null || valor === '') {
      return res.status(400).json({ message: 'Todos los campos (alumno, materia y nota) son obligatorios.' });
    }

    // 2. Forzar que la nota sea un número y validarla
    const notaNumerica = Number(valor);
    if (isNaN(notaNumerica) || notaNumerica < 1 || notaNumerica > 10) {
      return res.status(400).json({ message: 'La calificación debe ser un número válido entre 1 y 10.' });
    }

    // Pasamos el cuerpo limpio y validado al servicio
    const item = await notaService.create({
      alumnoId,
      materiaId,
      valor: notaNumerica // Aseguramos que se guarde como tipo Number
    });

    res.status(201).json(item);
  } catch (e) {
    next(e);
  }
};

// Actualizar nota
const update = async (req, res, next) => {
  try {
    const { valor } = req.body;

    // Si están intentando actualizar el valor de la nota, lo validamos
    if (valor !== undefined) {
      if (valor === null || valor === '') {
        return res.status(400).json({ message: 'La calificación no puede quedar vacía.' });
      }

      const notaNumerica = Number(valor);
      if (isNaN(notaNumerica) || notaNumerica < 1 || notaNumerica > 10) {
        return res.status(400).json({ message: 'La calificación debe ser un número válido entre 1 y 10.' });
      }
      
      req.body.valor = notaNumerica; // Guardamos el valor convertido
    }

    const item = await notaService.update(req.params.id, req.body);
    
    if (!item) {
      return res.status(404).json({ message: 'No se encontró la nota para actualizar.' });
    }

    res.json(item);
  } catch (e) {
    next(e);
  }
};

// Eliminar nota
const remove = async (req, res, next) => {
  try {
    await notaService.remove(req.params.id);
    res.status(204).send();
  } catch (e) {
    next(e);
  }
};

module.exports = { list, listByAlumno, get, create, update, remove };