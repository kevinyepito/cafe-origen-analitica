const {
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require("./analitica");

const catalogo = require("./catalogo");

// Datos de septiembre (miles de pesos).
const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

// 1. Mejor semana de septiembre.
console.log("\n========== MEJOR SEMANA ==========");

const resultadoBruto = mejorSemanaBruta(ventasDiarias, 7);
const resultadoVentana = mejorSemana(ventasDiarias, 7);

console.log("Fuerza bruta:", resultadoBruto);
console.log("Ventana deslizante:", resultadoVentana);

console.log(
    "¿Coinciden?",
    JSON.stringify(resultadoBruto) === JSON.stringify(resultadoVentana)
);

// 2. Casos borde.
console.log("\n========== CASOS BORDE ==========");

console.log(
    "K mayor que los días:",
    mejorSemana(ventasDiarias, 40)
);

// 3. Presupuestos.
console.log("\n========== PARES DE PRODUCTOS ==========");

for (const presupuesto of [100000, 140000, 40000]) {
    console.log(`\nPresupuesto: $${presupuesto}`);
    console.log(parMasCercano(catalogo, presupuesto));
}