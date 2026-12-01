// Variaveis Date
const data = new Date();
const dia_semana = data.getDay();
const dia = data.getDate();
const mes = data.getMonth() + 1;
const ano = data.getFullYear();
const hora = data.getHours();
const min = data.getMinutes();

// Variaveis Document
const Data_tempoReal = document.querySelector('.Data_tempoReal');
Data_tempoReal.innerHTML = '';

const Horario = document.querySelector('.horario');
Horario.innerHTML = '';

// Função Zero
function zero (num){
    return num >= 10 ? num : `0${num}`
}

// Função Nome da Semana
function Semana_name (){
    switch (dia_semana){
        case 0:
            return 'Domingo';
        case 1:
            return 'Segunda-feira';
        case 2:
            return 'Terça-feira';
        case 3:
            return 'Quarta-feira';
        case 4:
            return 'Quinta-feira';
        case 5:
            return 'Sexta-feira';
        case 6:
            return 'Sábado';
    }
}

// Função Nome do Mes 
function Mes_name (){
    switch(mes){
        case 1:
            return 'Janeiro';

        case 2:
            return 'Fevereiro';

        case 3:
            return 'Março';

        case 4:
            return 'Abril';

        case 5:
            return 'Maio';

        case 6:
            return 'Junho';
            
        case 7:
            return 'Julho';

        case 8:
            return 'Agosto';

        case 9:
            return 'Setembro';

        case 10:
            return 'Outubro';

        case 11:
            return 'Novembro';

        case 12:
            return 'Dezembro';
    }   
}

// Formatação Semana
function formatData (){
    return `${Semana_name()}, ${zero(dia)} de ${Mes_name()} de ${ano}`;
}

// Formatação horario
function horario() {
    return ` ${zero(hora)}:${zero(min)}`;
}

Data_tempoReal.textContent = (formatData());
Horario.textContent = (horario());
