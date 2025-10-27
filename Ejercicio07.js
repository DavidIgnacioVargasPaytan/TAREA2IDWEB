function encontrarExtremos(arr) {
  const menor = Math.min(...arr);
  const mayor = Math.max(...arr);
  
  return [menor, mayor]; 
}

const numerosDePrueba = [55, 12, 99, 5, 87, 42];
const [elMenor, elMayor] = encontrarExtremos(numerosDePrueba);

console.log(`El número menor es: ${elMenor}`);
console.log(`El número mayor es: ${elMayor}`);
console.log(`Arreglo de salida (menor, mayor): [${elMenor}, ${elMayor}]`);