import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/presentation/app';
import insumo from '../src/domain/insumo';
import mesa from '../src/domain/mesa';
import comanda from '../src/domain/comanda';

const { validarInsumo, stockBajo } = insumo;
const { validarMesa } = mesa;
const { validarComanda, calcularTotal, calcularConsumoInsumos, validarTransicionEstado } = comanda;

describe('Reglas de dominio', () => {
  it('rechaza un insumo con stock negativo', () => {
    const errores = validarInsumo({ nombre: 'Arroz', unidad: 'kg', stock: -1, stockMinimo: 2 });

    expect(errores).toContain('El stock debe ser un número mayor o igual a 0');
  });

  it('rechaza un stock mínimo negativo', () => {
    const errores = validarInsumo({ nombre: 'Arroz', unidad: 'kg', stock: 10, stockMinimo: -1 });

    expect(errores).toContain('El stock mínimo debe ser un número mayor o igual a 0');
  });

  it('identifica un insumo con stock bajo', () => {
    expect(stockBajo({ stock: 3, stockMinimo: 3 })).toBe(true);
  });

  it('rechaza una mesa sin capacidad válida', () => {
    const errores = validarMesa({ numero: 1, capacidad: 0 });

    expect(errores).toContain('La capacidad debe ser mayor a 0');
  });

  it('calcula el total de una comanda real', () => {
    const total = calcularTotal([
      { nombre: 'Encebollado', cantidad: 2, precio: 4.5 },
      { nombre: 'Jugo', cantidad: 1, precio: 1.5 }
    ]);

    expect(total).toBe(10.5);
  });

  it('acumula correctamente el consumo de insumos de una comanda', () => {
    const consumo = calcularConsumoInsumos([
      { cantidad: 2, insumos: [{ insumoId: 'arroz', cantidadPorUnidad: 0.2 }] },
      { cantidad: 1, insumos: [{ insumoId: 'arroz', cantidadPorUnidad: 0.1 }] }
    ]);

    expect(consumo).toEqual([{ insumoId: 'arroz', cantidad: 0.5 }]);
  });

  it('rechaza una comanda sin ítems', () => {
    const errores = validarComanda({ mesa: 1, items: [] });

    expect(errores).toContain('Debes enviar al menos un ítem en la comanda');
  });

  it('impide retroceder el estado de una comanda', () => {
    expect(validarTransicionEstado('entregada', 'pendiente')).toBe('No se puede cambiar una comanda de entregada a pendiente');
  });
});

describe('API HTTP', () => {
  it('responde en el punto de salud', async () => {
    const respuesta = await request(app).get('/health');

    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toEqual({ status: 'ok', message: 'Servidor operativo' });
  });

  it('rechaza IDs inválidos antes de consultar la base de datos', async () => {
    const respuesta = await request(app).get('/api/mesas/id-invalido');

    expect(respuesta.status).toBe(400);
    expect(respuesta.body).toEqual({ error: 'ID no válido' });
  });

  it('responde 404 para una ruta inexistente', async () => {
    const respuesta = await request(app).get('/api/inexistente');

    expect(respuesta.status).toBe(404);
    expect(respuesta.body).toEqual({ error: 'Ruta no encontrada' });
  });

  it('rechaza JSON malformado', async () => {
    const respuesta = await request(app)
      .post('/api/insumos')
      .set('Content-Type', 'application/json')
      .send('{');

    expect(respuesta.status).toBe(400);
    expect(respuesta.body).toEqual({ error: 'El cuerpo de la solicitud no contiene JSON válido' });
  });
});
