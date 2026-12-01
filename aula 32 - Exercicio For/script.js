const elementos = [
    {tag: 'h1', texto: 'Texto principal'},
    {tag: 'p', texto: 'Frase 1'},
    {tag: 'div', texto: 'Frase 2'},
    {tag: 'footer', texto: 'Frase 3'},
    {tag: 'section', texto: 'Frase 4'}
];

const container = document.querySelector('.container');
const div = document.createElement('div');

for (let i = 0; i < elementos.length; i++){
    let {tag, texto} = elementos[i];
    const tagElemento = document.createElement(tag);
    tagElemento.innerHTML = texto;
    div.appendChild(tagElemento);
}

container.appendChild(div);
