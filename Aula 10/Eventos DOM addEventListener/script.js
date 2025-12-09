// A diversos eventos DOM e pode ser verificados através da documentação do MDN
// Em vez de adicionar os eventos através do HTML é possivel fazer diretamente através do JS


let msg = document.getElementById('area')
msg.addEventListener('click', clicar) // addEventListener cria o ouvinte. 'click' é o nome do evento a ser 'ouvido' pelo listener e o clicar após a virgula é o nome da função
msg.addEventListener('mouseenter', entrar)
msg.addEventListener('mouseout', sair)

function clicar(){
   msg.innerHTML = 'Você clicou'
   msg.style.backgroundColor = 'black'
}

function entrar(){
   msg.innerHTML = 'entrou'
}

function sair(){
   msg.innerHTML = 'saiu'
}


