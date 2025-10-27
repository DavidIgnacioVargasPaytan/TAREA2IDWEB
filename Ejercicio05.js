function mostrarResultado(numero) {
  const calcularDoble = (n) => {
    return n * 2;
  };
  
  const doble = calcularDoble(numero);
  
  console.log(`El número ingresado es: ${numero}`);
  console.log(`El doble del número es: ${doble}`);
}

const num = parseFloat(prompt("Ingresa un número para calcular su doble:"));

mostrarResultado(num);