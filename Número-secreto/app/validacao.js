function verificaSeOchutePossuiUmValorValido(chute) {
    const numero = +chute;

   
    if (chuteForInvalido (numero)) {
        elementoChute.innerHTML += '<div> Valor inválido </div>'
        return 
    }
    if (numeroForMaiorOuMenorQueOvalorPermitido(numero)) {
        console.log('Valor inválido');
    }
}



function numeroForMaiorOuMenorQueOvalorPermitido(numero){
   elementoChute.innerHTML += `
   <div> Valor inválido: o número secreto precisa estar entre ${menorValor} e ${maiorValor}</div>
   `

   return
}

if (numero === numeroSecreto) {
    document.body.innerHTML = `
    <h2> Você acertou! </h2>
    <h3> O número secreto era ${numeroSecreto} </h3>

    <button id = "jogar-novamnete"  class ="btn-jogar"> Jogar novamente </button>
    `
} else if (numero> numeroSecreto){
    elementoChute.innerHTML += `
    <div> O número secreto é menor <i class="fa-solid fa-down-long"></i> </div>
    `
}else{
    elementoChute.innerHTML += `
    <div> O número secreto é maior <i class="fa-solid fa-down-long"></i> </div>
    ` 
}

function chuteForInvalido(numero) {
    return Number.isNaN(numero);
}

function numeroForMaiorOuMenorQueOvalorPermitido(numero) {
    return numero > maiorValor || numero < menorValor
}

document.body.addEventListener('click', e => {
    if (e.target.id == 'jogar-novamente') {
        window.location.reload();
    }
})