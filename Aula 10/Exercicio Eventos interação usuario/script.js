function somar(){
    let numero1 = Number(document.getElementById('n1').value)
    let numero2 = Number(document.getElementById('n2').value)
    let res = document.getElementById('resultado')


    let soma = numero1 + numero2
    res.innerHTML = `A soma entre ${numero1} + ${numero2} é: ${soma}`

}

