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

// Configuración de CORS segura para producción
const corsOptions = {
  origin: [
    'http://localhost:5173', // Tu entorno local de desarrollo
    'https://portal-alumnos-frontend.vercel.app' // ¡CAMBIÁ ESTO POR LA URL REAL DE VERCEL!
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
};

// Middlewares globales
app.use(cors(corsOptions));
app.use(express.json());
app.use(morgan('dev'));

// Montaje de Endpoints Estructurados
app.use('/api/auth', routesAuth);
app.use('/api/alumnos', routesAlumno);
app.use('/api/materias', routesMateria);
app.use('/api/notas', routesNota);

// Endpoint Raíz (Verificación de estado)
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Portal de Alumnos API v1.0' });
});

// Manejador centralizado de errores (Debe ser el último app.use)
app.use(errorHandler);

module.exports = app;