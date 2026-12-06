# Arquitectura del sistema

## Propósito

El sistema administra mesas, insumos y comandas de una cadena de restaurantes, con énfasis en prevenir datos inválidos, pedidos inconsistentes y pérdidas de control de inventario.

## Arquitectura en capas

```text
Cliente HTTP
  ↓
Presentación: rutas, controladores y middleware
  ↓
Aplicación: casos de uso y coordinación
  ↓
Dominio: validaciones y reglas de negocio
  ↓
Persistencia: repositorios Mongoose
  ↓
MongoDB
```

## Drivers arquitectónicos

| Tipo | Driver | Evidencia en la solución |
| --- | --- | --- |
| Funcional | Administrar mesas, insumos y comandas | Rutas REST y servicios por módulo |
| Calidad | Evitar datos inválidos | Validaciones de dominio y respuestas HTTP 400 |
| Calidad | Mantener comandas consistentes | Cálculo de total y transiciones de estado controladas |
| Calidad | Facilitar mantenimiento | Separación en presentación, aplicación, dominio y persistencia |
| Restricción técnica | API con Node.js y Express | `src/presentation` |
| Restricción técnica | Persistencia con MongoDB y Mongoose | `src/persistence` |

## Escenarios de calidad

| Atributo | Fuente | Estímulo | Respuesta esperada | Medida |
| --- | --- | --- | --- | --- |
| Confiabilidad | Cliente HTTP | Envía una comanda sin ítems | La API rechaza la solicitud | HTTP 400 y mensaje de validación |
| Integridad | Usuario operativo | Intenta regresar una comanda entregada a pendiente | La API impide la transición | HTTP 400 y cero cambios persistidos |
| Disponibilidad | Cliente HTTP | Consulta el estado del servicio | La API responde correctamente | HTTP 200 en `/health` |
| Mantenibilidad | Equipo de desarrollo | Agrega o modifica un caso de uso | El cambio se realiza en la capa correspondiente | Pruebas automatizadas de dominio y API |

## Árbol de utilidad

```text
Utilidad del sistema
├── Confiabilidad
│   ├── Rechazar comandas sin ítems
│   └── Calcular correctamente el total
├── Integridad
│   ├── Validar que la mesa exista al registrar una comanda
│   └── Impedir transiciones inválidas de estado
├── Mantenibilidad
│   ├── Separar responsabilidades por capas
│   └── Centralizar validaciones HTTP comunes
└── Disponibilidad
    └── Exponer el punto de salud del servicio
```

## Decisiones arquitectónicas

### ADR-001: Monolito en capas

Se adopta un monolito en capas para mantener una primera versión simple de desplegar y fácil de entender. La presentación recibe solicitudes HTTP, la aplicación coordina casos de uso, el dominio concentra reglas y la persistencia encapsula MongoDB.

### ADR-002: API REST con Express

Se usa Express para exponer rutas HTTP por recurso y devolver respuestas JSON con códigos de estado explícitos.

### ADR-003: MongoDB con Mongoose

Se usa MongoDB para almacenar mesas, insumos y comandas. Mongoose agrega esquemas, restricciones y validaciones de persistencia.

### ADR-004: Validación antes de persistir

Las reglas críticas se validan en el dominio y los servicios antes de llamar a los repositorios. Esto evita almacenar valores negativos, estados inválidos y comandas incompletas.
