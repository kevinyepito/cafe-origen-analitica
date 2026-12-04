const ventas = require("./datos");

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica");

// Formatear valores monetarios en pesos colombianos
function formatoPesos(valor) {
    return `$ ${valor.toLocaleString("es-CO")}`;
}

// Separador visual
function separador() {
    console.log("==================================================");
}

// Mostrar encabezado
console.log("\n");
separador();
console.log("           CAFÉ ORIGEN - ANALÍTICA v0.1");
separador();

// ========================================
// 1. RESUMEN GENERAL
// ========================================

console.log("\n1. RESUMEN GENERAL\n");

const total = totalVendido(ventas);
const unidades = unidadesVendidas(ventas);
const mayor = ventaMayor(ventas);
const ticket = ticketPromedio(ventas);

console.log(`Cantidad de registros : ${ventas.length}`);
console.log(`Unidades vendidas     : ${unidades}`);
console.log(`Total vendido         : ${formatoPesos(total)}`);
console.log(`Ticket promedio       : ${formatoPesos(ticket)}`);

console.log("\nVenta más grande:");

if (mayor !== null) {
    console.log(`  Cliente  : ${mayor.cliente}`);
    console.log(`  Producto : ${mayor.producto}`);
    console.log(`  Cantidad : ${mayor.cantidad}`);
    console.log(`  Valor    : ${formatoPesos(
        mayor.cantidad * mayor.precio
    )}`);
} else {
    console.log("  No existen ventas registradas.");
}

// ========================================
// 2. VENTAS POR CIUDAD
// ========================================

console.log("\n");
separador();
console.log("             2. VENTAS POR CIUDAD");
separador();

const ciudades = totalPorCiudad(ventas);

const tablaCiudades = Object.entries(ciudades).map(
    ([ciudad, total]) => ({
        Ciudad: ciudad,
        "Total vendido": formatoPesos(total)
    })
);

console.table(tablaCiudades);

// ========================================
// 3. UNIDADES POR PRODUCTO
// ========================================

console.log("\n");
separador();
console.log("           3. UNIDADES POR PRODUCTO");
separador();

const productos = unidadesPorProducto(ventas);

const tablaProductos = Object.entries(productos).map(
    ([producto, unidades]) => ({
        Producto: producto,
        Unidades: unidades
    })
);

console.table(tablaProductos);

// ========================================
// 4. TOP 3 PRODUCTOS POR VALOR
// ========================================

console.log("\n");
separador();
console.log("       4. TOP 3 PRODUCTOS POR VALOR");
separador();

const topProductos = topProductosPorValor(ventas, 3);

const tablaTop = topProductos.map((producto, indice) => ({
    Posición: indice + 1,
    Producto: producto.producto,
    "Valor generado": formatoPesos(producto.valor)
}));

console.table(tablaTop);

// ========================================
// 5. RESUMEN DE VENTAS POR DÍA
// ========================================

function mostrarResumenDia(fecha) {
    console.log("\n");
    separador();
    console.log(`          RESUMEN DEL DÍA: ${fecha}`);
    separador();

    const ventasDia = ventasDelDia(ventas, fecha);

    if (ventasDia.length === 0) {
        console.log("No se encontraron ventas para esta fecha.");
        console.log("Cantidad de ventas : 0");
        console.log("Unidades vendidas  : 0");
        console.log("Total vendido      : $ 0");
        console.log("Ticket promedio    : $ 0");
        return;
    }

    console.log(`Cantidad de ventas : ${ventasDia.length}`);
    console.log(`Unidades vendidas  : ${unidadesVendidas(ventasDia)}`);
    console.log(`Total vendido      : ${formatoPesos(
        totalVendido(ventasDia)
    )}`);
    console.log(`Ticket promedio    : ${formatoPesos(
        ticketPromedio(ventasDia)
    )}`);
}

// Día con ventas
mostrarResumenDia("2026-09-01");

// Día sin ventas
mostrarResumenDia("2026-09-07");

// ========================================
// FIN DEL REPORTE
// ========================================

console.log("\n");
separador();
console.log("          FIN DEL REPORTE - CAFÉ ORIGEN");
separador();