const express = require('express');
const router = express.Router();
const validatorHandler = require('../middleware/validator.handler');
const { createAlumnoSchema } = require('../middleware/alumno.schema');

const ctrl = require('../controllers/alumno.controller');
const verifyToken = require('../middleware/auth.middleware');

// Todas las rutas protegidas
router.get('/', verifyToken, ctrl.list);
router.get('/:id', verifyToken, ctrl.get);
router.post('/', verifyToken, validatorHandler(createAlumnoSchema), ctrl.create);
router.put('/:id', verifyToken, ctrl.update);
router.delete('/:id', verifyToken, ctrl.remove);

// Inscribir alumno en una materia
router.post('/:idAlumno/materias/:idMateria', verifyToken, ctrl.inscribirMateria);

// Obtener boletín del alumno
router.get('/:idAlumno/boletin', verifyToken, ctrl.getBoletin);

router.get('/:idAlumno/promedio', verifyToken, ctrl.getPromedioGeneral);


module.exports = router;
