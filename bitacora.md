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
