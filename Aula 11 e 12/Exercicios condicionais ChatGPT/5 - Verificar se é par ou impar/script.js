let numero = Number(prompt('Informe um número'))
let res = document.getElementById('resultado')

if(numero % 2===0){
    res.innerHTML = `O número ${numero} é par`
} else{
    res.innerHTML = `O número ${numero} é impar`
}