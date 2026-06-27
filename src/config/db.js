const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/portal_alumnos';
    const dbName = process.env.DB_NAME || 'portal_alumnos';

    await mongoose.connect(uri, { dbName });

    console.log(`📦 MongoDB conectado a la base: ${dbName}`);
  } catch (error) {
    console.error('❌ Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
};

// Eventos de conexión
mongoose.connection.on('connected', () => {
  console.log('🟢 Mongoose conectado');
});

mongoose.connection.on('error', (err) => {
  console.error('⚠️ Error en Mongoose:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('🔴 Mongoose desconectado');
});

// Cerrar conexión en SIGINT
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('🔌 Mongoose desconectado por SIGINT');
  process.exit(0);
});

module.exports = connectDB;
