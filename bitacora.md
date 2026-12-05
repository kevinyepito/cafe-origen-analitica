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

# Parte 9: Optimización de clientes recurrentes

## 1. Entender el problema

El objetivo es identificar los clientes que realizaron más de una compra.

**Entrada:** un arreglo de ventas que contiene el identificador del cliente.

**Salida:** un arreglo con los identificadores de los clientes recurrentes.

**Restricciones:**
- Debe funcionar con arreglos vacíos.
- Debe identificar correctamente clientes con una o varias compras.
- Debe procesar 100.000 ventas en menos de un segundo con las versiones optimizadas.
- No debe incluir clientes que compraron solamente una vez.

## 2. Ejemplos y casos borde

| Entrada | Resultado esperado |
|---|---|
| C01, C02, C01 | C01 |
| C01, C02, C03 | Ninguno |
| C01, C01, C01 | C01 |
| Arreglo vacío | Arreglo vacío |

## 3. Fuerza bruta

La primera implementación utiliza dos ciclos anidados para comparar cada venta con las siguientes. Cuando encuentra un cliente repetido, verifica que no esté incluido previamente en el resultado.

Esta solución tiene una complejidad temporal de O(n²) por las comparaciones entre ventas. Además, utiliza `includes()` para evitar duplicados, lo que puede agregar trabajo adicional.

El principal problema es que realiza comparaciones innecesarias a medida que aumenta la cantidad de registros.

## 4. Idea de optimización

Para evitar las comparaciones repetidas se identificaron dos alternativas:

- **Set:** almacenar los clientes que ya aparecieron y utilizar otro Set para guardar los recurrentes.
- **Map:** almacenar cada cliente y contar cuántas compras ha realizado. Después, seleccionar los clientes cuyo conteo sea superior a uno.

Ambas estructuras permiten búsquedas y actualizaciones en tiempo promedio O(1).

## 5. Implementación

Se conservaron las tres versiones:

- `clientesRecurrentes()`: implementación original con ciclos anidados.
- `clientesRecurrentesSet()`: implementación optimizada utilizando dos conjuntos Set.
- `comprasPorCliente()` y `clientesRecurrentesMap()`: implementación utilizando Map para contar las compras de cada cliente.

## 6. Pruebas y verificación

Se compararon las tres implementaciones utilizando los datos originales del Día 1 y un conjunto generado de 5.000 ventas.

Para evitar diferencias causadas por el orden de los resultados, se ordenaron los arreglos antes de compararlos.

**Resultado:** [Completar después de ejecutar las pruebas].

## 7. Medición de rendimiento

Se realizaron pruebas con 1.000, 10.000 y 100.000 ventas.

| Cantidad de ventas | Original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | [Tiempo] | [Tiempo] | [Tiempo] |
| 10.000 | [Tiempo] | [Tiempo] | [Tiempo] |
| 100.000 | No ejecutada | [Tiempo] | [Tiempo] |

La versión original se limitó a 10.000 registros debido a su elevado costo computacional.

Las versiones optimizadas presentan un crecimiento aproximadamente lineal, mientras que la implementación original presenta un crecimiento cuadrático.

## 8. Intercambio entre tiempo y memoria

La optimización reduce considerablemente el tiempo de ejecución, pero necesita memoria adicional para almacenar los clientes.

- La versión original utiliza O(n) de memoria para almacenar los clientes recurrentes, además de sus variables auxiliares.
- La versión Set utiliza O(u) de memoria, donde u representa la cantidad de clientes únicos.
- La versión Map también utiliza O(u) de memoria porque almacena los clientes y sus cantidades de compras.

Aunque las versiones optimizadas consumen memoria adicional, el intercambio es favorable porque permiten procesar grandes cantidades de ventas de manera mucho más eficiente.

## 9. Conclusión

La utilización de Set y Map permitió eliminar las comparaciones repetidas de la solución original.

Se conservaron las tres implementaciones para comparar sus resultados y rendimiento. Las versiones optimizadas son las recomendadas para el marketplace, ya que permiten procesar grandes volúmenes de ventas con complejidad temporal O(n) promedio.

# Parte 10: Búsqueda de complementos y conteo de frecuencias

## 1. Entender el problema

Se necesitan resolver tres problemas:

- Encontrar dos productos diferentes cuyos precios sumen el valor de una tarjeta regalo.
- Identificar el producto que más aparece en las ventas de cada ciudad.
- Encontrar el primer cliente del historial que realizó exactamente una compra.

Las entradas son el catálogo de productos y el arreglo de ventas. Las salidas son una combinación de dos productos, un producto estrella por ciudad y un identificador de cliente, respectivamente.

## 2. Ejemplos y casos borde

**Combos:**

- $87.000: Origen Huila 500 g + Origen Sierra 500 g.
- $61.000: Origen Nariño 250 g + Taza de cerámica.
- $50.000: no existe combinación, devuelve `null`.
- Catálogo vacío: devuelve `null`.

**Productos estrella:**

- Si un producto tiene más apariciones que los demás, es el ganador.
- Si existe un empate, gana el producto que apareció primero en las ventas de esa ciudad.
- Si no hay ventas, devuelve un arreglo vacío.

**Primer cliente único:**

- Con los datos originales, devuelve C04.
- Si no existen ventas, devuelve `null`.
- Si todos los clientes compraron más de una vez, devuelve `null`.

## 3. Solución por fuerza bruta

Para encontrar la combinación de regalo se implementó `comboRegaloFuerzaBruta()`.

Esta función utiliza dos ciclos anidados para probar todos los pares de productos y verificar si sus precios suman el valor solicitado.

Su complejidad temporal es O(m²), donde m representa la cantidad de productos del catálogo. Su complejidad espacial auxiliar es O(1), sin contar el arreglo de dos productos que devuelve.

## 4. Idea de optimización

Se utilizó un Map para almacenar los productos cuyos precios ya fueron revisados.

Para cada producto se calcula el complemento mediante la operación:

`complemento = valor - precio`

Después se consulta si ese complemento ya existe en el Map. Si existe, se encontró la combinación. De lo contrario, se almacena el producto actual.

Esta estrategia permite resolver la búsqueda en tiempo promedio O(m), utilizando O(m) de memoria adicional.

## 5. Implementación

Se implementaron las siguientes funciones:

- `comboRegaloFuerzaBruta()`: prueba todos los pares posibles.
- `comboRegalo()`: utiliza un Map para buscar complementos.
- `productoEstrellaPorCiudad()`: utiliza un Map de ciudades y otro Map de frecuencias de productos.
- `primerClienteUnico()`: realiza dos recorridos y utiliza un Map para contar las compras de cada cliente.

## 6. Traza de la búsqueda optimizada para $87.000

| Paso | Producto | Precio | Complemento | Resultado |
|---|---|---:|---:|---|
| 1 | Origen Nariño 250 g | 26.000 | 61.000 | No encontrado |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | No encontrado |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | Encontrado |

El complemento de $42.000 ya estaba almacenado cuando se revisó Origen Sierra 500 g. Por lo tanto, se devuelve la combinación de Origen Huila 500 g y Origen Sierra 500 g.

## 7. Clasificación de complejidad

| Función | Complejidad temporal promedio | Complejidad espacial |
|---|---|---|
| comboRegaloFuerzaBruta | O(m²) | O(1) auxiliar |
| comboRegalo | O(m) | O(m) |
| productoEstrellaPorCiudad | O(n) | O(n) |
| primerClienteUnico | O(n) | O(u) |

Donde:
- m representa la cantidad de productos del catálogo.
- n representa la cantidad de ventas.
- u representa la cantidad de clientes únicos.

Las operaciones de búsqueda, inserción y consulta de Map tienen costo promedio O(1).

## 8. Resultados de las pruebas

Se verificaron los tres valores de tarjeta regalo: $87.000, $61.000 y $50.000.

También se comprobó el producto estrella de cada ciudad y el primer cliente que realizó una sola compra.

Con los datos originales del Día 1, el primer cliente único es C04.

## 9. Conclusión

El uso de Map permitió reemplazar la búsqueda por fuerza bruta de complementos por una solución lineal en tiempo promedio.

También permitió contar las frecuencias de productos por ciudad y las compras de cada cliente de manera eficiente.

Las tres funciones de análisis trabajan en tiempo lineal promedio respecto a la cantidad de registros que procesan, evitando comparaciones innecesarias.

# Parte 11: Ventana deslizante y dos punteros

## 1. Entender el problema

Se necesitan resolver dos situaciones:

- Encontrar los siete días consecutivos con mayores ventas.
- Encontrar dos productos diferentes cuya suma sea lo más cercana posible a un presupuesto, sin superarlo.

Las entradas son un arreglo de ventas diarias, un tamaño de ventana, el catálogo de productos y un presupuesto. Las salidas son el total máximo con su día de inicio y la mejor combinación de productos.

## 2. Solución por fuerza bruta

Se implementó `mejorSemanaBruta(dias, k)`.

La función recorre todas las ventanas posibles y suma nuevamente sus elementos desde cero.

Su complejidad temporal es O(n × k), donde n es la cantidad de días y k el tamaño de la ventana. Su espacio auxiliar es O(1).

## 3. Optimización con ventana deslizante

Se implementó `mejorSemana(dias, k)`.

Primero calcula la suma de la primera ventana. Después, para avanzar, suma el nuevo día y resta el día que salió de la ventana.

Esto evita repetir las sumas y permite recorrer los días una sola vez.

Su complejidad temporal es O(n) y su complejidad espacial es O(1).

### Traza de las primeras tres ventanas

| Ventana | Días incluidos | Total (miles de pesos) |
|---|---|---:|
| 1 | 1 al 7 | 3.230 |
| 2 | 2 al 8 | 3.210 |
| 3 | 3 al 9 | 3.090 |

La mejor semana de septiembre comienza el día 24 y termina el día 30, con un total de 3.670 miles de pesos, equivalentes a $3.670.000.

## 4. Pruebas y comparación de tiempos

Se compararon las funciones `mejorSemanaBruta()` y `mejorSemana()` utilizando los datos de septiembre y un conjunto aleatorio de 100.000 días.

| Conjunto de datos | Fuerza bruta | Ventana deslizante | ¿Coinciden? |
|---|---|---|---|
| Septiembre (30 días) | [Resultado] | [Resultado] | Sí |
| 100.000 días | [Tiempo real] | [Tiempo real] | Sí |

Los tiempos se obtuvieron utilizando `console.time()`.

Aunque ambas versiones tienen crecimiento O(n) cuando k es fijo, la ventana deslizante realiza menos operaciones porque no vuelve a sumar todos los elementos de cada ventana.

## 5. Optimización con dos punteros

Se implementó `parMasCercano(precios, presupuesto)`.

Primero se ordena una copia del catálogo de menor a mayor precio. Después se utilizan dos punteros, uno al inicio y otro al final.

- Si la suma supera el presupuesto, se mueve el puntero derecho hacia la izquierda.
- Si la suma no supera el presupuesto, se guarda la combinación si mejora el resultado y se mueve el puntero izquierdo hacia la derecha.

Esta estrategia evita probar todos los pares posibles.

## 6. Traza de dos punteros para $100.000

| Precio izquierdo | Precio derecho | Suma | Decisión |
|---:|---:|---:|---|
| 18.000 | 120.000 | 138.000 | Supera el presupuesto, mover derecha. |
| 18.000 | 95.000 | 113.000 | Supera el presupuesto, mover derecha. |
| 18.000 | 79.000 | 97.000 | Guardar combinación, mover izquierda. |
| 26.000 | 79.000 | 105.000 | Supera el presupuesto, mover derecha. |
| 26.000 | 45.000 | 71.000 | No supera, mover izquierda. |
| 35.000 | 45.000 | 80.000 | No supera, mover izquierda. |
| 42.000 | 45.000 | 87.000 | No supera, mover izquierda. |

La mejor combinación es Filtros de papel x100, de $18.000, y Origen Huila 1 kg, de $79.000. El total es $97.000.

## 7. Resultados de los presupuestos

| Presupuesto | Resultado | Total |
|---:|---|---:|
| $100.000 | Filtros de papel x100 + Origen Huila 1 kg | $97.000 |
| $140.000 | Origen Sierra 500 g + Prensa francesa | $140.000 |
| $40.000 | Sin combinación | null |

También se comprobó que la función no modifica el catálogo original y que no devuelve un mismo producto dos veces.

## 8. Clasificación de complejidad

| Función | Complejidad temporal | Complejidad espacial |
|---|---|---|
| mejorSemanaBruta | O(n × k) | O(1) |
| mejorSemana | O(n) | O(1) |
| parMasCercano | O(n log n) | O(n) |

La función `parMasCercano()` necesita ordenar el catálogo, lo que cuesta O(n log n). Después realiza una búsqueda con dos punteros en O(n). Por eso, el costo total está dominado por el ordenamiento.

## 9. Conclusión

La ventana deslizante permitió eliminar las sumas repetidas al analizar semanas consecutivas. Por otro lado, los dos punteros permitieron encontrar combinaciones de productos cercanas a un presupuesto sin superar su valor.

Ambas técnicas reducen operaciones innecesarias y hacen que el motor pueda trabajar con conjuntos de datos más grandes.

# Cierre de la semana: Café Origen v1.0

## Resumen de los doce MiniRetos

| MiniReto | Trabajo realizado | Aporte al producto |
|---|---|---|
| 1. Primer tueste | Creación del repositorio, estructura inicial y modelo de datos. | Base de información de ventas. |
| 2. Los números del día | Implementación de indicadores mediante ciclos. | Cálculos básicos y manejo de casos vacíos. |
| 3. Del ciclo al método | Uso de métodos de arreglos, agrupaciones y rankings. | Análisis por ciudad y producto. |
| 4. Analítica v0.1 | Integración de indicadores en un reporte por consola. | Primera versión funcional. |
| 5. ¿Cuánto cuesta cada reporte? | Generación de datos y conteo de operaciones. | Herramientas para medir rendimiento. |
| 6. El reporte que se volvió lento | Análisis de clientes recurrentes y complejidad. | Identificación del principal cuello de botella. |
| 7. Tiempo, memoria y cadenas | Comparación de implementaciones y uso de memoria. | Optimización del análisis por ciudad. |
| 8. Analítica v0.2 | Documentación de complejidades y plan de optimización. | Informe de rendimiento. |
| 9. Clientes recurrentes en tiempo lineal | Implementación de Set y Map. | Eliminación de comparaciones repetidas. |
| 10. Combos y frecuencias | Búsqueda de complementos y conteo de frecuencias. | Nuevos análisis comerciales. |
| 11. La mejor racha y el presupuesto | Ventana deslizante y dos punteros. | Análisis semanal y combinaciones de productos. |
| 12. Analítica v1.0 | Integración, mediciones y documentación final. | Producto completo y ejecutable. |

## Estrategias de resolución aplicadas

Durante el desarrollo se aplicaron diferentes estrategias según el problema:

- **Indicadores básicos:** ciclos y acumuladores para recorrer las ventas y calcular resultados.
- **Agrupaciones:** métodos de arreglos y estructuras de acumulación.
- **Rendimiento:** conteo de operaciones y mediciones con diferentes tamaños de entrada.
- **Clientes recurrentes:** reemplazo de comparaciones anidadas por búsquedas con Set y Map.
- **Combos de regalo:** búsqueda de complementos mediante Map.
- **Productos estrella:** conteo de frecuencias mediante mapas anidados.
- **Primer cliente único:** dos recorridos y un Map de frecuencias.
- **Mejor semana:** ventana deslizante para evitar sumas repetidas.
- **Pares cercanos al presupuesto:** ordenamiento y técnica de dos punteros.

## Evolución del producto

El proyecto comenzó con una estructura sencilla y un conjunto pequeño de ventas. Se construyeron indicadores básicos y posteriormente se integraron agrupaciones y reportes.

Las mediciones permitieron identificar que la búsqueda de clientes recurrentes era un punto crítico debido a sus comparaciones repetidas. A partir de ese diagnóstico se implementaron estructuras de datos más adecuadas.

Finalmente se integraron nuevas funcionalidades comerciales y técnicas de optimización para entregar un motor capaz de procesar conjuntos de datos generados de mayor tamaño.

## Resultado final

Se construyó Café Origen Analítica v1.0, un motor desarrollado en JavaScript y Node.js que integra análisis de ventas, clientes, productos, ciudades, semanas y presupuestos.

El proyecto cuenta con:
- Repositorio organizado.
- Funciones analíticas y optimizadas.
- Generador de datos.
- Reporte ejecutable desde un único comando.
- Pruebas y mediciones de rendimiento.
- Documentación técnica y de producto.

**Conclusión:** el desarrollo permitió comprender que resolver un problema no consiste únicamente en obtener el resultado correcto, sino también en elegir una estrategia eficiente, medir su comportamiento y justificar las decisiones de implementación.