const validateBody = (schema) => (req, res, next) => {
  if (!schema) return next();

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      message: 'Datos inválidos',
      details: error.details.map((d) => d.message)
    });
  }

  next();
};

module.exports = { validateBody };
