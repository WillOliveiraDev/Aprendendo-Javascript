function Calcular (){

    const formulario = document.querySelector('.formulario');
    const botao = document.querySelector('.botao-calcular');
    const resultado = document.querySelector('.resultado');
    const exibir = document.createElement('div');

    function setResultado(texto, classLis){
        resultado.innerHTML = '';
        exibir.className = '';
        exibir.innerHTML = texto;
        exibir.classList.add(classLis);
        resultado.appendChild(exibir);
    }

    botao.addEventListener('click', function(){
        
        const peso = formulario.querySelector('#peso').value;
        const alturaInput = formulario.querySelector('#altura').value;
        const altura = alturaInput / 100;

        if (!peso || peso <= 0){
            setResultado('Peso Inválido', 'red-resultado');
            return;

        } else if (!alturaInput || altura <= 0){
            setResultado('Altura Inválida', 'red-resultado');
            return;
        }

        const IMC = (peso / (altura * altura)).toFixed(1);
            
        if (IMC < 18.5){
            setResultado(`Seu IMC é ${IMC} (Abaixo do Peso)`, 'green-resultado');
        } else if (IMC <= 24.9){
            setResultado(`Seu IMC é ${IMC} (Peso Normal)`, 'green-resultado');
        } else if (IMC <= 29.9){
            setResultado(`Seu IMC é ${IMC} (Sobrepeso)`, 'green-resultado');
        } else if (IMC <= 34.9){
            setResultado(`Seu IMC é ${IMC} (Obesidade 1)`, 'green-resultado');
        } else if (IMC <= 39.9){
            setResultado(`Seu IMC é ${IMC} (Obesidade 2)`, 'green-resultado');
        } else {
            setResultado(`Seu IMC é ${IMC} (Obesidade 3)`, 'green-resultado');
        }
    });
}

Calcular();