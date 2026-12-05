// Calcula el valor de una venta individual
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// ===============================
// PARTE 2: FUNCIONES CON CICLOS
// ===============================

// Total vendido con ciclo
function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    total += valorVenta(venta);
  }

  return total;
}

// Unidades vendidas con ciclo
function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    unidades += venta.cantidad;
  }

  return unidades;
}

// Venta mayor con ciclo
function ventaMayor(ventas) {
  let mayor = null;

  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

// Ticket promedio con ciclo
function ticketPromedio(ventas) {
  let total = 0;
  let contador = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      contador++;
    }
  }

  if (contador === 0) {
    return 0;
  }

  return total / contador;
}

// Ventas por ciudad con ciclo
function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  const ciudadBuscada = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    const ciudadVenta = venta.ciudad.trim().toLowerCase();

    if (ciudadVenta === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

// ===============================
// PARTE 3: VERSIONES CON MÉTODOS
// ===============================

// Total vendido con map y reduce
function totalVendidoM(ventas) {
  return ventas
    .map(venta => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

// Unidades vendidas con reduce
function unidadesVendidasM(ventas) {
  return ventas.reduce((total, venta) => {
    return total + venta.cantidad;
  }, 0);
}

// Ventas por ciudad con filter, map y reduce
function ventasPorCiudadM(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .filter(venta => venta.ciudad.trim().toLowerCase() === ciudadBuscada)
    .map(venta => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

// ===============================
// AGRUPACIONES Y RANKINGS
// ===============================

// Total vendido por cada ciudad
function totalPorCiudad(ventas) {
  return ventas.reduce((totales, venta) => {
    const ciudad = venta.ciudad.trim();

    const ciudadNormalizada = ciudad.charAt(0).toUpperCase() +
      ciudad.slice(1).toLowerCase();

    totales[ciudadNormalizada] =
      (totales[ciudadNormalizada] || 0) + valorVenta(venta);

    return totales;
  }, {});
}

// Unidades vendidas por producto
function unidadesPorProducto(ventas) {
  return ventas.reduce((productos, venta) => {
    const producto = venta.producto;

    productos[producto] =
      (productos[producto] || 0) + venta.cantidad;

    return productos;
  }, {});
}

// Productos que más dinero generaron
function topProductosPorValor(ventas, k) {
  const totales = ventas.reduce((productos, venta) => {
    const producto = venta.producto;

    productos[producto] =
      (productos[producto] || 0) + valorVenta(venta);

    return productos;
  }, {});

  return Object.entries(totales)
    .map(([producto, valor]) => ({ producto, valor }))
    .sort((a, b) => b.valor - a.valor)
    .slice(0, k);
}

// Obtener las ventas correspondientes a una fecha
function ventasDelDia(ventas, fecha) {
  return ventas.filter(venta => venta.fecha === fecha);
}

// Cuenta una operación por cada venta visitada.
function totalVendidoContado(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    contador.operaciones++;
    total += valorVenta(venta);
  }

  return total;
}


// Cuenta la visita de cada venta y cada comparación de valores.
function ventaMayorContada(ventas, contador) {
  contador.operaciones++; // Comprobar si el arreglo está vacío.

  if (ventas.length === 0) {
    return null;
  }

  let mayor = ventas[0];

  for (let i = 1; i < ventas.length; i++) {
    contador.operaciones++; // Visitar una venta.
    contador.operaciones++; // Comparar los valores.

    if (valorVenta(ventas[i]) > valorVenta(mayor)) {
      mayor = ventas[i];
    }
  }

  return mayor;
}


// Cuenta una visita y una comprobación de ciudad por cada venta.
function totalPorCiudadContado(ventas, contador) {
  const totales = {};

  for (const venta of ventas) {
    contador.operaciones++; // Visitar una venta.

    const ciudad = venta.ciudad.trim();
    const ciudadNormalizada =
      ciudad.charAt(0).toUpperCase() +
      ciudad.slice(1).toLowerCase();

    contador.operaciones++; // Comprobar si la ciudad ya existe.

    if (Object.prototype.hasOwnProperty.call(
      totales,
      ciudadNormalizada
    )) {
      totales[ciudadNormalizada] += valorVenta(venta);
    } else {
      totales[ciudadNormalizada] = valorVenta(venta);
    }
  }

  return totales;
}


// Solo consulta la primera posición del arreglo.
function primeraVentaContada(ventas, contador) {
  contador.operaciones++;

  if (ventas.length === 0) {
    return null;
  }

  return ventas[0];
}

function clientesRecurrentes(ventas) {
  const recurrentes = [];

  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }

  return recurrentes;
}
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    const cliente = venta.cliente;

    if (vistos.has(cliente)) {
      recurrentes.add(cliente);
    } else {
      vistos.add(cliente);
    }
  }

  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const compras = new Map();

  for (const venta of ventas) {
    const cliente = venta.cliente;

    if (compras.has(cliente)) {
      compras.set(cliente, compras.get(cliente) + 1);
    } else {
      compras.set(cliente, 1);
    }
  }

  return compras;
}

function clientesRecurrentesMap(ventas) {
  const compras = comprasPorCliente(ventas);
  const recurrentes = [];

  for (const [cliente, cantidad] of compras) {
    if (cantidad > 1) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .map(venta => ({
      ...venta,
      ciudad: venta.ciudad.trim().toLowerCase()
    }))
    .filter(venta => venta.ciudad === ciudadBuscada)
    .map(venta => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  let total = 0;

  const ciudadBuscada = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    const ciudadActual = venta.ciudad.trim().toLowerCase();

    if (ciudadActual === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      const suma = catalogo[i].precio + catalogo[j].precio;

      if (suma === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }

  return null;
}

function comboRegalo(catalogo, valor) {
  const preciosVistos = new Map();

  for (const item of catalogo) {
    const complemento = valor - item.precio;

    if (preciosVistos.has(complemento)) {
      return [preciosVistos.get(complemento), item];
    }

    preciosVistos.set(item.precio, item);
  }

  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const frecuencias = new Map();

  // Primer recorrido: contar productos por ciudad.
  for (const venta of ventas) {
    const ciudad = venta.ciudad.trim().toLowerCase();
    const producto = venta.producto;

    if (!frecuencias.has(ciudad)) {
      frecuencias.set(ciudad, new Map());
    }

    const productosCiudad = frecuencias.get(ciudad);

    productosCiudad.set(
      producto,
      (productosCiudad.get(producto) || 0) + 1
    );
  }

  // Segundo recorrido: encontrar el producto más frecuente.
  const resultado = [];

  for (const [ciudad, productos] of frecuencias) {
    let productoEstrella = null;
    let mayorFrecuencia = 0;

    for (const [producto, cantidad] of productos) {
      if (cantidad > mayorFrecuencia) {
        mayorFrecuencia = cantidad;
        productoEstrella = producto;
      }
    }

    resultado.push({
      ciudad,
      producto: productoEstrella,
      frecuencia: mayorFrecuencia
    });
  }

  return resultado;
}

function primerClienteUnico(ventas) {
  const frecuencias = new Map();

  // Primer recorrido: contar compras por cliente.
  for (const venta of ventas) {
    const cliente = venta.cliente;

    frecuencias.set(
      cliente,
      (frecuencias.get(cliente) || 0) + 1
    );
  }

  // Segundo recorrido: encontrar el primer cliente único.
  for (const venta of ventas) {
    if (frecuencias.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  let mejorTotal = -Infinity;
  let mejorInicio = 0;

  for (let i = 0; i <= dias.length - k; i++) {
    let total = 0;

    for (let j = i; j < i + k; j++) {
      total += dias[j];
    }

    if (total > mejorTotal) {
      mejorTotal = total;
      mejorInicio = i;
    }
  }

  return {
    total: mejorTotal,
    diaInicio: mejorInicio + 1
  };
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  // Calcular la primera ventana.
  let totalActual = 0;

  for (let i = 0; i < k; i++) {
    totalActual += dias[i];
  }

  let mejorTotal = totalActual;
  let mejorInicio = 0;

  // Deslizar la ventana.
  for (let i = k; i < dias.length; i++) {
    totalActual += dias[i];
    totalActual -= dias[i - k];

    if (totalActual > mejorTotal) {
      mejorTotal = totalActual;
      mejorInicio = i - k + 1;
    }
  }

  return {
    total: mejorTotal,
    diaInicio: mejorInicio + 1
  };
}

function parMasCercano(precios, presupuesto) {
  // Ordenamos una copia para no modificar el catálogo original.
  const ordenados = [...precios].sort(
    (a, b) => a.precio - b.precio
  );

  let izquierda = 0;
  let derecha = ordenados.length - 1;

  let mejorPar = null;
  let mejorTotal = -Infinity;

  while (izquierda < derecha) {
    const productoIzquierdo = ordenados[izquierda];
    const productoDerecho = ordenados[derecha];

    const suma = productoIzquierdo.precio + productoDerecho.precio;

    if (suma <= presupuesto) {
      if (suma > mejorTotal) {
        mejorTotal = suma;

        mejorPar = {
          productos: [productoIzquierdo, productoDerecho],
          total: suma
        };
      }

      // Intentamos conseguir una suma mayor.
      izquierda++;
    } else {
      // La suma supera el presupuesto.
      derecha--;
    }
  }

  return mejorPar;
}
// ===============================
// EXPORTAR FUNCIONES
// ===============================

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,

  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,

  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,

  ventasDelDia,

  totalVendidoContado,
  ventaMayorContada,
  totalPorCiudadContado,
  primeraVentaContada,

  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,

  totalCiudadCadena,
  totalCiudadUnaPasada,

  comboRegaloFuerzaBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,

  mejorSemanaBruta,
  mejorSemana,
  parMasCercano
};