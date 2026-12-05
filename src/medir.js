const generarVentas = require("./generador");

const {
    totalVendidoContado,
    ventaMayorContada,
    totalPorCiudadContado,
    primeraVentaContada
} = require("./analitica");

const tamaños = [100, 1000, 10000, 100000];

const resultados = [];

for (const n of tamaños) {
    const ventas = generarVentas(n);

    // Cada función recibe su propio contador.
    const contadorTotal = { operaciones: 0 };
    const contadorMayor = { operaciones: 0 };
    const contadorCiudad = { operaciones: 0 };
    const contadorPrimera = { operaciones: 0 };

    totalVendidoContado(ventas, contadorTotal);
    ventaMayorContada(ventas, contadorMayor);
    totalPorCiudadContado(ventas, contadorCiudad);
    primeraVentaContada(ventas, contadorPrimera);

    resultados.push({
        Ventas: n,
        totalVendido: contadorTotal.operaciones,
        ventaMayor: contadorMayor.operaciones,
        totalPorCiudad: contadorCiudad.operaciones,
        primeraVenta: contadorPrimera.operaciones
    });
}

console.log("\nMEDICIÓN DE OPERACIONES - CAFÉ ORIGEN\n");
console.table(resultados);