// variáveis criadas para acessar os elementos HTML através do DOM e fazer alterações neles
let botao = document.getElementById("apagar")
let msgremovida = document.getElementById("remover")

botao.addEventListener("click", ()=>{
    msgremovida.remove() // Utiliza-se nome da variável + remove() para remover um elemento HTML
})