const generarVentas = require("./generador");

const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

const cantidades = [1000, 10000, 100000];

for (const n of cantidades) {
    console.log(`\n========== ${n} VENTAS ==========`);

    const ventas = generarVentas(n);

    // Versión original: solo hasta 10.000 ventas.
    if (n <= 10000) {
        console.time(`Original - ${n}`);
        clientesRecurrentes(ventas);
        console.timeEnd(`Original - ${n}`);
    } else {
        console.log("Original: omitida por su alto costo computacional.");
    }

    // Versión Set
    console.time(`Set - ${n}`);
    clientesRecurrentesSet(ventas);
    console.timeEnd(`Set - ${n}`);

    // Versión Map
    console.time(`Map - ${n}`);
    clientesRecurrentesMap(ventas);
    console.timeEnd(`Map - ${n}`);
}