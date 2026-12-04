const ventas = require("./datos");

const {
    totalVendido,
    unidadesVendidas,
    ventasPorCiudad,

    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,

    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require("./analitica");

// Guardamos una copia para comprobar que no se modifica el arreglo
const ventasOriginales = [...ventas];

function verificar(nombre, resultadoCiclo, resultadoMetodo) {
    if (JSON.stringify(resultadoCiclo) === JSON.stringify(resultadoMetodo)) {
        console.log(`${nombre}: OK`);
    } else {
        console.log(`${nombre}: DIFERENTE`);
        console.log("Resultado con ciclo:", resultadoCiclo);
        console.log("Resultado con método:", resultadoMetodo);
    }
}

console.log("===== VERIFICACIÓN CICLO VS MÉTODOS =====\n");

// Comparar total vendido
verificar(
    "Total vendido",
    totalVendido(ventas),
    totalVendidoM(ventas)
);

// Comparar unidades vendidas
verificar(
    "Unidades vendidas",
    unidadesVendidas(ventas),
    unidadesVendidasM(ventas)
);

// Comparar ventas por ciudad
verificar(
    "Ventas por Medellín",
    ventasPorCiudad(ventas, "Medellín"),
    ventasPorCiudadM(ventas, "Medellín")
);

console.log("\n===== TOTAL VENDIDO POR CIUDAD =====");

console.table(totalPorCiudad(ventas));

console.log("\n===== UNIDADES POR PRODUCTO =====");

console.table(
    Object.entries(unidadesPorProducto(ventas)).map(([producto, unidades]) => ({
        producto,
        unidades
    }))
);

console.log("\n===== TOP 3 PRODUCTOS POR VALOR =====");

console.table(topProductosPorValor(ventas, 3));

// Comprobar que el arreglo original conserva su orden
console.log("\n===== INTEGRIDAD DEL ARREGLO =====");

if (JSON.stringify(ventas) === JSON.stringify(ventasOriginales)) {
    console.log("El arreglo original conserva su orden: OK");
} else {
    console.log("El arreglo original fue modificado: DIFERENTE");
}