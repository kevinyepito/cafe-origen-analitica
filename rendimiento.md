# Informe técnico de rendimiento
## Café Origen — Motor de analítica v0.2

**Propósito:** documentar el rendimiento del motor de analítica, analizar su consumo de memoria y evaluar su comportamiento ante el crecimiento del historial de ventas.

**Entorno de pruebas:** Node.js. Los tiempos dependen del equipo donde se ejecuten las pruebas.

---

## 1. Clasificación de funciones

En esta tabla se documentan las funciones del motor, su propósito y sus complejidades.

| Función | Qué hace | Tiempo | Espacio | Justificación |
|---|---|---|---|---|
| `valorVenta` | Calcula cantidad por precio. | O(1) | O(1) | Realiza una multiplicación sin recorrer datos. |
| `totalVendido` | Suma el valor de todas las ventas. | O(n) | O(1) | Recorre las ventas una vez y utiliza un acumulador. |
| `unidadesVendidas` | Suma las unidades vendidas. | O(n) | O(1) | Recorre el arreglo y acumula cantidades. |
| `ventaMayor` | Encuentra la venta de mayor valor. | O(n) | O(1) | Recorre las ventas y conserva una referencia a la mayor. |
| `ticketPromedio` | Calcula el promedio de las ventas válidas. | O(n) | O(1) | Realiza un recorrido y utiliza acumuladores. |
| `ventasPorCiudad` | Suma las ventas de una ciudad. | O(n) | O(1) | Recorre las ventas y acumula los valores coincidentes. |
| `totalVendidoM` | Calcula el total mediante `map` y `reduce`. | O(n) | O(n) | `map` crea un arreglo proporcional a las ventas. |
| `unidadesVendidasM` | Suma unidades utilizando `reduce`. | O(n) | O(1) | Acumula el resultado sin crear otro arreglo. |
| `ventasPorCiudadM` | Filtra y suma las ventas de una ciudad. | O(n) | O(n) | `filter` y `map` generan arreglos intermedios. |
| `totalPorCiudad` | Agrupa el valor vendido por ciudad. | O(n) | O(k) | Recorre las ventas y almacena los totales por ciudad. |
| `unidadesPorProducto` | Agrupa las unidades por producto. | O(n) | O(p) | Recorre las ventas y crea un acumulador por producto. |
| `topProductosPorValor` | Ordena los productos por ingresos y devuelve los primeros. | O(n + p log p) | O(p) | Agrupa los ingresos, crea arreglos auxiliares y ordena los productos. |
| `ventasDelDia` | Filtra las ventas de una fecha. | O(n) | O(n) | Recorre las ventas y crea un arreglo con las coincidencias. |
| `totalVendidoContado` | Suma ventas contando operaciones. | O(n) | O(1) | Recorre el arreglo y modifica un contador externo. |
| `ventaMayorContada` | Busca la venta mayor contando operaciones. | O(n) | O(1) | Recorre las ventas y realiza comparaciones. |
| `totalPorCiudadContado` | Agrupa ventas por ciudad contando operaciones. | O(n) | O(k) | Recorre las ventas y almacena totales por ciudad. |
| `primeraVentaContada` | Devuelve la primera venta contando operaciones. | O(1) | O(1) | Consulta una posición del arreglo. |
| `clientesRecurrentes` | Identifica clientes con más de una compra. | O(n²) observado; hasta O(n³) en el peor caso por `includes`. | O(n) | Compara pares de ventas y almacena clientes recurrentes. |
| `totalCiudadCadena` | Calcula ventas por ciudad usando métodos encadenados. | O(n) | O(n) | Realiza cuatro recorridos y crea tres arreglos intermedios. |
| `totalCiudadUnaPasada` | Calcula ventas por ciudad en un único ciclo. | O(n) | O(1) | Recorre una vez las ventas y acumula directamente. |

**Convenciones:**

- `n`: cantidad de ventas.
- `k`: cantidad de ciudades diferentes.
- `p`: cantidad de productos diferentes.

En el peor caso, `k` y `p` pueden crecer proporcionalmente a `n`.

La complejidad de `clientesRecurrentes` merece una aclaración: el doble ciclo realiza O(n²) comparaciones entre pares. Sin embargo, `includes` también puede recorrer el arreglo de clientes recurrentes. Por ello, su cota superior conservadora es O(n³), aunque las mediciones pueden mostrar un crecimiento cercano a O(n²).

---

## 2. Evidencia de mediciones con 10.000 ventas

Se utilizó el generador de datos del proyecto para producir un historial de 10.000 ventas.

### 2.1. Conteo de operaciones

Resultados de las funciones instrumentadas:

| Función | Operaciones con 10.000 ventas |
|---|---:|
| `totalVendidoContado` | 10.000 |
| `ventaMayorContada` | 19.999 |
| `totalPorCiudadContado` | 20.000 |
| `primeraVentaContada` | 1 |

Estos valores corresponden a las reglas de conteo implementadas en las funciones.

### 2.2. Tiempos de ejecución

Los siguientes valores se obtuvieron ejecutando `node src/medirRendimiento.js`.

| Función | Tiempo medido (ms) |
|---|---:|
| `totalVendido` | [Completar] |
| `unidadesVendidas` | [Completar] |
| `ventaMayor` | [Completar] |
| `ticketPromedio` | [Completar] |
| `ventasPorCiudad` | [Completar] |
| `totalVendidoM` | [Completar] |
| `unidadesVendidasM` | [Completar] |
| `ventasPorCiudadM` | [Completar] |
| `totalPorCiudad` | [Completar] |
| `unidadesPorProducto` | [Completar] |
| `topProductosPorValor` | [Completar] |
| `ventasDelDia` | [Completar] |
| `totalCiudadCadena` | [Completar] |
| `totalCiudadUnaPasada` | [Completar] |
| `clientesRecurrentes` | [Completar] |

Los tiempos pueden variar dependiendo del computador y de las condiciones de ejecución.

---

## 3. Proyección para 1.000.000 de ventas

Para realizar las proyecciones se utiliza como referencia la medición de 10.000 ventas.

El nuevo volumen representa 100 veces la cantidad inicial.

Las estimaciones se calculan según la complejidad temporal:

- O(1): tiempo base.
- O(n): tiempo base multiplicado por 100.
- O(n²): tiempo base multiplicado por 10.000.
- O(n³): tiempo base multiplicado por 1.000.000.

### 3.1. Proyección de reportes

| Reporte o función | Complejidad usada para proyectar | Tiempo con 10.000 ventas | Estimación con 1.000.000 |
|---|---|---:|---:|
| Resumen general (`totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`) | O(n) | [Completar] ms | [Tiempo × 100] ms |
| Ventas por ciudad (`totalPorCiudad`) | O(n) | [Completar] ms | [Tiempo × 100] ms |
| Unidades por producto (`unidadesPorProducto`) | O(n) | [Completar] ms | [Tiempo × 100] ms |
| Ranking de productos (`topProductosPorValor`) | O(n + p log p) | [Completar] ms | Estimación según p |
| Ventas de un día (`ventasDelDia`) | O(n) | [Completar] ms | [Tiempo × 100] ms |
| Total por ciudad con cadena | O(n) | [Completar] ms | [Tiempo × 100] ms |
| Total por ciudad en una pasada | O(n) | [Completar] ms | [Tiempo × 100] ms |
| Clientes recurrentes | O(n²) observado | [Completar] ms | [Tiempo × 10.000] ms |

La proyección de clientes recurrentes utiliza el crecimiento cuadrático observado en las mediciones de los MiniRetos 5 y 6. No representa una garantía de rendimiento: el uso de `includes` puede elevar el costo en escenarios desfavorables.

Para el ranking de productos, la proyección depende también de cuántos productos diferentes existan, porque la función debe ordenar esos productos.

Las proyecciones son aproximaciones teóricas y no mediciones reales de un millón de ventas.

---

## 4. Riesgos de rendimiento

Se ordenan las funciones de mayor a menor riesgo considerando el crecimiento del tiempo de ejecución y el consumo de memoria.

| Prioridad | Función | Riesgo | Motivo |
|---:|---|---|---|
| 1 | `clientesRecurrentes` | Muy alto | Compara pares de ventas y realiza búsquedas adicionales con `includes`. |
| 2 | `totalCiudadCadena` | Medio | Recorre varias veces el arreglo y crea tres arreglos intermedios. |
| 3 | `ventasPorCiudadM` | Medio | Filtra y transforma datos creando arreglos adicionales. |
| 4 | `totalVendidoM` | Medio | Crea un arreglo nuevo con `map`. |
| 5 | `topProductosPorValor` | Medio | Agrupa y ordena los productos, utilizando memoria auxiliar. |
| 6 | `ventasDelDia` | Medio | Crea un arreglo nuevo con las ventas encontradas. |
| 7 | `totalPorCiudad` y `unidadesPorProducto` | Bajo | Guardan acumuladores por categoría, sin comparar todos los pares de ventas. |
| 8 | Funciones lineales con acumuladores | Bajo | Recorren los datos una vez y utilizan memoria adicional constante. |
| 9 | `primeraVentaContada` y `valorVenta` | Muy bajo | Realizan operaciones independientes del tamaño del historial. |

El principal criterio es la cantidad de trabajo adicional que debe realizar cada función cuando aumenta el número de ventas.

La función de clientes recurrentes representa el mayor riesgo porque su crecimiento puede ser mucho más rápido que el de las funciones lineales.

---

## 5. Plan de optimización

### Función prioritaria: `clientesRecurrentes`

Actualmente, la función compara cada venta con las siguientes para identificar si un cliente aparece más de una vez.

Esto provoca que una misma información se revise repetidamente.

Además, utiliza `includes` para buscar si un cliente ya fue agregado al arreglo de recurrentes.

### Trabajo que se repite

1. Comparar clientes de diferentes ventas muchas veces.
2. Buscar repetidamente clientes que ya fueron identificados.
3. Recorrer el arreglo de recurrentes para comprobar si un cliente ya existe.

### Propuesta de mejora

En lugar de comparar cada venta con todas las demás, se puede utilizar un objeto o un `Map` para contar cuántas compras realiza cada cliente.

La estructura almacenaría:

- Identificador del cliente.
- Cantidad de compras registradas.

Al finalizar el recorrido, se seleccionarían los clientes cuyo número de compras sea mayor que uno.

Esto permitiría evitar las comparaciones repetidas y las búsquedas sucesivas con `includes`.

La propuesta busca reducir el tiempo de ejecución a O(n), utilizando memoria adicional proporcional al número de clientes distintos.

**Esta optimización queda documentada como propuesta y no se implementa en esta versión**, porque será desarrollada en el siguiente reto.

---

## 6. Conclusión

El motor de analítica de Café Origen puede procesar sus operaciones básicas mediante recorridos lineales, lo que permite que el trabajo aumente proporcionalmente al tamaño del historial.

Sin embargo, la función de clientes recurrentes representa un riesgo importante cuando el volumen de ventas crece, debido a sus comparaciones repetidas y búsquedas adicionales.

También se identificó que algunas funciones generan arreglos intermedios que aumentan el consumo de memoria.

Se recomienda priorizar la optimización de clientes recurrentes y utilizar recorridos únicos cuando sea posible, especialmente en los reportes que trabajarán con grandes cantidades de información.

Las decisiones de optimización se fundamentan en el análisis del código, los conteos de operaciones y las mediciones realizadas.

---

**Versión del documento:** v0.2  
**Proyecto:** Café Origen - Motor de analítica  
**Estado:** Diagnóstico y plan de optimización.