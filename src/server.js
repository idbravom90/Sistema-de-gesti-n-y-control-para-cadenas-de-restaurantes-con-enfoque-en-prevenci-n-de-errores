require('dotenv').config();

const app = require('./presentation/app');
const { connectDB } = require('./persistence/db');

const PORT = process.env.PORT || 3000;

async function iniciar() {
  try {
    await connectDB(process.env.MONGODB_URI);

    app.listen(PORT, () => {
      console.log(`Servidor en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Error al iniciar:', err.message);
    process.exit(1);
  }
}

iniciar();