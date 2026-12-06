const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    cantidad: { type: Number, required: true, min: 1 },
    precio: { type: Number, required: true, min: 0 },
    insumos: {
      type: [{
        insumoId: { type: mongoose.Schema.Types.ObjectId, required: true },
        cantidadPorUnidad: { type: Number, required: true, min: 0.0001 }
      }],
      required: true
    }
  },
  { _id: false }
);

const comandaSchema = new mongoose.Schema(
  {
    mesa: { type: Number, required: true, min: 1 },
    items: { type: [itemSchema], required: true },
    total: { type: Number, required: true, min: 0 },
    estado: {
      type: String,
      enum: ['pendiente', 'en_preparacion', 'entregada', 'pagada'],
      default: 'pendiente'
    }
  },
  { timestamps: true }
);

const Comanda = mongoose.model('Comanda', comandaSchema);

async function crear(datos) {
  return await Comanda.create(datos);
}

async function listar() {
  return await Comanda.find().sort({ createdAt: -1 });
}

async function buscarPorId(id) {
  return await Comanda.findById(id);
}

async function actualizar(id, datos) {
  return await Comanda.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

async function eliminar(id) {
  return await Comanda.findByIdAndDelete(id);
}

module.exports = { crear, listar, buscarPorId, actualizar, eliminar };
