let botao = document.getElementById('verificar')

botao.addEventListener('click', ()=> {
    let data = new Date()
    let ano = data.getFullYear()
    let nascimento = Number(document.getElementById('nascimento').value)
    let res = document.getElementById('msg')
    let img = document.querySelector('img')
    


// Primeiro (if) serve para verificar se caso o usuário tenha deixado o campo do Ano de nascimento em branco ou tenha colocado um ano inválido ele informe uma mensagem de erro ao usuário
// Primeiro (else) serve para dar continuidade caso o dados informados estejam todos de acordo
// variável let fsex captura o valor informado através do DOM utilizando o Name do elemento
// variável idade faz o calculo para saber quantos anos o usuário possui
// variável genero foi inicializada vazia utilizando as aspas sem nenhum valor para ser utilizada posteriormente dentro da outra condicional
// Essa outra condicional faz a analise do input que foi capturado através do DOM com o name 'radsex' e verifica se o valor é [0] ou [1] que seriam a primeira opção do input (nesse caso 'Masculino') ou a segunda opção (que nesse caso seria o 'Feminino')

    if(nascimento.lenght == 0 || nascimento > ano){
        window.alert('[Erro], verifique os dados e informe novamente!')
    } else{
        let fsex = document.getElementsByName('radsex')
        let idade = ano - nascimento
        let genero = ''

        if(fsex[0].checked){
            genero = 'Homem'
            if (idade >= 0 && idade <= 10){
                //criança
                img.setAttribute('src', 'criança-menino.jpg',)
            } else if (idade <= 21){
                //adolescente
                img.setAttribute('src', 'jovem-homem.jpg')
            } else if (idade <= 50 ){
                //Adulto
                img.setAttribute('src', 'adulto-homem.jpg')
            }else{
                // Idoso
                img.setAttribute('src', 'idoso-homem.jpg')
            }
                
        } else if (fsex[1].checked){
            genero = 'Mulher'
            if (idade >= 0 && idade < 10){
                //criança
            } else if (idade < 21){
                //adolescente
            } else if (idade < 50 ){
                //Adulto
            }else{
                // Idoso
            }
        }

        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(img)
    }


})




