// ==============================
// Valores Primitivos
// ==============================

let a = 10;
let b = a;

console.log(a);
console.log(b);

b = 20;

console.log(a);
console.log(b);


// Strings

let nome1 = "William";
let nome2 = nome1;

nome2 = "João";

console.log(nome1);
console.log(nome2);


// ==============================
// Valores por Referência
// ==============================

// Objetos

const pessoa1 = {
    nome: "William"
};

const pessoa2 = pessoa1;

pessoa2.nome = "Pedro";

console.log(pessoa1);
console.log(pessoa2);


// Arrays

const lista1 = [1, 2, 3];

const lista2 = lista1;

lista2.push(4);

console.log(lista1);
console.log(lista2);


// Fazendo uma cópia do array

const lista3 = [10, 20, 30];

const lista4 = [...lista3];

lista4.push(40);

console.log(lista3);
console.log(lista4);


// Fazendo uma cópia do objeto

const pessoa3 = {
    nome: "Carlos",
    idade: 30
};

const pessoa4 = {
    ...pessoa3
};

pessoa4.nome = "Lucas";

console.log(pessoa3);
console.log(pessoa4);