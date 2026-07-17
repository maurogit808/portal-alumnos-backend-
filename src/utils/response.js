// utils/response.js
const success = (res, data, message = 'Operación exitosa', status = 200) => {
  res.status(status).json({
    success: true,
    message,
    data
  });
};

const error = (res, message = 'Error interno', status = 500) => {
  res.status(status).json({
    success: false,
    message
  });
};

module.exports = { success, error };