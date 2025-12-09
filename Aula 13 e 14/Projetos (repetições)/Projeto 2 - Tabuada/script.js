let botao = document.querySelector('button')

botao.addEventListener('click', ()=>{
    let n = document.getElementById('numero').value
    let tabuada = 0
    let msg = document.getElementById('resultado')
    let texto = ''

    if(n == ''){
        texto = `[Erro], valor não inserido`
    } else{
        let numero = Number(n)
        for(let contador = 1; contador <=10; contador++){
            tabuada = numero * contador
            texto += `${numero} x ${contador} = ${tabuada} <br>`
        }
    }

    msg.innerHTML = texto
})