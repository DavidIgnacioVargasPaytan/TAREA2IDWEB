function esSubconjunto(a, b) {
  const setB = new Set(b);
  for (const elemento of a) {
    if (!setB.has(elemento)) {
      return false;
    }
  }
  return true;
}

const conjuntoA = [10, 'coche', 25];
const conjuntoB = [10, 5, 'coche', 30, 25, 'manzana'];
const conjuntoC = [10, 50];

console.log(`Conjunto A: [${conjuntoA.join(', ')}]`);
console.log(`Conjunto B: [${conjuntoB.join(', ')}]`);
console.log(`Conjunto C: [${conjuntoC.join(', ')}]`);

const resultado1 = esSubconjunto(conjuntoA, conjuntoB); 
console.log(`¿Es A subconjunto de B? (A ⊆ B): ${resultado1}`); 

const resultado2 = esSubconjunto(conjuntoC, conjuntoB);
console.log(`¿Es C subconjunto de B? (C ⊆ B): ${resultado2}`);