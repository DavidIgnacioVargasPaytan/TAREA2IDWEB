function sumarPositivos(arr) {
  let suma = 0;
  for (const numero of arr) {
    if (numero > 0) {
      suma += numero;
    }
  }
  return suma;
}

const numerosDePrueba = [10, -5, 20, 0, -1, 4];
const totalPositivos = sumarPositivos(numerosDePrueba);

console.log(`La suma de los números positivos es: ${totalPositivos}`);
