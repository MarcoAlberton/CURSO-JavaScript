let botao = document.querySelector('button') // Pega o elemento button utilizando DOM

botao.addEventListener('click', ()=>{ // Cria um evento de ouvinte no button para que quando clickado realize a execução do código
    let i = document.getElementById('inicio').value // Cria a variável i e atribui o valor do elemento que foi pego através do DOM
    let f = document.getElementById('fim').value // Cria a variável f e atribui o valor do elemento que foi pego através do DOM
    let p = document.getElementById('passo').value // Cria a variável p e atribui o valor do elemento que foi pego através do DOM
    let msg = document.getElementById('resultado') // Cria a variável msg e atribui o elemento através do DOM para exibir o resultado no ID 'resultado' do HTML
    let texto = '' // Cria uma variável texto sem valor para poder interpolar as mensagens

    if(i == '' || f == '' || p == ''){ // Para fazer esse teste lógico primeiramente não se pode realizar o tratamento para Number, somente após o teste, pois se não acaba considerando o 0 também como um input vázio
        msg.innerHTML = 'Impossivel contar! Faltam dados'
    }else {
       msg.innerHTML = `Contando: ` // Exibe a mensagem no HTML da página
       let inicio = Number(i) // faz o tratamento dos dados das variáveis i,f e p em Number
       let fim = Number(f)
       let passo = Number(p)

       if(passo <=0){ // Verificação para caso o passo informado seja 0 ou menor informe ao usuário que o valor é invalido e considera o passo como valor 1 para não travar o navegador
        alert(`Passo inválido! Considerando passo 1`)
        passo = 1
       }

        if(inicio > fim){ // Caso o valor de inicio seja maior que o do fim realiza a repetição diminuindo (contagem regressiva)
        for(let contador = inicio; contador>=fim; contador = contador - passo)
            msg.innerHTML += `${contador},`
        } else { // Caso o valor de inicio seja menor que o do fim, realiza a repetição aumentando (contagem crescente)
        for(let contador = inicio; contador<=fim; contador = contador + passo)
            msg.innerHTML += `${contador},`
    }   }
        

    
})