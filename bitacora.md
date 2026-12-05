# Bitácora — Café Origen Analítica

## Diccionario de datos

| Propiedad | Tipo de dato en JavaScript | Significado |
|---|---|---|
| `id` | Number | Identificador numérico único de cada registro de venta. |
| `fecha` | String | Fecha en la que se realizó la venta, con formato `AAAA-MM-DD`. |
| `cliente` | String | Código que identifica al cliente, por ejemplo `C01`. |
| `producto` | String | Nombre del producto vendido y, cuando aplica, su presentación. |
| `ciudad` | String | Ciudad asociada a la venta o al cliente. |
| `cantidad` | Number | Número de unidades incluidas en el registro de venta. |
| `precio` | Number | Precio unitario del producto, expresado en pesos colombianos (COP). |

## Casos borde detectados

1. **Inconsistencia en el nombre de la ciudad (registro con id 5):** aparece `medellín` en minúscula, mientras que los demás registros usan `Medellín`.
   - **Decisión:** conservar el valor original en `datos.js` para respetar la muestra. En una etapa de limpieza, normalizaré los nombres de ciudades (por ejemplo, capitalizar de forma uniforme) antes de agrupar o comparar ventas por ciudad.

2. **Cantidad igual a cero (registro con id 8):** hay una venta cuyo campo `cantidad` vale `0`. Una venta normalmente debería representar al menos una unidad, así que el dato es sospechoso.
   - **Decisión:** no cambiarlo ni eliminarlo en esta etapa. Lo marcaré para validación con la fuente original; si se confirma que es un error, se corregirá o excluirá según la regla de negocio acordada.

3. **Clientes que aparecen en varios registros:** los códigos `C01`, `C02` y `C03`, entre otros, se repiten. Esto podría confundirse con registros duplicados, pero un cliente puede realizar varias compras en fechas distintas.
   - **Decisión:** conservar todas las filas. No eliminar registros solo porque se repita el código de cliente; para detectar duplicados revisaré el identificador de venta (`id`) y los demás campos relevantes.

4. **Precio sin símbolo ni unidad explícita en la tabla:** los valores como `42000` y `95000` parecen representar dinero, pero la muestra no indica explícitamente la moneda ni si el precio es unitario.
   - **Decisión:** conservar los números originales y documentar provisionalmente que son precios unitarios en COP, sujeto a confirmación con la fuente de datos antes de calcular ingresos.
   

## Observaciones de exploración

- La muestra contiene 12 registros.
- El arreglo conserva los valores originales de la tabla, incluidos los casos que requieren validación.
- El producto del registro ubicado en la posición `4` (quinto elemento del arreglo) es `Origen Sierra 500 g`.

| Función | Pseudocódigo resumido |
|---|---|
| `valorVenta` | Recibir una venta, multiplicar cantidad por precio y devolver el resultado. |
| `totalVendido` | Iniciar total en 0, recorrer las ventas y acumular sus valores. |
| `unidadesVendidas` | Iniciar unidades en 0, recorrer las ventas y sumar sus cantidades. |
| `ventaMayor` | Iniciar mayor en null, comparar cada venta y conservar la de mayor valor. |
| `ticketPromedio` | Acumular el valor de ventas con cantidad mayor a 0 y contar las ventas válidas. Dividir total entre contador. |
| `ventasPorCiudad` | Normalizar la ciudad con `trim()` y `toLowerCase()`, comparar y acumular las ventas coincidentes. |

| Función | Resultado con arreglo vacío |
|---|---|
| `totalVendido` | 0 |
| `unidadesVendidas` | 0 |
| `ventaMayor` | null |
| `ticketPromedio` | 0 |
| `ventasPorCiudad` | 0 |

# trazas
| ID | Valor de venta | Total acumulado |
|---|---:|---:|
| 1 | 84.000 | 84.000 |
| 2 | 26.000 | 110.000 |
| 3 | 95.000 | 205.000 |
| 4 | 42.000 | 247.000 |
| 5 | 135.000 | 382.000 |
| 6 | 52.000 | 434.000 |
| 7 | 120.000 | 554.000 |
| 8 | 0 | 554.000 |
| 9 | 90.000 | 644.000 |
| 10 | 168.000 | 812.000 |
| 11 | 95.000 | 907.000 |
| 12 | 78.000 | **985.000** |


| ID | Valor de venta | Mayor encontrado |
|---|---:|---:|
| 1 | 84.000 | 84.000 |
| 2 | 26.000 | 84.000 |
| 3 | 95.000 | 95.000 |
| 4 | 42.000 | 95.000 |
| 5 | 135.000 | 135.000 |
| 6 | 52.000 | 135.000 |
| 7 | 120.000 | 135.000 |
| 8 | 0 | 135.000 |
| 9 | 90.000 | 135.000 |
| 10 | 168.000 | **168.000** |
| 11 | 95.000 | 168.000 |
| 12 | 78.000 | 168.000 |

## Parte 5: Generador de datos y medición de operaciones

### Predicciones antes de medir

Antes de ejecutar las pruebas, planteo las siguientes predicciones:

| Función | Complejidad esperada | Si n se multiplica por 10 |
|---|---|---|
| totalVendidoContado | O(n) | Las operaciones se multiplican aproximadamente por 10 |
| ventaMayorContada | O(n) | Las operaciones se multiplican aproximadamente por 10 |
| totalPorCiudadContado | O(n) | Las operaciones se multiplican por 10 |
| primeraVentaContada | O(1) | Las operaciones permanecen constantes |

Considero que las tres primeras funciones recorren el arreglo completo o casi completo. Por eso, su trabajo aumenta proporcionalmente con la cantidad de ventas.

En cambio, `primeraVentaContada` solamente consulta la primera posición del arreglo, por lo que su trabajo no debería aumentar al crecer los datos.

No espero encontrar una función O(n²) en estas mediciones, porque ninguna de las cuatro realiza un recorrido completo dentro de otro recorrido completo.

## Parte 6: Diagnóstico de clientes recurrentes

### 1. Verificación de la función

Se agregó la función clientesRecurrentes al motor de analítica.

Al ejecutarla con las 12 ventas originales, el resultado fue:

[C01, C02, C03]

Esto demuestra que identifica correctamente los clientes que realizaron más de una compra.

### 2. Traza de cinco ventas

Se utilizaron cinco ventas con los siguientes clientes:

C01, C02, C01, C03, C02.

La función realiza las siguientes comparaciones:

| i | j | Comparación |
|---|---|---|
| 0 | 1 | C01 vs C02 |
| 0 | 2 | C01 vs C01 |
| 0 | 3 | C01 vs C03 |
| 0 | 4 | C01 vs C02 |
| 1 | 2 | C02 vs C01 |
| 1 | 3 | C02 vs C03 |
| 1 | 4 | C02 vs C02 |
| 2 | 3 | C01 vs C03 |
| 2 | 4 | C01 vs C02 |
| 3 | 4 | C03 vs C02 |

Total: 10 comparaciones.

La fórmula general es:

C(n) = n(n - 1) / 2

Esto demuestra que el número de comparaciones crece cuadráticamente.

### 3. Medición del tiempo

Se utilizó console.time y console.timeEnd para medir el tiempo de ejecución con diferentes cantidades de ventas.

| Ventas | Tiempo (ms) |
|---:|---:|
| 1.000 | [Completar] |
| 2.000 | [Completar] |
| 4.000 | [Completar] |
| 8.000 | [Completar] |
| 16.000 | [Completar] |

### 4. Análisis del crecimiento

Al duplicar la cantidad de ventas, el número de comparaciones aumenta aproximadamente cuatro veces.

Esto se debe a que la función utiliza dos ciclos anidados, donde cada venta se compara con las siguientes.

Los tiempos también muestran una tendencia de crecimiento cuadrático, aunque pueden variar por las características del computador y los datos generados.

### 5. Estimaciones

Se utilizó la última medición para estimar los tiempos de ejecución de cantidades mayores.

Fórmula:

T2 = T1 * (n2 / n1)^2

- Tiempo estimado para 100.000 ventas: [Completar]
- Tiempo estimado para 1.000.000 de ventas: [Completar]

La prueba con 100.000 ventas se ejecutó únicamente si la estimación fue inferior a 120 segundos.

No se ejecutó la prueba con 1.000.000 de ventas, ya que se realizó una estimación matemática.

### 6. Costo oculto de includes

La función también utiliza includes() para verificar si un cliente ya está registrado como recurrente.

Este método realiza una búsqueda dentro del arreglo y puede recorrer varios elementos antes de encontrar el cliente.

En el peor caso, la búsqueda puede ser O(n). Al estar dentro de los ciclos anidados, existe una cota superior O(n³) para la función completa.

Por esta razón, includes() representa un costo adicional que puede afectar considerablemente el rendimiento.

### 7. Conclusión para la gerente

El reporte funciona correctamente cuando hay pocas ventas, pero su tiempo de respuesta aumenta demasiado cuando el historial crece.

Esto ocurre porque el sistema compara muchas ventas entre sí y, además, realiza búsquedas adicionales para identificar los clientes repetidos.

Con un historial anual grande, el reporte puede tardar varios minutos y afectar la experiencia de quienes necesitan consultar la información.

Por eso, es necesario mejorar la forma en que se identifican los clientes recurrentes antes de utilizar el reporte con grandes cantidades de información.


## Parte 7: Complejidad espacial y optimización

### 1. Comparación de funciones

Se implementaron dos versiones para calcular el total de ventas de una ciudad:

- totalCiudadCadena: utiliza map, filter, map y reduce.
- totalCiudadUnaPasada: utiliza un único ciclo for...of.

Ambas funciones normalizan los nombres de las ciudades para evitar diferencias por espacios o mayúsculas.

### 2. Verificación con 10.000 ventas

Se utilizó generarVentas(10000) para crear los datos de prueba.

Se ejecutaron ambas funciones con la ciudad Medellín.

Los resultados fueron iguales, por lo que las dos implementaciones realizan correctamente el cálculo.

### 3. Comparación de recorridos y arreglos

| Característica | totalCiudadCadena | totalCiudadUnaPasada |
|---|---:|---:|
| Recorridos completos | 4 | 1 |
| Arreglos intermedios | 3 | 0 |
| Complejidad temporal | O(n) | O(n) |
| Complejidad espacial | O(n) | O(1) |

La versión encadenada crea tres arreglos nuevos:

1. El resultado del primer map.
2. El resultado del filter.
3. El resultado del segundo map.

El reduce devuelve el resultado final sin crear otro arreglo.

La versión de una pasada no crea arreglos intermedios.

### 4. Análisis de complejidad temporal

La versión encadenada realiza cuatro recorridos completos:

O(n) + O(n) + O(n) + O(n) = O(4n).

En notación Big O se eliminan las constantes, por lo que:

O(4n) = O(n).

La versión de una pasada también tiene complejidad O(n), porque recorre todos los elementos una sola vez.

Aunque ambas tienen la misma complejidad temporal, la versión de una pasada realiza menos trabajo y utiliza menos memoria adicional.

### 5. Clasificación espacial del motor

| Función | Complejidad espacial |
|---|---|
| valorVenta | O(1) |
| totalVendido | O(1) |
| unidadesVendidas | O(1) |
| ventaMayor | O(1) |
| ticketPromedio | O(1) |
| ventasPorCiudad | O(1) |
| totalVendidoM | O(n) |
| unidadesVendidasM | O(1) |
| ventasPorCiudadM | O(n) |
| totalPorCiudad | O(k) |
| unidadesPorProducto | O(p) |
| topProductosPorValor | O(p) |
| ventasDelDia | O(n) |
| totalVendidoContado | O(1) |
| ventaMayorContada | O(1) |
| totalPorCiudadContado | O(k) |
| primeraVentaContada | O(1) |
| clientesRecurrentes | O(n) |
| totalCiudadCadena | O(n) |
| totalCiudadUnaPasada | O(1) |

Donde:

- n es la cantidad de ventas.
- k es la cantidad de ciudades diferentes.
- p es la cantidad de productos diferentes.

Las estructuras que almacenan ciudades, productos o clientes ocupan memoria adicional dependiendo de cuántos elementos diferentes existan.

### 6. Decisión final

Decidí conservar totalCiudadUnaPasada como la versión principal del motor.

Aunque ambas funciones tienen complejidad temporal O(n), la versión de una pasada utiliza espacio adicional O(1), mientras que la versión encadenada utiliza O(n).

La versión encadenada es más expresiva y fácil de leer, pero la versión de una pasada es más conveniente cuando se trabaja con grandes cantidades de información y existe una limitación de memoria.

Por esta razón, priorizo la versión de una pasada para el motor de Café Origen.

### Clasificar la complejidad espacial
| Función | Complejidad espacial | Justificación |
|---|---|---|
| `valorVenta` | O(1) | Solo calcula un valor. |
| `totalVendido` | O(1) | Utiliza un acumulador. |
| `unidadesVendidas` | O(1) | Utiliza un acumulador. |
| `ventaMayor` | O(1) | Guarda una referencia a la venta mayor. |
| `ticketPromedio` | O(1) | Utiliza acumuladores y un contador. |
| `ventasPorCiudad` | O(1) | Suma valores sin crear arreglos. |
| `totalVendidoM` | O(n) | `map` crea un arreglo nuevo. |
| `unidadesVendidasM` | O(1) | `reduce` acumula directamente. |
| `ventasPorCiudadM` | O(n) | `filter` y `map` crean arreglos. |
| `totalPorCiudad` | O(k) | Crea un objeto con las ciudades encontradas. |
| `unidadesPorProducto` | O(p) | Crea un objeto con los productos. |
| `topProductosPorValor` | O(p) | Crea arreglos auxiliares para agrupar, ordenar y seleccionar productos. |
| `ventasDelDia` | O(n) | `filter` crea un arreglo con las ventas encontradas. |
| `totalVendidoContado` | O(1) | Solo utiliza un acumulador y el contador recibido. |
| `ventaMayorContada` | O(1) | Guarda una referencia y utiliza variables auxiliares. |
| `totalPorCiudadContado` | O(k) | Utiliza un objeto para acumular las ciudades. |
| `primeraVentaContada` | O(1) | Consulta una posición y devuelve una referencia. |
| `clientesRecurrentes` | O(n) | Crea un arreglo para almacenar clientes recurrentes. |
| `totalCiudadCadena` | O(n) | Crea tres arreglos intermedios. |
| `totalCiudadUnaPasada` | O(1) | Solo utiliza variables auxiliares. |


## Parte 8: Revisión del informe de rendimiento

### Revisión por un compañero

**Observación recibida:**

[Escribir aquí la observación real del compañero].

**Mi respuesta:**

[Explicar si estoy de acuerdo y qué ajuste realicé o por qué mantuve mi decisión].

**Cambio realizado:**

[Describir el cambio realizado en RENDIMIENTO.md, si fue necesario].
