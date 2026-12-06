function validarInsumo(datos) {
  const errores = [];

  if (!datos.nombre || typeof datos.nombre !== 'string' || datos.nombre.trim() === '') {
    errores.push('Falta el nombre del insumo');
  }

  if (datos.stock === undefined || typeof datos.stock !== 'number' || Number.isNaN(datos.stock) || datos.stock < 0) {
    errores.push('El stock debe ser un número mayor o igual a 0');
  }

  if (datos.stockMinimo !== undefined && (typeof datos.stockMinimo !== 'number' || Number.isNaN(datos.stockMinimo) || datos.stockMinimo < 0)) {
    errores.push('El stock mínimo debe ser un número mayor o igual a 0');
  }

  if (!datos.unidad || typeof datos.unidad !== 'string' || datos.unidad.trim() === '') {
    errores.push('Falta la unidad (ej. kg, lt, und)');
  }

  return errores;
}

function stockBajo(datos) {
  return datos.stock <= datos.stockMinimo;
}

module.exports = { validarInsumo, stockBajo };
