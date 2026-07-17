const mongoose = require('mongoose');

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
    },
    materia: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Materia', 
      required: true 
    }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Nota', NotaSchema);