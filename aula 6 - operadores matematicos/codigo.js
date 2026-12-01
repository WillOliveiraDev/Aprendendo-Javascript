/*
Ordem de precendência:

()
**
* / %
+ -
< <= > >=
== === != !==
&&
||
=

*/

//Incremento
let num = 1; //sempre será let, pós o valor será alterado
num++
num++
console.log(`${num} - Incremento`);

//Decremento
let num2 = 4;
num2--
num2--
console.log(`${num2} - Decremento`);

//parseInt
const num1 = 10;
const num2 = parseInt('5'); //ParseInt está transformando a string em um INT

console.log(`${num1 + num2}`);

