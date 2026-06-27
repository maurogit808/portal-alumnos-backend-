const mongoose = require('mongoose');

const AlumnoSchema = new mongoose.Schema(
  {
    legajo: { type: String, required: true, unique: true, trim: true },
    dni: { type: String, required: true, unique: true, trim: true },

    nombre: { type: String, required: true, trim: true },
    apellido: { type: String, required: true, trim: true },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Email inválido']
    },

    fechaNacimiento: { type: Date, required: true },
    curso: { type: String, required: true, trim: true },

    //  MATERIAS INSCRIPTAS
    materias: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Materia', default: [] }
    ],

    //  NOTAS DEL ALUMNO (para boletín y promedio)
    notas: [
      {
        materia: { type: mongoose.Schema.Types.ObjectId, ref: 'Materia' },
        nota: { type: Number, min: 1, max: 10 },
        fecha: { type: Date, default: Date.now }
      }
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

module.exports = mongoose.model('Alumno', AlumnoSchema);
