const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Rutas
const routesAuth = require('./routes/auth.routes');
const routesAlumno = require('./routes/alumno.routes');
const routesMateria = require('./routes/materia.routes');
const routesNota = require('./routes/nota.routes');

// Middleware Global de Error
const errorHandler = require('./middleware/error.middleware');

const app = express();

// Configuración de CORS dinámica: Acepta localhost y cualquier app de Vercel
const corsOptions = {
  origin: function (origin, callback) {
    // Permitir si no hay origen (ej: herramientas como Postman)
    // o si es localhost o si termina en .vercel.app
    if (!origin || 
        origin === 'http://localhost:5173' || 
        origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('No permitido por CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
};

// Middlewares globales
app.use(cors(corsOptions));
app.use(express.json());
app.use(morgan('dev'));

// Montaje de Endpoints
app.use('/api/auth', routesAuth);
app.use('/api/alumnos', routesAlumno);
app.use('/api/materias', routesMateria);
app.use('/api/notas', routesNota);

// Endpoint Raíz
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Portal de Alumnos API v1.0' });
});

// Manejador centralizado de errores
app.use(errorHandler);

module.exports = app;