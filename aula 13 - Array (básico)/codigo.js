const frutas = ["Maçã", "Banana", "Laranja"];

console.log(frutas);
console.log(frutas[0]);
console.log(frutas[1]);
console.log(frutas[2]);

//Adicionar elementos
const frutas = ["Maçã", "Banana"];

frutas.push("Uva");

console.log(frutas);

//Remover o último
frutas.pop();

console.log(frutas);

//Adicionar no início
frutas.unshift("Morango");

//Remover o primeiro
frutas.shift();

//Descobrir quantidade
console.log(frutas.length);

//Percorrendo um array
const frutas = ["Maçã", "Banana", "Laranja"];

for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}