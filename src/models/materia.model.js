const mongoose = require('mongoose');

const MateriaSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    profesor: { type: String, required: true, trim: true },
    // Solo guardamos la referencia a los alumnos inscriptos
    alumnos: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Alumno' }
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

MateriaSchema.index({ nombre: 1 });
MateriaSchema.index({ profesor: 1 });

module.exports = mongoose.model('Materia', MateriaSchema);