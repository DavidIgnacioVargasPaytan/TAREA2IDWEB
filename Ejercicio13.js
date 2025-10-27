function soloUnaVez(arr) {
  const conteo = {};

  for (const elemento of arr) {
    conteo[elemento] = (conteo[elemento] || 0) + 1;
  }

  const resultado = arr.filter(elemento => {
    return conteo[elemento] === 1;
  });

  return resultado;
}

const numerosDePrueba = [5, 1, 8, 3, 5, 2, 8, 10, 3, 10, 7];
console.log(`Arreglo de entrada: [${numerosDePrueba.join(', ')}]`);

const elementosUnicos = soloUnaVez(numerosDePrueba);

console.log(`Elementos que aparecen exactamente una vez: [${elementosUnicos.join(', ')}]`);
