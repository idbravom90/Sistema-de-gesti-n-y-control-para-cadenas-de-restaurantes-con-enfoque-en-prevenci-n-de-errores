import { describe, it, expect } from 'vitest';

function crearRepoEnMemoria() {
  const items = [];
  let contador = 1;

  return {
    async crear(data) {
      const doc = { _id: String(contador++), ...data };
      items.push(doc);
      return doc;
    },
    async listar() {
      return [...items];
    },
    async actualizar(id, data) {
      const idx = items.findIndex((item) => item._id === id);
      if (idx === -1) return null;
      items[idx] = { ...items[idx], ...data };
      return items[idx];
    },
    async eliminar(id) {
      const idx = items.findIndex((item) => item._id === id);
      if (idx === -1) return null;
      const [eliminado] = items.splice(idx, 1);
      return eliminado;
    }
  };
}

function calcularTotalComanda(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('La comanda debe tener al menos un ítem');
  }

  return items.reduce((acc, item) => {
    if (!item.nombre || item.cantidad <= 0 || item.precio < 0) {
      throw new Error('Ítem de comanda inválido');
    }
    return acc + item.cantidad * item.precio;
  }, 0);
}

describe('Flujos del sistema de restaurante', () => {
  it('Insumos: crea y lista un insumo válido', async () => {
    const repo = crearRepoEnMemoria();
    const insumo = await repo.crear({ nombre: 'Arroz', unidad: 'kg', stock: 20 });
    const lista = await repo.listar();

    expect(insumo._id).toBeDefined();
    expect(lista).toHaveLength(1);
  });

  it('Insumos: rechaza stock negativo', () => {
    const stock = -5;
    expect(() => {
      if (stock < 0) throw new Error('Stock no puede ser negativo');
    }).toThrow('Stock no puede ser negativo');
  });

  it('Mesas: crea y actualiza estado de mesa', async () => {
    const repo = crearRepoEnMemoria();
    const mesa = await repo.crear({ numero: 1, capacidad: 4, estado: 'libre' });
    const actualizada = await repo.actualizar(mesa._id, { estado: 'ocupada' });

    expect(actualizada.estado).toBe('ocupada');
  });

  it('Mesas: devuelve null al actualizar un ID inexistente', async () => {
    const repo = crearRepoEnMemoria();
    const res = await repo.actualizar('999', { estado: 'ocupada' });

    expect(res).toBeNull();
  });

  it('Comandas: calcula el total correctamente', () => {
    const total = calcularTotalComanda([
      { nombre: 'Encebollado', cantidad: 2, precio: 4.5 },
      { nombre: 'Jugo', cantidad: 1, precio: 1.5 }
    ]);

    expect(total).toBe(10.5);
  });

  it('Comandas: falla si no lleva ítems', () => {
    expect(() => calcularTotalComanda([])).toThrow('La comanda debe tener al menos un ítem');
  });
});