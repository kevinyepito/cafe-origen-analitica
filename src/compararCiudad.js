const generarVentas = require("./generador");

const {
    totalCiudadCadena,
    totalCiudadUnaPasada
} = require("./analitica");

// Generar 10.000 ventas
const ventas = generarVentas(10000);

// Ciudad que vamos a consultar
const ciudad = "Medellín";

// Ejecutar ambas funciones
const resultadoCadena = totalCiudadCadena(ventas, ciudad);

const resultadoUnaPasada = totalCiudadUnaPasada(
    ventas,
    ciudad
);

// Mostrar resultados
console.log("COMPARACIÓN DE VERSIONES\n");

console.log("Cantidad de ventas:", ventas.length);
console.log("Ciudad consultada:", ciudad);

console.log("\nVersión con métodos:", resultadoCadena);
console.log("Versión una pasada:", resultadoUnaPasada);

console.log("\n¿Los resultados son iguales?");

if (resultadoCadena === resultadoUnaPasada) {
    console.log("CORRECTO: ambas funciones devuelven el mismo resultado.");
} else {
    console.log("ERROR: los resultados son diferentes.");
}