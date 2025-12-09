let numero = Number(prompt('Informe um número: '))
let res = document.getElementById('resultado')

if(numero > 0){
    res.innerHTML = `O número informado é: ${numero} e ele é positivo`
} else if(numero < 0){
    res.innerHTML = `O número informado é: ${numero} e ele é negativo`
} else{
    res.innerHTML = `O número informado é zero`
}