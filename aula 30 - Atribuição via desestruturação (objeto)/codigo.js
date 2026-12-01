const pessoa = {
    nome: 'William',
    sobrenome: 'Oliveira',
    endereco: {
        rua: 'av. brasil',
        cidade: 'RJ'
    }
};

// const {nome, sobrenome} = pessoa
// console.log(nome, sobrenome)

// const {nome: n, sobrenome: s, endereco: e } = pessoa;
// console.log(n, s, e);

// const {nome, ...restante} = pessoa;
// console.log(restante)

const {endereco: {rua: r, cidade: c}} = pessoa;
console.log(r,c)
