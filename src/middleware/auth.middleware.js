const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  // Debe venir como: "Bearer <token>"
  const parts = header.split(' ');

  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(400).json({ error: 'Formato de token inválido' });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Guarda el usuario decodificado
    next();
  } catch (error) {

    // ➔ AGREGAMOS ESTE CONSOLE PARA CAZAR EL ERROR REAL EN LA TERMINAL:
    console.error("🔥 FALLÓ JWT.VERIFY:", error.message);

    return res.status(403).json({ error: 'Token inválido o expirado' });
  }
};

module.exports = verifyToken;
