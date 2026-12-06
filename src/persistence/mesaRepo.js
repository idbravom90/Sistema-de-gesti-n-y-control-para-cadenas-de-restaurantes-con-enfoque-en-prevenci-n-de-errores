const mongoose = require('mongoose');

const mesaSchema = new mongoose.Schema(
  {
    numero: { type: Number, required: true, unique: true, min: 1 },
    capacidad: { type: Number, required: true, min: 1 },
    estado: {
      type: String,
      enum: ['libre', 'ocupada', 'reservada'],
      default: 'libre'
    }
  },
  { timestamps: true }
);

const Mesa = mongoose.model('Mesa', mesaSchema);

async function crear(datos) {
  return await Mesa.create(datos);
}

async function listar() {
  return await Mesa.find().sort({ numero: 1 });
}

async function buscarPorId(id) {
  return await Mesa.findById(id);
}

async function buscarPorNumero(numero) {
  return await Mesa.findOne({ numero });
}

async function actualizar(id, datos) {
  return await Mesa.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

async function eliminar(id) {
  return await Mesa.findByIdAndDelete(id);
}

module.exports = { crear, listar, buscarPorId, buscarPorNumero, actualizar, eliminar };
