function invertirArreglo(arr) {
  // slice() crea una copia reverse() invierte la copia.
  return arr.slice().reverse();
}

const arregloOriginal = [1, 2, 3, 4, 5];
const arregloInverso = invertirArreglo(arregloOriginal);

console.log(`Arreglo invertido: [${arregloInverso.join(', ')}]`);
console.log(`Arreglo original después de la operación: [${arregloOriginal.join(', ')}]`); 
