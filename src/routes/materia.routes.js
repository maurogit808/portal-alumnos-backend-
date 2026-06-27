const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/materia.controller');
const verifyToken = require('../middleware/auth.middleware');

// ===============================
//   RUTAS DE MATERIAS
// ===============================

// Listar todas las materias
router.get('/', verifyToken, ctrl.list);

// Obtener una materia por ID
router.get('/:id', verifyToken, ctrl.get);

// Crear una materia
router.post('/', verifyToken, ctrl.create);


// ===============================
//   RUTAS DE NOTAS (Modelo A)
// ===============================

// Agregar una nota a una materia
router.post('/:idMateria/notas', verifyToken, ctrl.addNota);

// Obtener todas las notas de una materia
router.get('/:idMateria/notas', verifyToken, ctrl.getNotas);

// Obtener notas filtradas por alumno
// Ejemplo: GET /materias/123/notas?alumno=ID_DEL_ALUMNO
router.get('/:idMateria/notas', verifyToken, ctrl.getNotasByAlumno);

// Actualizar una nota dentro de una materia
router.put('/:idMateria/notas/:idNota', verifyToken, ctrl.updateNota);

// Eliminar una nota dentro de una materia
router.delete('/:idMateria/notas/:idNota', verifyToken, ctrl.deleteNota);

router.get('/:idMateria/promedio', verifyToken, ctrl.getPromedio);



module.exports = router;
