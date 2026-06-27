const alumnoRepo = require('../repositories/alumno.repository');
// ➔ IMPORTAMOS EL MODELO DE MATERIA PARA PODER EXTRAER SUS NOTAS EMBEBIDAS
const Materia = require('../models/materia.model'); 

// ======================================================
// LISTAR TODOS LOS ALUMNOS
// ======================================================
const list = () => alumnoRepo.findAll();

// ======================================================
// OBTENER ALUMNO POR ID
// ======================================================
const get = async (id) => {
  const alumno = await alumnoRepo.findById(id);

  if (!alumno) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }

  return alumno;
};

// ======================================================
// CREAR ALUMNO
// ======================================================
const create = (data) => alumnoRepo.create(data);

// ======================================================
// ACTUALIZAR ALUMNO
// ======================================================
const update = async (id, data) => {
  const alumno = await alumnoRepo.update(id, data);

  if (!alumno) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }

  return alumno;
};

// ======================================================
// ELIMINAR ALUMNO
// ======================================================
const remove = async (id) => {
  const alumno = await alumnoRepo.remove(id);

  if (!alumno) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }

  return alumno;
};

// ======================================================
// INSCRIBIR ALUMNO EN UNA MATERIA
// ======================================================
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
// OBTENER BOLETÍN DEL ALUMNO (CALCULADO DE MATERIAS)
// ======================================================
const getBoletin = async (idAlumno) => {
  // Primero verificamos que el alumno exista usando tu repositorio
  const alumnoExiste = await alumnoRepo.findById(idAlumno);
  if (!alumnoExiste) {
    const error = new Error('Alumno no encontrado');
    error.status = 404;
    throw error;
  }

  // 1. Buscamos todas las materias que tengan notas asociadas a este idAlumno
  const materias = await Materia.find({ "notas.alumno": idAlumno });

  let boletinCalculado = [];

  // 2. Extraemos de cada materia las subnotas del alumno
  materias.forEach(materia => {
    const notasDelAlumno = materia.notas.filter(
      nota => nota.alumno && nota.alumno.toString() === idAlumno.toString()
    );

    notasDelAlumno.forEach(nota => {
      boletinCalculado.push({
        _id: nota._id,
        materiaId: {
          _id: materia._id,
          nombre: materia.nombre
        },
        valor: nota.valor,
        tipo: nota.descripcion || nota.tipo || 'Parcial',
        createdAt: nota.createdAt || new Date()
      });
    });
  });

  return boletinCalculado;
};

// ======================================================
// PROMEDIO GENERAL DEL ALUMNO (CALCULADO DEL BOLETÍN)
// ======================================================
const getPromedioGeneral = async (idAlumno) => {
  // Usamos el boletín que acabamos de generar arriba
  const boletin = await getBoletin(idAlumno);

  if (!boletin || boletin.length === 0) {
    return { promedio: "-" };
  }

  // Sumamos todos los valores numéricos de las notas
  const sumaNotas = boletin.reduce((acc, item) => acc + item.valor, 0);
  const calculoPromedio = sumaNotas / boletin.length;

  return { 
    promedio: Number(calculoPromedio.toFixed(2)) 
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