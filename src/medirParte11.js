const {
    mejorSemanaBruta,
    mejorSemana
} = require("./analitica");

const { performance } = require("perf_hooks");

// Generar 100.000 días con ventas aleatorias.
const ventasGeneradas = Array.from(
    { length: 100000 },
    () => Math.floor(Math.random() * 1000) + 1
);

const k = 7;

console.log("\n========== COMPARACIÓN DE RENDIMIENTO ==========");

console.time("Fuerza bruta");
const resultadoBruto = mejorSemanaBruta(ventasGeneradas, k);
console.timeEnd("Fuerza bruta");

console.time("Ventana deslizante");
const resultadoOptimizado = mejorSemana(ventasGeneradas, k);
console.timeEnd("Ventana deslizante");

// Comprobar que los resultados coinciden.
const coinciden =
    JSON.stringify(resultadoBruto) ===
    JSON.stringify(resultadoOptimizado);

console.log("\n¿Los resultados coinciden?", coinciden);

console.log("Resultado:", resultadoOptimizado);