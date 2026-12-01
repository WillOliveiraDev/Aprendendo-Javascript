console.log('---------------------------------');

console.log('Exemplo 1');
const numeros = [100, 200, 300, 400, 500, 600, 700, 800];
const [um, dois, tres, ...restante] = numeros; //Atribuindo um nome para cada elemento do Array
                         // para pegamos o restante do array, basta usar o três pontos (...)
console.log(um, dois, tres);
console.log(restante);

console.log('---------------------------------');

console.log('Exemplo 2');
const numeros2 = [100, 200, 300, 400, 500, 600, 700, 800];
const [um2, , tres2, , cinco2, , sete2] = numeros2; //Utilize um espaço para pular um elemento
console.log(um2, tres2, cinco2, sete2);

console.log('---------------------------------');

console.log('Exemplo 3');
//                  1          2          3
//               0  1  2    3  4  5    6  7  8
const tabela = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
const [lista1, lista2, lista3] = tabela;
console.log(lista2[2]);