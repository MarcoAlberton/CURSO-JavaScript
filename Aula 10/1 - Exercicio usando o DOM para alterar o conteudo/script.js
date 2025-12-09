
//criação de variáveis e utilização do DOM para acessar os elementos através dos seus IDs
let mudar = document.getElementById('alterar')
let msg = document.getElementById('subtitulo')

//Utilização do addEventListener para criar um ouvinte com o evento 'click' para que quando o usuário pressione o botão dispare o evento e o código seja executado
mudar.addEventListener('click', ()=>{
    msg.innerHTML = '<strong>Texto alterado!</strong>'
    msg.style.color = 'blue'
})
