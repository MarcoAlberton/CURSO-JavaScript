let idade = Number(prompt('Qual a sua idade'))
let res = document.getElementById('resultado')

if(idade>=18){
    res.innerHTML = 'Você é maior de idade'
} else{
    res.innerHTML = 'Você é menor de idade'
}