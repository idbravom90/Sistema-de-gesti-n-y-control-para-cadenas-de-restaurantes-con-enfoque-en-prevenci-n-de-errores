const mongoose = require('mongoose');

const insumoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    stock: { type: Number, required: true, min: 0 },
    unidad: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const Insumo = mongoose.model('Insumo', insumoSchema);

async function crear(datos) {
  return await Insumo.create(datos);
}

async function listar() {
  return await Insumo.find().sort({ createdAt: -1 });
}

async function actualizar(id, datos) {
  return await Insumo.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

async function eliminar(id) {
  return await Insumo.findByIdAndDelete(id);
}

module.exports = { crear, listar, actualizar, eliminar };