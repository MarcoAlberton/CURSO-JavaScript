// A diversos eventos DOM e pode ser verificados através da documentação do MDN

let msg = document.getElementById('area') // cria uma váriavel que pega o elemento através do DOM

 function clickar(){ // cria uma função para quando clickar com o mouse alterar o texto e a cor de fundo
    msg.innerHTML = '<strong>você clickou</strong>'
    msg.style.backgroundColor = 'black'
    

 }

 function entrar(){ // cria uma função quando o ponteiro do mouse entrar na área a mensagem da div alterar o texto para 'entrou'
    msg.innerText = 'entrou'
 }

 function sair(){ // crian uma função quando o ponteiro do mouse sair da área a mensagem da div alterar para 'saiu'
    msg.innerText = 'saiu'
 }

