function promedioDeclarada(a, b, c) {
  return (a + b + c) / 3;
}

const promedioExpresada = function(a, b, c) {
  return (a + b + c) / 3;
};

const promedioFlechaBloque = (a, b, c) => {
  return (a + b + c) / 3;
};

const promedioFlechaSimple = (a, b, c) => (a + b + c) / 3;

// --- CÓDIGO DE EJECUCIÓN ---

const num1 = parseFloat(prompt("Ingresa el primer número:"));
const num2 = parseFloat(prompt("Ingresa el segundo número:"));
const num3 = parseFloat(prompt("Ingresa el tercer número:"));

let resultado1 = promedioDeclarada(num1, num2, num3);
console.log(`Promedio (Declarada): ${resultado1.toFixed(2)}`);

let resultado2 = promedioExpresada(num1, num2, num3);
console.log(`Promedio (Expresada): ${resultado2.toFixed(2)}`);

let resultado3 = promedioFlechaBloque(num1, num2, num3);
console.log(`Promedio (Flecha c/Bloque): ${resultado3.toFixed(2)}`);

let resultado4 = promedioFlechaSimple(num1, num2, num3);
console.log(`Promedio (Flecha Simple): ${resultado4.toFixed(2)}`);

