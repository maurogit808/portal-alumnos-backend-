const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500; // Soportamos ambas formas comunes

  // Log detallado solo en desarrollo
  if (process.env.NODE_ENV !== 'production') {
    console.error('🔥 ERROR:', err);
  }

  res.status(status).json({
    status: 'error',
    statusCode: status,
    message: err.message || 'Error interno del servidor.', // 👈 Agregamos "message" para el Front
    error: err.message || 'Error interno del servidor.',   // Mantenemos "error" por compatibilidad
    path: req.originalUrl,
    method: req.method
  });
};

module.exports = errorHandler;