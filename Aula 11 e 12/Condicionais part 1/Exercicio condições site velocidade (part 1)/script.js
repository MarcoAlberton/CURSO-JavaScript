
let botao = document.getElementById('calcular')


botao.addEventListener('click', ()=>{
    let vel = Number(document.getElementById('velocidade').value)
    let res = document.getElementById('resultado')


    if(vel > 80){
    res.innerHTML = `Você estava a ${vel}Km/h. Fora do limite da via e foi MULTADO!`
    } else{
    res.innerHTML = `Você estava a ${vel}Km/h. Dentro do limite da via e não foi multado`
    }

    res.innerHTML += `<p>Dirija sempre com cinto de segurança</p>`
})
