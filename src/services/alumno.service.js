const alumnoRepo = require('../repositories/alumno.repository');
const Nota = require('../models/nota.model');

// ======================================================
// FUNCIONES BÁSICAS (RESTAURADAS)
// ======================================================
const list = () => alumnoRepo.findAll();

const get = async (id) => {
  const alumno = await alumnoRepo.findById(id);
  if (!alumno) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }
  return alumno;
};

const create = (data) => alumnoRepo.create(data);

const update = async (id, data) => {
  const alumno = await alumnoRepo.update(id, data);
  if (!alumno) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }
  return alumno;
};

const remove = async (id) => {
  const alumno = await alumnoRepo.remove(id);
  if (!alumno) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }
  return alumno;
};

const inscribirMateria = async (idAlumno, idMateria) => {
  const alumno = await alumnoRepo.inscribirMateria(idAlumno, idMateria);
  if (!alumno) {
    const error = new Error('Alumno o materia no encontrada');
    error.status = 404;
    throw error;
  }
  return alumno;
};

// ======================================================
// OBTENER BOLETÍN DEL ALUMNO
// ======================================================
const getBoletin = async (idAlumno) => {
  const alumnoExiste = await alumnoRepo.findById(idAlumno);
  if (!alumnoExiste) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }

  const notas = await Nota.find({ alumno: idAlumno })
    .populate('materia', 'nombre')
    .sort({ createdAt: -1 });

  return notas.map(nota => ({
    _id: nota._id,
    materiaId: {
      _id: nota.materia._id,
      nombre: nota.materia.nombre
    },
    valor: nota.valor,
    tipo: nota.descripcion,
    createdAt: nota.createdAt
  }));
};

// ======================================================
// PROMEDIO GENERAL DEL ALUMNO
// ======================================================
const getPromedioGeneral = async (idAlumno) => {
  const notas = await Nota.find({ alumno: idAlumno });

  if (notas.length === 0) return { promedio: 0 };

  const sumaNotas = notas.reduce((acc, item) => acc + item.valor, 0);
  const promedio = sumaNotas / notas.length;

  return { 
    promedio: Number(promedio.toFixed(2)) 
  };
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