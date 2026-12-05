const ventas = require("./datos");
const generarVentas = require("./generador");

const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

function compararResultados(ventas, nombre) {
    const original = clientesRecurrentes(ventas);
    const set = clientesRecurrentesSet(ventas);
    const map = clientesRecurrentesMap(ventas);

    // Ordenamos los resultados para evitar diferencias por orden.
    const originalOrdenado = [...original].sort();
    const setOrdenado = [...set].sort();
    const mapOrdenado = [...map].sort();

    const resultadoSet =
        JSON.stringify(originalOrdenado) === JSON.stringify(setOrdenado);

    const resultadoMap =
        JSON.stringify(originalOrdenado) === JSON.stringify(mapOrdenado);

    console.log(`\nPRUEBA: ${nombre}`);
    console.log("Original:", originalOrdenado);
    console.log("Set:", setOrdenado);
    console.log("Map:", mapOrdenado);

    console.log("Set:", resultadoSet ? "OK" : "DIFERENTE");
    console.log("Map:", resultadoMap ? "OK" : "DIFERENTE");
}

// Datos originales del Día 1
compararResultados(ventas, "Datos originales");

// 5.000 ventas generadas
const ventasGeneradas = generarVentas(5000);

compararResultados(ventasGeneradas, "5.000 ventas generadas");