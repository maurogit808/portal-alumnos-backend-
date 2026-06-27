const mongoose = require('mongoose');

const NotaSchema = new mongoose.Schema(
  {
    alumno: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Alumno', 
      required: true 
    },

    materia: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Materia', 
      required: true 
    },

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

    fecha: { 
      type: Date, 
      default: Date.now 
    }
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_, ret) => {
        ret.id = ret._id
        delete ret._id
        return ret
      }
    }
  }
);

// Índices recomendados
NotaSchema.index({ alumno: 1 });
NotaSchema.index({ materia: 1 });

module.exports = mongoose.model('Nota', NotaSchema);
