const Alumno = require('../models/alumno.model');
const Materia = require('../models/materia.model');

// ======================================================
// OBTENER TODOS LOS ALUMNOS
// ======================================================
const findAll = () => {
  return Alumno.find()
    .populate('materias', 'nombre profesor')
    .populate('notas.materia', 'nombre profesor');
};

// ======================================================
// OBTENER ALUMNO POR ID
// ======================================================
const findById = (id) => {
  return Alumno.findById(id)
    .populate('materias', 'nombre profesor')
    .populate('notas.materia', 'nombre profesor');
};

// ======================================================
// CREAR ALUMNO
// ======================================================
const create = (data) => Alumno.create(data);

// ======================================================
// ACTUALIZAR ALUMNO
// ======================================================
const update = (id, data) => {
  return Alumno.findByIdAndUpdate(id, data, { new: true })
    .populate('materias', 'nombre profesor')
    .populate('notas.materia', 'nombre profesor');
};

// ======================================================
// ELIMINAR ALUMNO
// ======================================================
const remove = (id) => Alumno.findByIdAndDelete(id);

// ======================================================
// INSCRIBIR ALUMNO EN UNA MATERIA
// ======================================================
const inscribirMateria = async (idAlumno, idMateria) => {
  const alumno = await Alumno.findById(idAlumno);
  const materia = await Materia.findById(idMateria);

  if (!alumno || !materia) return null;

  // Evitar duplicados en alumno
  if (!alumno.materias.includes(idMateria)) {
    alumno.materias.push(idMateria);
    await alumno.save();
  }

  // Evitar duplicados en materia
  if (!materia.alumnos.includes(idAlumno)) {
    materia.alumnos.push(idAlumno);
    await materia.save();
  }

  return Alumno.findById(idAlumno)
    .populate('materias', 'nombre profesor')
    .populate('notas.materia', 'nombre profesor');
};

// ======================================================
// OBTENER BOLETÍN DEL ALUMNO
// ======================================================
const getBoletin = async (idAlumno) => {
  const alumno = await Alumno.findById(idAlumno);
  if (!alumno) return null;

  // Buscar todas las materias donde el alumno tenga notas
  const materias = await Materia.find({ 'notas.alumno': idAlumno });

  const boletin = materias.map(m => ({
    materia: m.nombre,
    profesor: m.profesor,
    notas: m.notas
      .filter(n => n.alumno.toString() === idAlumno)
      .map(n => ({
        descripcion: n.descripcion,
        valor: n.valor,
        fecha: n.fecha
      }))
  }));

  return {
    alumno: alumno.nombre + ' ' + alumno.apellido,
    notas: boletin
  };
};


// ======================================================
// PROMEDIO GENERAL DEL ALUMNO
// ======================================================
const getPromedioGeneral = async (idAlumno) => {
  const alumno = await Alumno.findById(idAlumno);

  if (!alumno) return null;

  const materias = await Materia.find({ _id: { $in: alumno.materias } });

  let totalNotas = 0;
  let cantidadNotas = 0;

  materias.forEach(m => {
    m.notas.forEach(n => {
      if (n.alumno.toString() === idAlumno) {
        totalNotas += n.valor;
        cantidadNotas++;
      }
    });
  });

  const promedio = cantidadNotas > 0 ? totalNotas / cantidadNotas : 0;

  return { promedio };
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
  inscribirMateria,
  getBoletin,
  getPromedioGeneral
};
