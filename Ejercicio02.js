const evaluarNumero = (numero) => {
  if (numero > 0) {
    return "El número es positivo.";
  } else if (numero < 0) {
    return "El número es negativo.";
  } else {
    return "El número es cero.";
  }
};

const numeroIngresado = parseFloat(prompt("Ingresa un número para evaluar:"));
const resultadoMensaje = evaluarNumero(numeroIngresado);

console.log(`El número ingresado es: ${numeroIngresado}`);
console.log(`Resultado de la evaluación: ${resultadoMensaje}`);