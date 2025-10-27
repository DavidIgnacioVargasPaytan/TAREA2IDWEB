function paresAlCuadrado(arr) {
  const nuevoArreglo = [];
  
  for (const numero of arr) {
    if (numero % 2 === 0) {
      const cuadrado = numero ** 2;
      nuevoArreglo.push(cuadrado);
    }
  }
  return nuevoArreglo;
}

const numerosDePrueba = [3, 4, 1, 6, 9, 8, 2];
console.log(`Arreglo de entrada: [${numerosDePrueba.join(', ')}]`);

const resultados = paresAlCuadrado(numerosDePrueba);

console.log("Números pares elevados al cuadrado:");
console.log(`[${resultados.join(', ')}]`);