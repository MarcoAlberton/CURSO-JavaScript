
let hora = new Date()
let horaAtual = hora.getHours()

let msg = document.getElementById('horaAtual')
let imagem = document.querySelector('img')
let estilo = document.querySelector('div')
let fundo = document.querySelector('body')



if(horaAtual>= 6 && horaAtual <=12){
    msg.innerHTML = `Bom dia! Agora são ${horaAtual} Horas` 
    imagem.setAttribute('src', 'amanhecer.png')
    estilo.style.backgroundColor = "#F2AA52"
    estilo.style.boxShadow = '10px 10px 20px #4D5D8C'
    fundo.style.backgroundColor = '#00B0EE'
} else if(horaAtual>=13 && horaAtual <=17){
    msg.innerHTML = `Boa tarde! Agora são ${horaAtual} Horas` 
    imagem.setAttribute('src', 'tarde.png')
    estilo.style.backgroundColor = "#F2C84B"
    estilo.style.boxShadow = '10px 10px 20px #F24822'
    fundo.style.backgroundColor = '#F28627'
} else{
    msg.innerHTML = `Boa noite! Agora são ${horaAtual} Horas` 
    imagem.setAttribute('src', 'noite.png')
    estilo.style.backgroundColor = '#071726'
    estilo.style.boxShadow = '10px 10px 20px #3B5CBF'
    fundo.style.backgroundColor = '#143340'  
}
