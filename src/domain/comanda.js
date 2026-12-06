const ESTADOS_COMANDA = ['pendiente', 'en_preparacion', 'entregada', 'pagada'];

const TRANSICIONES_VALIDAS = {
  pendiente: ['pendiente', 'en_preparacion'],
  en_preparacion: ['en_preparacion', 'entregada'],
  entregada: ['entregada', 'pagada'],
  pagada: ['pagada']
};

function validarComanda(datos) {
  const errores = [];

  if (datos.mesa === undefined || typeof datos.mesa !== 'number' || Number.isNaN(datos.mesa) || datos.mesa <= 0) {
    errores.push('El número de mesa debe ser mayor a 0');
  }

  if (!Array.isArray(datos.items) || datos.items.length === 0) {
    errores.push('Debes enviar al menos un ítem en la comanda');
  } else {
    datos.items.forEach((item, index) => {
      const pos = index + 1;
      if (!item || typeof item.nombre !== 'string' || item.nombre.trim() === '') {
        errores.push(`Falta el nombre en el ítem ${pos}`);
      }
      if (item.cantidad === undefined || typeof item.cantidad !== 'number' || Number.isNaN(item.cantidad) || item.cantidad <= 0) {
        errores.push(`La cantidad del ítem ${pos} debe ser mayor a 0`);
      }
      if (item.precio === undefined || typeof item.precio !== 'number' || Number.isNaN(item.precio) || item.precio < 0) {
        errores.push(`El precio del ítem ${pos} debe ser mayor o igual a 0`);
      }
      if (!Array.isArray(item.insumos) || item.insumos.length === 0) {
        errores.push(`Debes indicar los insumos del ítem ${pos}`);
      } else {
        item.insumos.forEach((insumo) => {
          if (!insumo || typeof insumo.insumoId !== 'string' || insumo.insumoId.trim() === '' || typeof insumo.cantidadPorUnidad !== 'number' || insumo.cantidadPorUnidad <= 0) {
            errores.push(`Los insumos del ítem ${pos} no son válidos`);
          }
        });
      }
    });
  }

  if (datos.estado !== undefined && !ESTADOS_COMANDA.includes(datos.estado)) {
    errores.push('Estado no válido (usa: pendiente, en_preparacion, entregada o pagada)');
  }

  return errores;
}

function calcularTotal(items) {
  return items.reduce((acum, item) => acum + item.cantidad * item.precio, 0);
}

function calcularConsumoInsumos(items) {
  const consumos = new Map();

  items.forEach((item) => {
    item.insumos.forEach((insumo) => {
      const cantidad = item.cantidad * insumo.cantidadPorUnidad;
      const insumoId = String(insumo.insumoId);
      consumos.set(insumoId, (consumos.get(insumoId) || 0) + cantidad);
    });
  });

  return [...consumos.entries()].map(([insumoId, cantidad]) => ({ insumoId, cantidad }));
}

function validarTransicionEstado(estadoActual, estadoNuevo) {
  if (!TRANSICIONES_VALIDAS[estadoActual].includes(estadoNuevo)) {
    return `No se puede cambiar una comanda de ${estadoActual} a ${estadoNuevo}`;
  }

  return null;
}

module.exports = { validarComanda, calcularTotal, calcularConsumoInsumos, validarTransicionEstado };
