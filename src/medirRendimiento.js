const generarVentas = require("./generador");

const {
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
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada
} = require("./analitica");

const { performance } = require("perf_hooks");

const ventas = generarVentas(10000);

const funciones = [
    ["totalVendido", () => totalVendido(ventas)],
    ["unidadesVendidas", () => unidadesVendidas(ventas)],
    ["ventaMayor", () => ventaMayor(ventas)],
    ["ticketPromedio", () => ticketPromedio(ventas)],
    ["ventasPorCiudad", () => ventasPorCiudad(ventas, "Medellín")],
    ["totalVendidoM", () => totalVendidoM(ventas)],
    ["unidadesVendidasM", () => unidadesVendidasM(ventas)],
    ["ventasPorCiudadM", () => ventasPorCiudadM(ventas, "Medellín")],
    ["totalPorCiudad", () => totalPorCiudad(ventas)],
    ["unidadesPorProducto", () => unidadesPorProducto(ventas)],
    ["topProductosPorValor", () => topProductosPorValor(ventas, 3)],
    ["ventasDelDia", () => ventasDelDia(ventas, "2026-09-01")],
    ["totalCiudadCadena", () => totalCiudadCadena(ventas, "Medellín")],
    ["totalCiudadUnaPasada", () => totalCiudadUnaPasada(ventas, "Medellín")]
];

const resultados = [];

for (const [nombre, ejecutar] of funciones) {
    const inicio = performance.now();

    ejecutar();

    const fin = performance.now();

    resultados.push({
        Función: nombre,
        "Tiempo (ms)": Number((fin - inicio).toFixed(4))
    });
}

console.log("\nMEDICIÓN DEL MOTOR CON 10.000 VENTAS");
console.table(resultados);

// Clientes recurrentes se mide aparte porque puede ser mucho más costosa.
console.time("clientesRecurrentes con 10.000 ventas");
clientesRecurrentes(ventas);
console.timeEnd("clientesRecurrentes con 10.000 ventas");