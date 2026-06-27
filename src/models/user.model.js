const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    email: { 
      type: String, 
      required: true, 
      unique: true, 
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Email inválido']
    },

    password: { type: String, required: true },

    role: { 
      type: String, 
      enum: ['admin', 'alumno'], 
      default: 'alumno' 
    },

    // ⭐ NUEVO: verificación de email
    isVerified: {
      type: Boolean,
      default: false
    },

    // ⭐ NUEVO: token único para activar la cuenta
    verificationToken: {
      type: String,
      default: null
    }
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_, ret) => {
        ret.id = ret._id
        delete ret._id
        delete ret.password
        delete ret.verificationToken // 🔒 nunca devolver token
        return ret
      }
    }
  }
);



module.exports = mongoose.model('User', UserSchema);
