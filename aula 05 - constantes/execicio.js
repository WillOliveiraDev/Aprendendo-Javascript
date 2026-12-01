const nome = "William";
const idade = 22;
const peso = 58.2;
const altura = 1.74;
let IMC = peso / (altura * altura); //Esse valor pode ser alterado
let anodenascimento = 2025 - idade;

console.log(`${nome} tem ${idade} anos, pesa ${peso} kg tem ${altura} e seu IMC é de ${IMC}`);
console.log(`${nome} nasceu em ${anodenascimento}`)