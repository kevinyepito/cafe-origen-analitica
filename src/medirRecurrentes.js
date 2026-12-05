const generarVentas = require("./generador");
const { clientesRecurrentes } = require("./analitica");

const { performance } = require("perf_hooks");

const tamaños = [1000, 2000, 4000, 8000, 16000];

const resultados = [];

for (const n of tamaños) {
    console.log(`\nMidiendo ${n} ventas...`);

    const ventas = generarVentas(n);

    const etiqueta = `Tiempo para ${n} ventas`;

    console.time(etiqueta);

    const inicio = performance.now();

    const recurrentes = clientesRecurrentes(ventas);

    const fin = performance.now();

    console.timeEnd(etiqueta);

    const tiempo = fin - inicio;

    resultados.push({
        Ventas: n,
        "Clientes recurrentes": recurrentes.length,
        "Tiempo (ms)": Number(tiempo.toFixed(3))
    });
}

console.log("\nTABLA DE TIEMPOS");
console.table(resultados);

// Estimación para tamaños mayores usando el último resultado.
const ultimaMedicion = resultados[resultados.length - 1];

const tiempoBase = ultimaMedicion["Tiempo (ms)"];
const tamañoBase = ultimaMedicion.Ventas;

function estimarTiempo(nuevoTamaño) {
    return tiempoBase * Math.pow(nuevoTamaño / tamañoBase, 2);
}

const estimacion100000 = estimarTiempo(100000);
const estimacion1000000 = estimarTiempo(1000000);

console.log("\nESTIMACIONES");
console.log(`100.000 ventas: ${(estimacion100000 / 1000).toFixed(2)} segundos`);
console.log(`1.000.000 ventas: ${(estimacion1000000 / 1000).toFixed(2)} segundos`);

// Ejecutar 100.000 solamente si la estimación es menor a 2 minutos.
if (estimacion100000 < 120000) {
    console.log("\nLa estimación permite probar con 100.000 ventas.");

    const ventas100000 = generarVentas(100000);

    console.time("Ejecución real con 100.000 ventas");

    clientesRecurrentes(ventas100000);

    console.timeEnd("Ejecución real con 100.000 ventas");
} else {
    console.log(
        "\nNo se ejecutarán las 100.000 ventas porque la estimación supera los 2 minutos."
    );
}