const data = new Date();
const diaSemana = data.getDay();
let diaSemanaTexto;

switch (diaSemana){
    case 0:
        console.log('Domingo');
        break;
    case 1:
        console.log('Segunda-Feira');
        break;
    case 2:
        console.log('Terça-Feira');
        break;
    case 3:
        console.log('Quarta-Feira');
        break;
    case 4:
        console.log('Quinta-Feira');
        break;
    case 5:
        console.log('Sexta-Feria');
        break;
    case 6:
        console.log('Sábado');
        break;
    default:
        diaSemanaTexto = '';
        break;
}
// if (diaSemana === 0){
//     console.log('Domingo')
// } else if (diaSemana === 1){
//     console.log('Segunda-feira')
// } else if (diaSemana === 2){
//     console.log('Terça-feira')
// } else if(diaSemana === 3){
//     console.log('Quarta-feira')
// } else if(diaSemana === 4){
//     console.log('Quinta-feira')
// } else if (diaSemana === 5){
//     console.log('Sexta-feria')
// } else{
//     console.log('Sábado')
// }
