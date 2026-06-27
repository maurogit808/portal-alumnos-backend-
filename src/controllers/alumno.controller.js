const alumnoService = require('../services/alumno.service');

// Listar todos los alumnos
const list = async (req, res, next) => {
  try {
    const items = await alumnoService.list();
    res.json(items);
  } catch (e) {
    next(e);
  }
};

// Obtener un alumno por ID
const get = async (req, res, next) => {
  try {
    const item = await alumnoService.get(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Alumno no encontrado.' });
    }
    res.json(item);
  } catch (e) {
    next(e);
  }
};

// Crear un alumno nuevo
const create = async (req, res, next) => {
  try {
    const { nombre, apellido, dni, curso } = req.body;

    // 1. Validar campos requeridos
    if (!nombre?.trim() || !apellido?.trim() || !dni) {
      return res.status(400).json({ message: 'Nombre, apellido y DNI son campos obligatorios.' });
    }

    // 2. Validar que el DNI sea numérico
    if (isNaN(Number(dni))) {
      return res.status(400).json({ message: 'El DNI debe contener solo números.' });
    }

    const item = await alumnoService.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    // 3. Capturar error de índice único (DNI Duplicado) común en SQL/NoSQL
    if (e.code === 'ER_DUP_ENTRY' || e.name === 'SequelizeUniqueConstraintError' || e.code === 11000) {
      return res.status(400).json({ message: 'Ya existe un alumno registrado con ese DNI.' });
    }
    next(e);
  }
};

// Editar datos del alumno
const update = async (req, res, next) => {
  try {
    const { dni, nombre, apellido } = req.body;

    // Evitar que guarden textos vacíos si intentan editar vaciando los campos
    if (nombre !== undefined && !nombre.trim()) {
      return res.status(400).json({ message: 'El nombre no puede quedar vacío.' });
    }
    if (apellido !== undefined && !apellido.trim()) {
      return res.status(400).json({ message: 'El apellido no puede quedar vacío.' });
    }

    if (dni) {
      if (isNaN(Number(dni))) {
        return res.status(400).json({ message: 'El DNI debe contener solo números.' });
      }
    }

    const item = await alumnoService.update(req.params.id, req.body);
    if (!item) {
      return res.status(404).json({ message: 'Alumno no encontrado para actualizar.' });
    }
    res.json(item);
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY' || e.name === 'SequelizeUniqueConstraintError' || e.code === 11000) {
      return res.status(400).json({ message: 'El DNI ingresado ya le pertenece a otro alumno.' });
    }
    next(e);
  }
};

// Eliminar un alumno
const remove = async (req, res, next) => {
  try {
    await alumnoService.remove(req.params.id);
    res.status(204).send();
  } catch (e) {
    next(e);
  }
};

// Inscribir alumno en una materia
const inscribirMateria = async (req, res, next) => {
  try {
    const { idAlumno, idMateria } = req.params;
    if (!idAlumno || !idMateria) {
      return res.status(400).json({ message: 'El ID de alumno y el ID de materia son requeridos.' });
    }

    const alumno = await alumnoService.inscribirMateria(idAlumno, idMateria);
    res.status(200).json({
      message: 'Alumno inscrito correctamente',
      alumno
    });
  } catch (e) {
    next(e);
  }
};

// Obtener boletín del alumno
const getBoletin = async (req, res, next) => {
  try {
    if (!req.params.idAlumno) {
      return res.status(400).json({ message: 'El ID del alumno es requerido.' });
    }
    const boletin = await alumnoService.getBoletin(req.params.idAlumno);
    res.json(boletin);
  } catch (e) {
    next(e);
  }
};

// Obtener promedio general del alumno
const getPromedioGeneral = async (req, res, next) => {
  try {
    if (!req.params.idAlumno) {
      return res.status(400).json({ message: 'El ID del alumno es requerido.' });
    }
    const result = await alumnoService.getPromedioGeneral(req.params.idAlumno);
    res.json(result);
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