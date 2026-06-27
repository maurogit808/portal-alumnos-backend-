// server.js

require('dotenv').config();
const http = require('http');
const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 3000;

// Manejo global de errores NO atrapados
process.on('unhandledRejection', (reason) => {
  console.error('💥 Unhandled Rejection:', reason);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.error('💥 Uncaught Exception:', err);
  process.exit(1);
});

console.log("➡️ Server.js cargado correctamente");

// Conexión a la base de datos y arranque del servidor
connectDB()
  .then(() => {
    console.log('📦 MongoDB conectado');

    // Agregá esto temporalmente en server.js adentro del .then() de connectDB:
const mongoose = require('mongoose');
console.log("🔍 NOMBRE REAL DE LA BASE DE DATOS:", mongoose.connection.name);
console.log("🔍 HOST REAL DE LA BASE DE DATOS:", mongoose.connection.host);

    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to connect to DB', err);
    process.exit(1);
  });
