const container = document.querySelector('.container h1');
const data = new Date();
const opcoes = {
    dateStyle: 'full',
    timeStyle: 'short'
};

container.innerHTML = data.toLocaleString('pt-BR', opcoes);