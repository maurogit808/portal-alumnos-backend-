const alumnoService = require('../services/alumno.service');
const { success, error } = require('../utils/response');

// Listar todos los alumnos
const list = async (req, res, next) => {
  try {
    const items = await alumnoService.list();
    success(res, items, 'Lista de alumnos obtenida correctamente');
  } catch (e) {
    next(e);
  }
};

// Obtener un alumno por ID
const get = async (req, res, next) => {
  try {
    const item = await alumnoService.get(req.params.id);
    if (!item) {
      return error(res, 'Alumno no encontrado.', 404);
    }
    success(res, item, 'Alumno encontrado');
  } catch (e) {
    next(e);
  }
};

// Crear un alumno nuevo
const create = async (req, res, next) => {
  try {
    // Validaciones movidas al middleware 'validatorHandler' en routes
    const item = await alumnoService.create(req.body);
    success(res, item, 'Alumno creado exitosamente.', 201);
  } catch (e) {
    // Captura de error de duplicado (código 11000 para MongoDB)
    if (e.code === 11000) {
      return error(res, 'Ya existe un alumno registrado con ese DNI.', 400);
    }
    next(e);
  }
};

// Editar datos del alumno
const update = async (req, res, next) => {
  try {
    // Validaciones movidas al middleware
    const item = await alumnoService.update(req.params.id, req.body);
    if (!item) {
      return error(res, 'Alumno no encontrado para actualizar.', 404);
    }
    success(res, item, 'Alumno actualizado correctamente');
  } catch (e) {
    if (e.code === 11000) {
      return error(res, 'El DNI ingresado ya le pertenece a otro alumno.', 400);
    }
    next(e);
  }
};

// Eliminar un alumno
const remove = async (req, res, next) => {
  try {
    await alumnoService.remove(req.params.id);
    success(res, null, 'Alumno eliminado correctamente', 204);
  } catch (e) {
    next(e);
  }
};

// Inscribir alumno en una materia
const inscribirMateria = async (req, res, next) => {
  try {
    const { idAlumno, idMateria } = req.params;
    const alumno = await alumnoService.inscribirMateria(idAlumno, idMateria);
    success(res, alumno, 'Alumno inscrito correctamente');
  } catch (e) {
    next(e);
  }
};

// Obtener boletín del alumno
const getBoletin = async (req, res, next) => {
  try {
    const boletin = await alumnoService.getBoletin(req.params.idAlumno);
    success(res, boletin, 'Boletín obtenido');
  } catch (e) {
    next(e);
  }
};

// Obtener promedio general del alumno
const getPromedioGeneral = async (req, res, next) => {
  try {
    const result = await alumnoService.getPromedioGeneral(req.params.idAlumno);
    success(res, result, 'Promedio calculado');
  } catch (e) {
    next(e);
  }
};

module.exports = {
  list,
  get,
  create,
  update,
  remove,
  inscribirMateria,
  getBoletin,
  getPromedioGeneral
};