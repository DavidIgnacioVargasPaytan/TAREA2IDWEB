const mostrarResultado = (total) => {
  console.log(`El total de la compra es: $${total.toFixed(2)}`);
};

const calcularTotal = (precio1, precio2, callback) => {
  const total = precio1 + precio2;
  callback(total); 
};

const p1 = parseFloat(prompt("Ingresa el primer precio:"));
const p2 = parseFloat(prompt("Ingresa el segundo precio:"));

console.log(`Precios ingresados: $${p1.toFixed(2)} y $${p2.toFixed(2)}`);

calcularTotal(p1, p2, mostrarResultado);