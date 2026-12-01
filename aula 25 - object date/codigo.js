// const data = new Date('2024-04-20 19:45:66.100');
// const data = new Date(2024, 3, 20, 19, 45, 66, 100);
// console.log(data.toString());

function zero(num){
    return num >= 10 ? num : `0${num}`
}

function formatoDate (data){    
    const dia = zero ( data.getDate()); //0 a 6
    const mes = zero (data.getMonth() + 1);
    const ano = zero ( data.getFullYear());
    const hora = zero ( data.getHours());
    const min = zero ( data.getMinutes());
    const seg = zero ( data.getSeconds());

    return `${dia} / ${mes} / ${ano} ${hora} : ${min} : ${seg}`
}

const data = new Date();
const dataBrasil = formatoDate(data);
console.log(dataBrasil);