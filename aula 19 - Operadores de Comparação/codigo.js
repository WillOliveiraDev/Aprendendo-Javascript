/*
Operadores de comparação

<  maior que
<=  maior que ou igual a
==  igualdade (valor) ******* não é muito utilizada
===  iguldade (valor e tipo)
>  menor que 
>=  menor que ou igual a
!=  Diferente (valor) ****** não é muito utilizado
!==  Diferente (valor e tipo)

*/ 

//Igualdade (Valor)
const num1 = 10; //Number
const num2 = '10'; //String
const comp = num1 == num2;
console.log(comp)
//True - isso nãp pode acontecer, pois o num1 e num2 são de tipos diferentes

//igualdade (Valor e Tipo)
const num3 = 10; //Number
const num4 = '10'; //String
const comp2 = num3 === num4;
console.log(comp2)
//False - os tipos são diferentes



//Diferente (Valor)
const num5 = 10; //Number
const num6 = '10'; //String
const comp3 = num5 != num6;
console.log(comp3)
//False - deveria ser True, pois os tipos são diferente, mas ele enxerga apenas os valores

//Diferente (Valor e Tipo)
const num7 = 10; //Number
const num8 = '10'; //String
const comp4 = num7 !== num8;
console.log(comp4)
//True - Agora ele esta enxergando os tipos