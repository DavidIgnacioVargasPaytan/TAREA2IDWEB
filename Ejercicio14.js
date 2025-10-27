function diferenciaSimetrica(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);

  const diferenciaA = a.filter(elemento => !setB.has(elemento));

  const diferenciaB = b.filter(elemento => !setA.has(elemento));

  const resultadoUnido = [...diferenciaA, ...diferenciaB];
  
  return Array.from(new Set(resultadoUnido));
}

const arregloA = [1, 5, 10, 'gato', 8];
const arregloB = [10, 2, 'perro', 5, 9, 3];

console.log(`Arreglo A: [${arregloA.join(', ')}]`);
console.log(`Arreglo B: [${arregloB.join(', ')}]`);

const resultadoSimetrico = diferenciaSimetrica(arregloA, arregloB);

console.log(`Diferencia Simétrica: [${resultadoSimetrico.join(', ')}]`);
