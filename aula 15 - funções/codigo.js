//Função com parâmetros
function multiplicar(a, b) {
    return a * b;
}

let resultado = multiplicar(5, 8);

console.log(resultado);


//Função sem parâmetros
function soma(a, b) {
    console.log(a + b);
}

soma(10, 20);


//Arrow Function
const soma = (a, b) => {
    return a + b;
};

console.log(soma(10, 5));


//Arrow Function simplificada
const dobro = numero => numero * 2;

console.log(dobro(8));