# Café Origen – Motor de Analítica de Ventas v1.0

## Descripción

Café Origen es un motor de analítica desarrollado en JavaScript con Node.js para procesar información de ventas de una tienda de café.

Su objetivo es transformar registros de ventas en indicadores y análisis comerciales que permitan tomar decisiones sobre productos, ciudades, clientes, promociones y temporadas.

La versión 1.0 integra algoritmos optimizados y estructuras de datos como `Set` y `Map`, además de técnicas como ventana deslizante y dos punteros.

## Requisitos

- Node.js instalado.
- Git para clonar el repositorio.
- No requiere dependencias externas.

## Instalación

Clona el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresa a la carpeta:

```bash
cd cafe-origen-analitica
```

No necesitas instalar paquetes adicionales.

## Ejecución

### Reporte con los datos originales

```bash
node src/reporte.js
```

### Reporte con 10.000 ventas generadas

```bash
node src/reporte.js 10000
```

### Reporte con 100.000 ventas generadas

```bash
node src/reporte.js 100000
```

El parámetro numérico indica cuántas ventas aleatorias se deben generar para el análisis.

## ¿Qué preguntas responde el motor?

El reporte permite responder preguntas como:

1. ¿Cuánto dinero se vendió en total?
2. ¿Cuántas unidades se vendieron?
3. ¿Cuál fue el valor promedio de una venta?
4. ¿Cuál fue la venta de mayor valor?
5. ¿Qué ciudad generó más ingresos?
6. ¿Qué productos tuvieron más unidades vendidas?
7. ¿Cuáles fueron los tres productos con mayores ingresos?
8. ¿Qué clientes realizaron compras recurrentes?
9. ¿Cuál es el producto más vendido por apariciones en cada ciudad?
10. ¿Qué dos productos forman un combo para una tarjeta regalo de $87.000?
11. ¿Cuál es el primer cliente que realizó una sola compra?
12. ¿Cuál fue la mejor semana de ventas?

## Funcionalidades y optimizaciones

- Indicadores generales de ventas.
- Agrupaciones por ciudad y producto.
- Ranking de productos por ingresos.
- Identificación de clientes recurrentes con Set y Map.
- Búsqueda de complementos con Map.
- Conteo de frecuencias por ciudad.
- Identificación del primer cliente con una sola compra.
- Análisis de semanas mediante ventana deslizante.
- Búsqueda de combinaciones de productos mediante dos punteros.
- Generación de datos para pruebas de rendimiento.

## Estructura del proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js
│   ├── analitica.js
│   ├── generador.js
│   ├── catalogo.js
│   ├── reporte.js
│   ├── explorar.js
│   └── archivos de pruebas y medición
├── bitacora.md
├── RENDIMIENTO.md
└── README.md
```

### Archivos principales

- `datos.js`: contiene los registros originales de ventas.
- `analitica.js`: contiene las funciones de cálculo, agrupación y optimización.
- `generador.js`: permite crear conjuntos de ventas para probar el motor.
- `catalogo.js`: contiene los productos y precios disponibles.
- `reporte.js`: integra las funciones y muestra el análisis completo.
- `RENDIMIENTO.md`: documenta las complejidades, mediciones y optimizaciones.
- `bitacora.md`: contiene el proceso de desarrollo de los doce MiniRetos.

## Complejidad y rendimiento

Las funciones principales de la versión optimizada trabajan en tiempo lineal promedio O(n), evitando los ciclos anidados innecesarios de la implementación original.

La función de clientes recurrentes fue optimizada mediante Set y Map. La búsqueda de combos utiliza Map, mientras que el análisis de semanas utiliza ventana deslizante.

El análisis de pares de productos utiliza dos punteros después de ordenar el catálogo.

Las mediciones y la comparación entre v0.1 y v1.0 se encuentran en `RENDIMIENTO.md`.

## Versión

**Café Origen Analítica v1.0**

Proyecto desarrollado como ejercicio de análisis de datos, estructuras de datos, algoritmos y optimización de rendimiento con JavaScript y Node.js.