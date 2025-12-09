// ---------------------DOM (Document Object Model)----------------------------

// getElementsByTagName() --> Utilizando esse comando é possivel selecionar um elemento através de uma tag do HTML e fazer alterações nele através do JS

let p1  = document.getElementsByTagName('p')[0] // Utiliza-se [] colchetes quando se tem mais de um elemento com o mesmo nome (O valor se inicia do 0 em diante)

p1.style.color = 'blue' // Fez a alteração da cor da tag p para blue

window.alert(p1.innerHTML) // transforma a tag p em alert


//-----------------------------------------------------------------------------
// getElementByID() --> Utiliza para selecionar um elemento através do seu ID

let msg = document.getElementById("mensagem") // Seleciona o elemento através do seu ID nomeado no HTML

msg.style.background = "green" // acessa a variável msg e faz alteração da sua cor de fundo para verde

document.getElementById("mensagem").innerText = "Oi" // Seleciona o elemento através do ID e altera o valor de <Div> que era "Clique em mim" para "Oi"



//-----------------------------------------------------------------------------
// getElementsByName() --> Utiliza para selecionar um elemento através do seu nome



//-----------------------------------------------------------------------------
// getElementsByClassName() --> Utiliza para selecionar um elemento através do nome da Class



//-----------------------------------------------------------------------------
// Metodo mais recente lançado no EcmaScript
// querySelector() --> Faz a seleção de um elemento através do seu seletor
// querySelectorAll() --> Plural

let altera = document.querySelector('div#mensagem') // Seleciona o elemento através do seu seletor <div> com a #mensagem pois nesse caso o elemento possui um ID nomeado
altera.style.background = 'blue' // faz a alteração do background do elemento para azul