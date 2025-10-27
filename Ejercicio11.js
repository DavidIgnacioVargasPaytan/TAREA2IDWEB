function contarValoresUnicos(arr) {
  const valoresUnicos = new Set(arr); 
  return valoresUnicos.size;
}

const arregloConDuplicados = [1, 5, 'a', 10, 5, 1, 'b', 10, 'a', 10];
console.log(`Arreglo de entrada: [${arregloConDuplicados.join(', ')}]`);

const cantidadUnicos = contarValoresUnicos(arregloConDuplicados);

console.log(`La cantidad de valores únicos en el arreglo es: ${cantidadUnicos}`);
