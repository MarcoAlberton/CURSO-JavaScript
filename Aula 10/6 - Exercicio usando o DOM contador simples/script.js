let acrescentar = document.getElementById('mais') // botao +
let diminuir = document.getElementById('menos') // botao -
let contador = document.getElementById('numero') // h1 aonde o resultado aparece

let valor = Number(contador.textContent) //Converte o valor do h1 para número 


acrescentar.addEventListener('click', ()=>{
    valor++ // aumenta mais 1 na variável valor
    contador.textContent = valor // atribui ao h1 o valor presente dentro da variável valor
})


diminuir.addEventListener('click', ()=>{
    valor-- // diminui um na variável valor
    contador.textContent = valor // atribui ao h1 o valor presente dentro da variável valor
})
  