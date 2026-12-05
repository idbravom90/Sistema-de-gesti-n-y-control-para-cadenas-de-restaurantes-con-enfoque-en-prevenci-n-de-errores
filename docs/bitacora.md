# Bitácora de incrementos y cambios — Sistema de Gestión para Restaurantes

## Incremento 1 — Estructura en capas y módulo de Insumos
- **Fecha:** 2026-12-04
- **Flujo / driver atendido:** Monolito en capas (`domain`, `application`, `persistence`, `presentation`) y gestión de insumos/inventario.
- **Archivos modificados:** `src/domain/insumo.js`, `src/persistence/insumoRepo.js`, `src/application/insumoService.js`, `src/presentation/Controllers/insumoController.js`, `src/presentation/Routes/insumoRoutes.js`, `src/persistence/db.js`, `src/presentation/app.js`, `src/presentation/server.js`.
- **Pruebas ejecutadas:** Pruebas manuales de `POST`, `GET`, `PUT` y `DELETE` en Postman y comprobación de conexión a MongoDB.
- **Resultado:** Funcionalidad operativa con separación de responsabilidades por capa.
- **Pendientes:** Implementar módulos de mesas y comandas, contrato OpenAPI y pruebas automatizadas.

## Incremento 2 — Módulos de Mesas y Comandas
- **Fecha:** 2026-12-05
- **Flujo / driver atendido:** Administración de mesas y registro de comandas con cálculo de total y manejo de errores.
- **Archivos modificados:** `src/domain/mesa.js`, `src/persistence/mesaRepo.js`, `src/application/mesaService.js`, `src/presentation/Controllers/mesaController.js`, `src/presentation/Routes/mesaRoutes.js`, `src/domain/comanda.js`, `src/persistence/comandaRepo.js`, `src/application/comandaService.js`, `src/presentation/Controllers/comandaController.js`, `src/presentation/Routes/comandaRoutes.js`, `src/presentation/app.js`.
- **Pruebas ejecutadas:** Pruebas manuales en Postman para casos válidos y errores (`400`/`404`).
- **Resultado:** Flujos principales de mesas y comandas operando de extremo a extremo.
- **Pendientes:** Cerrar `docs/openapi.yaml`, agregar suite automatizada en `tests/` y actualizar `README.md`.

## Incremento 3 — Contrato OpenAPI, pruebas automatizadas con Vitest y documentación
- **Fecha:** 2026-12-05
- **Flujo / driver atendido:** Trazabilidad de API (`docs/openapi.yaml`), pruebas automatizadas (`tests/flujos.test.js` con `npm test`) y guía de uso (`README.md`).
- **Archivos modificados:** `docs/openapi.yaml`, `tests/flujos.test.js`, `docs/bitacora.md`, `README.md`, `package.json`.
- **Pruebas ejecutadas:** `npm test` (`vitest run`) sobre `tests/flujos.test.js` (casos exitosos y de error para insumos, mesas y comandas).
- **Resultado:** 6/6 pruebas automatizadas aprobadas (`Test Files 1 passed`, `Tests 6 passed`).
- **Pendientes:** Verificar `README.md` y `docs/openapi.yaml`, hacer `git push` sin datos sensibles y registrar enlace, rama y commit en Moodle.