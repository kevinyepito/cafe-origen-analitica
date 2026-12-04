const ventas = require("./datos");

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
} = require("./analitica");

const pruebas = [
    ["Total vendido", totalVendido],
    ["Unidades vendidas", unidadesVendidas],
    ["Venta mayor", ventaMayor],
    ["Ticket promedio", ticketPromedio]
];

const ventaUnica = [ventas[0]];

console.log("========== ARREGLO COMPLETO ==========");

for (const [nombre, funcion] of pruebas) {
    console.log(nombre, funcion(ventas));
}

console.log("Ventas Medellín:", ventasPorCiudad(ventas, "Medellín"));

console.log("\n========== UN SOLO REGISTRO ==========");

for (const [nombre, funcion] of pruebas) {
    console.log(nombre, funcion(ventaUnica));
}

console.log("Ventas Medellín:", ventasPorCiudad(ventaUnica, "Medellín"));

console.log("\n========== ARREGLO VACÍO ==========");

for (const [nombre, funcion] of pruebas) {
    console.log(nombre, funcion([]));
}

console.log("Ventas Medellín:", ventasPorCiudad([], "Medellín"));