const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => b !== 0 ? a / b : "Error: División por cero";
const modulo = (a, b) => a % b;
const potencia = (a, b) => a ** b;

const operar = (num1, num2, operacion) => {
  return operacion(num1, num2);
};

const X = parseFloat(prompt("Ingresa el primer número (X):"));
const Y = parseFloat(prompt("Ingresa el segundo número (Y):"));

let resultadoSuma = operar(X, Y, sumar);
console.log(`Suma (X + Y): ${resultadoSuma}`);

let resultadoResta = operar(X, Y, restar);
console.log(`Resta (X - Y): ${resultadoResta}`);

let resultadoMultiplicacion = operar(X, Y, multiplicar);
console.log(`Multiplicación (X * Y): ${resultadoMultiplicacion}`);

let resultadoDivision = operar(X, Y, dividir);
console.log(`División (X / Y): ${resultadoDivision}`);

let resultadoModulo = operar(X, Y, modulo);
console.log(`Módulo (X % Y): ${resultadoModulo}`);

let resultadoPotencia = operar(X, Y, potencia);
console.log(`Potencia (X ** Y): ${resultadoPotencia}`);