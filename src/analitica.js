// Calcula el valor total de una venta individual
function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// Calcula el total vendido
function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    total += valorVenta(venta);
  }

  return total;
}

// Calcula la cantidad total de unidades vendidas
function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    unidades += venta.cantidad;
  }

  return unidades;
}

// Encuentra la venta de mayor valor
function ventaMayor(ventas) {
  let mayor = null;

  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

// Calcula el ticket promedio de las ventas válidas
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

// Calcula el total vendido en una ciudad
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

// Exportar las funciones
module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad
};