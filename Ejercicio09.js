function contarMultiplos(arr, divisor) {
  let contador = 0;
  
  if (divisor === 0 || isNaN(divisor)) {
    console.log("Error: El divisor debe ser un número válido y distinto de cero.");
    return 0;
  }

  for (const elemento of arr) {
    if (elemento % divisor === 0) {
      contador++;
    }
  }
  return contador;
}

const numerosDePrueba = [10, 7, 25, 4, 30, 15, 8, 50, 20];
console.log(`Arreglo de entrada: [${numerosDePrueba.join(', ')}]`);

const entradaDivisor = prompt("Ingresa el número divisor para buscar sus múltiplos:");
const divisor = parseFloat(entradaDivisor);
const cantidad = contarMultiplos(numerosDePrueba, divisor);

if (cantidad > 0 || divisor !== 0) {
    console.log(`La cantidad de elementos múltiplos de ${divisor} es: ${cantidad}`);
}