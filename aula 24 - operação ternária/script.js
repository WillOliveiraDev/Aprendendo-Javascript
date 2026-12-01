// (condição) ? 'Valor para Verdadeiro' : 'Valor para falso'

const Usuario = 110
const Valor = Usuario >= 100 ? 'Valor verdadeiro' : 'Valor Falso'

// Se o Usuario deixa como null, o sistema ira escolhe red para evitar que fique em branco
const cor = null
const corResul = cor || 'Red'

console.log(Valor, corResul)