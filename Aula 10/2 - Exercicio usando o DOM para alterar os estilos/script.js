
// Criação de variáveis com o uso dom DOM para acessar os elementos através dos IDs
let cor = document.getElementById('caixa')
let clicar = document.getElementById('mudar')


// Adicionado um ouvinto através do addEventListener para ouvir o evento 'click' e executar o código com o evento for realizado
clicar.addEventListener ('click', ()=>{ 
    cor.style.backgroundColor = 'green'
    cor.style.width = '200px'
    cor.style.height = '200px'
    cor.style.border = '5px solid black'
})

// Utiliza-se o .style para fazer a alteração do estilo do elemento
