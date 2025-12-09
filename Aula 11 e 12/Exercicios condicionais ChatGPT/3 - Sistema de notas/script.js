let botao = document.getElementById('calcular')


botao.addEventListener('click', ()=>{
let notas = Number(document.getElementById('nota').value)
let res = document.getElementById('resultado')

if(notas>=7){
    res.innerHTML = `A sua nota é ${notas} e você foi aprovado. Parabéns!`
} else if(notas >=5){
    res.innerHTML = `A sua nota é ${notas} e você está em recuperação. Boa sorte!`
} else if(notas < 5 && notas >= 0){
    res.innerHTML = `A sua nota é ${notas} e você foi reprovado. Estude mais!`
} else{
    res.innerHTML = `Erro, número digitado é invalido`
}
})