const mongoose = require('mongoose');

const insumoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    stock: { type: Number, required: true, min: 0 },
    stockMinimo: { type: Number, min: 0, default: 0 },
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

async function buscarPorId(id) {
  return await Insumo.findById(id);
}

async function reservarStock(id, cantidad) {
  return await Insumo.findOneAndUpdate(
    { _id: id, stock: { $gte: cantidad } },
    { $inc: { stock: -cantidad } },
    { new: true }
  );
}

async function devolverStock(id, cantidad) {
  return await Insumo.findByIdAndUpdate(id, { $inc: { stock: cantidad } }, { new: true });
}

async function actualizar(id, datos) {
  return await Insumo.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

async function eliminar(id) {
  return await Insumo.findByIdAndDelete(id);
}

module.exports = { crear, listar, buscarPorId, reservarStock, devolverStock, actualizar, eliminar };
