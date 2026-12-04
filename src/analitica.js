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

  ventasDelDia
};