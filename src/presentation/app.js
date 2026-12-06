const express = require('express');
const insumoRoutes = require('./Routes/insumoRoutes');
const mesaRoutes = require('./Routes/mesaRoutes');
const comandaRoutes = require('./Routes/comandaRoutes');
const cierreRoutes = require('./Routes/cierreRoutes');
const { rutaNoEncontrada, manejarError } = require('./middlewares/manejarErrores');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor operativo' });
});

app.use('/api/insumos', insumoRoutes);
app.use('/api/mesas', mesaRoutes);
app.use('/api/comandas', comandaRoutes);
app.use('/api/cierres', cierreRoutes);
app.use(rutaNoEncontrada);
app.use(manejarError);

module.exports = app;
