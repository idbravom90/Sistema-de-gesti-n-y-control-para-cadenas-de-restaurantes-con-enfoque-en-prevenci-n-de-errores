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

## Incremento 4 — Integridad de datos y trazabilidad arquitectónica
- **Fecha:** 2026-12-05
- **Flujo / driver atendido:** Prevención de errores en comandas e inventario, consistencia del contrato API y documentación de drivers de arquitectura.
- **Archivos modificados:** Módulos de dominio, aplicación, persistencia y presentación de insumos, mesas y comandas; `docs/openapi.yaml`, `docs/arquitectura.md`, `README.md`, `tests/flujos.test.js` y `.github/workflows/pruebas.yml`.
- **Resultado:** Se incorporó stock mínimo, consultas individuales, validación de mesa existente para comandas, transiciones controladas de estado, manejo HTTP reutilizable, pruebas sobre código real e integración continua.
- **Pendientes:** Instalar dependencias y ejecutar la suite; incorporar movimientos de inventario por receta, cierre de caja, autenticación y automatización CI.

## Incremento 5 — Control de stock y contingencia de cierres
- **Fecha:** 2026-12-05
- **Flujo / driver atendido:** Integridad de inventario, prevención de sobreventa y disponibilidad ante desconexión de red.
- **Cambios realizados:** Cada ítem de comanda declara su receta de insumos. El sistema acumula el consumo, reserva stock con condición suficiente y rechaza la comanda con HTTP 409 si no existe disponibilidad. Después del registro, no permite cambiar la receta de consumo. Se agregó cierre diario local y sincronización al servidor central con estados `pendiente`, `sincronizado` y `error`.
- **Pruebas ejecutadas:** Validación de receta y acumulación de consumo mediante Vitest.
- **Pendientes:** Pruebas de integración con MongoDB para concurrencia real, autenticación de usuarios y un servidor central desplegado.
