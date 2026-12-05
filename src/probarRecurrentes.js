const ventas = require("./datos");
const { clientesRecurrentes } = require("./analitica");

const resultado = clientesRecurrentes(ventas);

console.log("Clientes recurrentes:");
console.log(resultado);