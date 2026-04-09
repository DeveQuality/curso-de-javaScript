function Calcular(){
    var camp1 = document.getElementById('campo1')
    var camp2 = document.getElementById('campo2')
    var resposta = document.getElementById('resposta')

    var getInput1 = Number(camp1.value)
    var getInput2 = Number(camp2.value)
    var soma = getInput1 + getInput2

    if (soma>10){
        resposta.innerHTML= `A soma destes valores sera de ${soma}.`
    }
    else{
        b=1
        while (b<=4){
            prompt('dados errados, insira outros.')
            b++
        }
    }
}