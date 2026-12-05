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
