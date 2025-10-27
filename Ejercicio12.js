function operacionesConjuntos(arrA, arrB) {
  const setA = new Set(arrA);
  const setB = new Set(arrB);

  const unionSet = new Set([...setA, ...setB]);
  const union = Array.from(unionSet); 

  const interseccion = arrA.filter(elemento => setB.has(elemento));

  const diferenciaA = arrA.filter(elemento => !setB.has(elemento));
  
  return {
    union: union,
    interseccion: Array.from(new Set(interseccion)), 
    diferencia: Array.from(new Set(diferenciaA)) 
  };
}

const arregloA = [1, 'manzana', 5, true, 8, 1, 'pera'];
const arregloB = [5, 'pera', 9, false, 8, 'manzana', 10];

console.log(`Arreglo A: [${arregloA.join(', ')}]`);
console.log(`Arreglo B: [${arregloB.join(', ')}]`);

const resultados = operacionesConjuntos(arregloA, arregloB);

console.log("RESULTADOS DE LAS OPERACIONES DE CONJUNTO:");
console.log(`Unión (A U B): [${resultados.union.join(', ')}]`);
console.log(`Intersección (A ∩ B): [${resultados.interseccion.join(', ')}]`);
console.log(`Diferencia (A - B): [${resultados.diferencia.join(', ')}]`);