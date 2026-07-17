// middlewares/validator.handler.js

const validatorHandler = (schema) => {
  return (req, res, next) => {
    // Validamos el body de la petición contra el esquema definido
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      // Si hay error, detenemos la ejecución y enviamos el detalle
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        details: error.details.map((d) => d.message),
      });
    }
    
    // Si todo está bien, pasamos al siguiente middleware (el controlador)
    next();
  };
};

module.exports = validatorHandler;