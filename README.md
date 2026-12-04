# Café Origen Analítica

Proyecto inicial para explorar una muestra de 12 registros del historial de ventas de Café Origen usando Node.js.

## Requisitos

- Node.js (versión LTS)
- Git

## Estructura

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js
│   ├── analitica.js
│   └── explorar.js
├── bitacora.md
└── README.md
```

## Ejecutar la exploración

Desde la raíz del proyecto, ejecuta:

```bash
node src/explorar.js
```

El script muestra la cantidad de registros, el primero y el último, el producto del elemento en la posición 4 y la tabla completa.

## Datos y calidad

Los 12 registros se encuentran en `src/datos.js` y se exportan mediante `module.exports`. La descripción de las propiedades y los casos borde detectados están documentados en `bitacora.md`.
