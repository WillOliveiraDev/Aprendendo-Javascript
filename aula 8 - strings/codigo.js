//            01234567 
let string = "Um texto muito importante"

        // letra desejada, e posição de inicio
console.log(string.indexOf("o", 3)) //Localiza a palavra desejada

        // letra desejada, e posição de inicio
console.log(string.lastIndexOf("m", 3))  //Localiza a palavra deseja de trás para frente

console.log(string.replace("texto", "teste")) //Posso substituir uma palavra por outra

console.log(string.length) //Conta quantas caracteres tem um string

                        //Inicio, Fim
console.log(string.slice(3, 8)) //serve para pegar uma palavra específica do texto

console.log(string.split(" ")) //divide a string de acordo com a string escolhida

console.log(string.toUpperCase()) //deixa tudo maiúsculo
console.log(string.toLocaleLowerCase()) //deixa tudo minúsculo