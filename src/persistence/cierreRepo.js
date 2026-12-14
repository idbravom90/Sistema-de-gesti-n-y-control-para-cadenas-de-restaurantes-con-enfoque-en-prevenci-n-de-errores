const mongoose = require('mongoose');

const cierreSchema = new mongoose.Schema(
  {
    fecha: { type: String, required: true, unique: true },
    totalVentas: { type: Number, required: true, min: 0 },
    cantidadComandas: { type: Number, required: true, min: 0 },
    estadoSincronizacion: { type: String, enum: ['pendiente', 'sincronizado', 'error'], default: 'pendiente' },
    intentosSincronizacion: { type: Number, default: 0, min: 0 },
    ultimoError: { type: String, default: null }
  },
  { timestamps: true }
);

const Cierre = mongoose.model('Cierre', cierreSchema);

async function crear(datos) {
  return await Cierre.create(datos);
}

async function buscarPorId(id) {
  return await Cierre.findById(id);
}

async function buscarPorFecha(fecha) {
  return await Cierre.findOne({ fecha });
}

async function actualizar(id, datos) {
  return await Cierre.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

module.exports = { crear, buscarPorId, buscarPorFecha, actualizar };
