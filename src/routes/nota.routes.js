const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/nota.controller');

// Listar todas las notas
router.get('/', ctrl.list);

// Obtener nota por ID
router.get('/:id', ctrl.get);

// Listar notas por alumno
router.get('/alumno/:alumnoId', ctrl.listByAlumno);

// Crear nota
router.post('/', ctrl.create);

// Actualizar nota
router.put('/:id', ctrl.update);

// Eliminar nota
router.delete('/:id', ctrl.remove);

module.exports = router;
