// ==============================
// Objetos
// ==============================

const pessoa = {
    nome: "William",
    idade: 22,
    cidade: "Rio de Janeiro"
};

console.log(pessoa);

// Acessando propriedades

console.log(pessoa.nome);
console.log(pessoa["idade"]);

// Alterando propriedades

pessoa.idade = 23;

console.log(pessoa);

// Adicionando novas propriedades

pessoa.profissao = "Programador";

console.log(pessoa);

// Removendo propriedades

delete pessoa.cidade;

console.log(pessoa);

// Método

pessoa.falar = function () {
    console.log("Olá! Meu nome é " + this.nome);
};

pessoa.falar();