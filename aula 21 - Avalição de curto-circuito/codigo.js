/*
    && -> True && False && True = False 
    || -> True || False - True (Vai retornar o Valor verdadeiro)

    FALSY
    False

    console.log('Maria' && NaN && 'Luis') //Retorna NaN (Basta uma se falsa)
    console.log('Maria' || NaN || 'Luis ) //Retorna Verdadeiro (Para se falso todas terão que se falsas)
*/

function falaoi(){
    return 'Oi'
}

let vaiExecutar = true;

vaiExecutar && console.log(falaoi())