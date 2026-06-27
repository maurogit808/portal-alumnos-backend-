const mongoose = require('mongoose');

// Subdocumento Nota
const NotaSchema = new mongoose.Schema(
  {
    descripcion: { type: String, required: true, trim: true },
    valor: { 
      type: Number, 
      required: true, 
      min: 1, 
      max: 10,
      validate: {
        validator: Number.isInteger,
        message: 'La nota debe ser un número entero'
      }
    },
    fecha: { type: Date, default: Date.now },

    alumno: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Alumno', 
      required: true 
    }
  },
  { _id: true }
);

// Modelo Materia
const MateriaSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    profesor: { type: String, required: true, trim: true },

    // ⭐ Notas de alumnos en esta materia
    notas: { type: [NotaSchema], default: [] },

    // ⭐ Alumnos inscriptos en esta materia
    alumnos: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Alumno', default: [] }
    ]
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_, ret) => {
        ret.id = ret._id;
        delete ret._id;
        return ret;
      }
    }
  }
);

// Índices recomendados
MateriaSchema.index({ nombre: 1 });
MateriaSchema.index({ profesor: 1 });

module.exports = mongoose.model('Materia', MateriaSchema);
