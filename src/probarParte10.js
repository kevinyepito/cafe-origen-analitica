const catalogo = require("./catalogo");
const ventas = require("./datos");

const {
    comboRegaloFuerzaBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica");

// 1. Pruebas de combos
console.log("\n========== COMBOS DE REGALO ==========");

const valores = [87000, 61000, 50000];

for (const valor of valores) {
    console.log(`\nValor de tarjeta: $${valor}`);

    console.log(
        "Fuerza bruta:",
        comboRegaloFuerzaBruta(catalogo, valor)
    );

    console.log(
        "Optimizado:",
        comboRegalo(catalogo, valor)
    );
}

// 2. Producto estrella por ciudad
console.log("\n========== PRODUCTO ESTRELLA ==========");

console.table(productoEstrellaPorCiudad(ventas));

// 3. Primer cliente que compró una sola vez
console.log("\n========== PRIMER CLIENTE ÚNICO ==========");

console.log(primerClienteUnico(ventas));

// 4. Casos borde
console.log("\n========== CASOS BORDE ==========");

console.log(
    "Catálogo vacío:",
    comboRegalo([], 87000)
);

console.log(
    "Ventas vacías, productos estrella:",
    productoEstrellaPorCiudad([])
);

console.log(
    "Ventas vacías, primer cliente único:",
    primerClienteUnico([])
);