// Let tem escopo de bloco { .... Bloco}
// Var tem escopo de função 

// Exemplo de VAR
const verdadeiro = true;

 function ExemploVAR(){
    if (verdadeiro){
        var nome = 'Miranda'; //Criando Var
    }

    console.log(nome); //Mostra miranda na tela mesmo fora do IF

}

ExemploVAR();

// Exemplo de LET
function ExemploLET(){
    if(verdadeiro){
        let nome = 'Miranda'; //Criando LET
    }

    console.log(nome); //Apresentará um erro, pq o let não pega a variavel dentro do IF
}

ExemploLET()