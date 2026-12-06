# Sistema de gestión y control para cadenas de restaurantes con enfoque en prevención de errores

Sistema de gestión y control operativo para cadenas de restaurantes enfocado en la prevención de errores de inventario, comandas y cierres de caja, implementado como monolito organizado en capas con Node.js, Express y MongoDB (Mongoose).

## Arquitectura en capas
- `src/presentation/`: rutas y controladores HTTP (`app.js`, `server.js`, `Routes/`, `Controllers/`).
- `src/application/`: casos de uso y reglas de aplicación (`insumoService.js`, `mesaService.js`, `comandaService.js`).
- `src/domain/`: entidades y reglas de negocio (`insumo.js`, `mesa.js`, `comanda.js`).
- `src/persistence/`: repositorios y acceso a datos (`db.js`, `insumoRepo.js`, `mesaRepo.js`, `comandaRepo.js`).
- `docs/`: contrato de API (`openapi.yaml`) y bitácora de incrementos (`bitacora.md`).
- `tests/`: pruebas automatizadas (`flujos.test.js`).

## Requisitos e instalación
1. Tener instalado **Node.js** y acceso a una instancia de **MongoDB** (local o Atlas).
2. Instalar dependencias ejecutando `npm install` en la raíz del proyecto.

## Configuración de entorno
1. Copia el archivo de ejemplo `.env.example` a `.env` mediante `cp .env.example .env` (no subas `.env` al repositorio).
2. Configura en `.env` las variables necesarias (URI de conexión a MongoDB y puerto del servidor).

## Ejecución del servidor
Inicia la aplicación ejecutando `npm start` en la terminal.

## Pruebas automatizadas
Ejecuta la suite de pruebas con Vitest mediante `npm test`.

GitHub Actions ejecuta la misma suite automáticamente con cada `push` y cada solicitud de cambios.

## Documentación de la API
El contrato OpenAPI se encuentra en `docs/openapi.yaml`, el historial de incrementos en `docs/bitacora.md` y la evidencia arquitectónica en `docs/arquitectura.md`.

## Flujos protegidos
- Los insumos manejan `stock` y `stockMinimo` para identificar existencias bajas.
- Cada comanda debe referenciar una mesa existente.
- El total de la comanda se calcula en el servidor a partir de sus ítems.
- Los estados de una comanda avanzan en el orden `pendiente`, `en_preparacion`, `entregada` y `pagada`.
- La API valida identificadores, JSON malformado y rutas inexistentes con respuestas claras.
- Cada plato de una comanda declara los insumos y cantidades que consume; la API reserva existencias o rechaza la venta cuando el stock es insuficiente.
- Los cierres diarios se almacenan localmente y pueden sincronizarse con `SERVIDOR_CENTRAL_URL`; los fallos de red conservan el cierre para reintento.
