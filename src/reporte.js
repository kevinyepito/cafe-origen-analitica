const ventasOriginales = require("./datos");
const generarVentas = require("./generador");
const catalogo = require("./catalogo");

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    valorVenta,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    comboRegalo,
    primerClienteUnico,
    mejorSemana
} = require("./analitica");

const cantidad = Number(process.argv[2]);

// Si recibimos una cantidad válida, generamos ventas.
// Si no recibimos parámetro, usamos los datos originales.
let ventas;

if (process.argv[2] === undefined) {
    ventas = ventasOriginales;
} else if (Number.isInteger(cantidad) && cantidad >= 0) {
    ventas = generarVentas(cantidad);
} else {
    console.error("Uso: node src/reporte.js [cantidad_de_ventas]");
    process.exit(1);
}

// Formato de moneda colombiana.
function moneda(valor) {
    return valor.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

// Encabezado.
console.log("\n==========================================");
console.log("       CAFÉ ORIGEN - REPORTE ANALÍTICO");
console.log("==========================================");
console.log(`Cantidad de ventas: ${ventas.length}`);

// 1. Resumen general.
console.log("\n1. RESUMEN GENERAL");

console.log("Ingresos totales:", moneda(totalVendido(ventas)));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Ticket promedio:", moneda(ticketPromedio(ventas)));

const mayorVenta = ventaMayor(ventas);

console.log(
    "Venta de mayor valor:",
    mayorVenta ? moneda(valorVenta(mayorVenta)) : "Sin ventas"
);

// 2. Ventas por ciudad.
console.log("\n2. VENTAS POR CIUDAD");

const ciudades = totalPorCiudad(ventas);

for (const [ciudad, total] of Object.entries(ciudades)) {
    console.log(`${ciudad}: ${moneda(total)}`);
}

// 3. Unidades por producto.
console.log("\n3. UNIDADES VENDIDAS POR PRODUCTO");

const productos = unidadesPorProducto(ventas);

for (const [producto, unidades] of Object.entries(productos)) {
    console.log(`${producto}: ${unidades} unidades`);
}

// 4. Top 3 de productos por ingresos.
console.log("\n4. TOP 3 PRODUCTOS POR INGRESOS");

const topProductos = topProductosPorValor(ventas, 3);

topProductos.forEach((item, indice) => {
    console.log(
        `${indice + 1}. ${item.producto}: ${moneda(item.valor)}`
    );
});

// 5. Resumen de un día.
console.log("\n5. RESUMEN DEL DÍA");

const fechaReporte = "2026-09-01";
const ventasDia = ventasDelDia(ventas, fechaReporte);

const totalDia = ventasDia.reduce(
    (total, venta) => total + valorVenta(venta),
    0
);

console.log("Fecha:", fechaReporte);
console.log("Cantidad de ventas:", ventasDia.length);
console.log("Ingresos:", moneda(totalDia));

// 6. Clientes recurrentes.
console.log("\n6. CLIENTES RECURRENTES");

const recurrentes = clientesRecurrentesSet(ventas);

console.log("Cantidad de clientes recurrentes:", recurrentes.length);
console.log(
    recurrentes.length > 0 ? recurrentes.join(", ") : "No hay clientes recurrentes."
);

// 7. Producto estrella por ciudad.
console.log("\n7. PRODUCTO ESTRELLA POR CIUDAD");

const estrellas = productoEstrellaPorCiudad(ventas);

if (estrellas.length === 0) {
    console.log("No hay ventas para analizar.");
} else {
    for (const estrella of estrellas) {
        console.log(
            `${estrella.ciudad}: ${estrella.producto} (${estrella.frecuencia} apariciones)`
        );
    }
}

// 8. Combo de regalo sugerido.
console.log("\n8. COMBO DE REGALO SUGERIDO");

const combo = comboRegalo(catalogo, 87000);

if (combo) {
    console.log("Tarjeta regalo:", moneda(87000));
    console.log(`${combo[0].producto}: ${moneda(combo[0].precio)}`);
    console.log(`${combo[1].producto}: ${moneda(combo[1].precio)}`);
    console.log(
        "Total:",
        moneda(combo[0].precio + combo[1].precio)
    );
} else {
    console.log("No se encontró una combinación.");
}

// 9. Primer cliente para cupón.
console.log("\n9. PRIMER CLIENTE PARA CUPÓN");

const clienteUnico = primerClienteUnico(ventas);

console.log(
    clienteUnico
        ? `Cliente seleccionado: ${clienteUnico}`
        : "No se encontró un cliente con una sola compra."
);

// 10. Mejor semana.
console.log("\n10. MEJOR SEMANA DE VENTAS");

// Construimos los 30 días de septiembre.
// Los días sin ventas tendrán un total de cero.
const ventasDiarias = Array(30).fill(0);

for (const venta of ventas) {
    const dia = Number(venta.fecha.slice(8, 10));

    if (dia >= 1 && dia <= 30) {
        ventasDiarias[dia - 1] += valorVenta(venta);
    }
}

const semana = mejorSemana(ventasDiarias, 7);

if (semana) {
    const diaFinal = semana.diaInicio + 6;

    console.log(`Inicio: 2026-09-${String(semana.diaInicio).padStart(2, "0")}`);
    console.log(`Fin: 2026-09-${String(diaFinal).padStart(2, "0")}`);
    console.log("Ingresos de la semana:", moneda(semana.total));
} else {
    console.log("No hay suficientes días para calcular una semana.");
}

console.log("\n==========================================");
console.log("             FIN DEL REPORTE");
console.log("==========================================");