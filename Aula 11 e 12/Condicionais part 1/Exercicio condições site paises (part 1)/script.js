let botao = document.getElementById('verificar')




botao.addEventListener('click', ()=>{
    let paises = document.getElementById('pais').value // Quando você quer um valor de um input mesmo que seja number ou string você tem que utilizar o .value pois se não ele irá somente pegar o elemento e não o valor
    let res = document.getElementById('resultado')


    if(paises === 'Brasil'){
        res.innerHTML = `Você é do ${paises}, então você é brasileiro. Seja Bem Vindo novamente!`
    } else{
        res.innerHTML = `Você é do(a) ${paises}, então você é estrangeiro. Seja Bem Vindo!`
    }
})

