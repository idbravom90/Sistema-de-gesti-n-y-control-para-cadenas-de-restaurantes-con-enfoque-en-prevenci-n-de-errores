const ESTADOS_COMANDA = ['pendiente', 'en_preparacion', 'entregada', 'pagada'];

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

module.exports = { validarComanda, calcularTotal };