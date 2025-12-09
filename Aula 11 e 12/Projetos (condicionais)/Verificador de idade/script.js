let botao = document.querySelector('button')



botao.addEventListener('click', ()=>{   
let data = new Date()
let ano = data.getFullYear()
let nascimento = Number(document.getElementById('nascimento').value)
let res = document.getElementById('resposta')
let img = document.querySelector('img')

if(nascimento == '' || nascimento > ano || nascimento < 0){
    res.innerHTML = '[ERRO], verifique os dados e informe novamente!'
} else{
    let idade = ano - nascimento
    let sexo = document.getElementsByName('radsex')
    let genero = ''

    if(sexo[0].checked){
        genero = 'Homem'
        if(idade >= 0 && idade <= 10){
            img.setAttribute('src', 'fotos/criança-menino.jpg')
        } else if(idade > 10 && idade <= 21){
            img.setAttribute('src', 'fotos/jovem-homem.jpg')
        } else if(idade > 21 && idade <= 50){
            img.setAttribute('src', 'fotos/adulto-homem.jpg')
        } else{
            img.setAttribute('src', 'fotos/idoso-homem.jpg')
        }
    } else if(sexo[1].checked){
        genero = 'Mulher'
        if(idade >= 0 && idade <= 10){
            img.setAttribute('src', 'fotos/criança-mulher.jpg')
        } else if (idade > 10 && idade <= 21){
            img.setAttribute('src', 'fotos/jovem-mulher.jpg')
        } else if (idade > 21 && idade <= 50){
            img.setAttribute('src', 'fotos/adulto-mulher.jpg')
        } else{
            img.setAttribute('src', 'fotos/idosa-mulher.jpg')
        }
    }

    res.innerHTML = `Encontramos ${genero} com ${idade} anos`
    
}

})