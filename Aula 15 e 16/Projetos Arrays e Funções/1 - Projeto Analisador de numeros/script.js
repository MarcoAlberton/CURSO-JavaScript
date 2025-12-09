
let valores = [] // Cria um array vazio
let res = document.getElementById('resultado') // pega o elemento HTML através do DOM
let res2 = document.getElementById('resultado2') // pega o elemento HTML através do DOM
let texto = '' // Cria um variavél texto com uma string vázia


function limparResultado(){
    res2.innerHTML = ''
}

function adicionar(){ // Executa o bloco de código quando o botão adicionar é pressionado 
    let input = document.getElementById('numero')
    let n = input.value

    if(n == ''){ // Identifica se o campo input esta vazio
        alert('Nenhum número inserido. Insira um número de 1 a 100 para continuar!')
    } else{
        numero = Number(n)
        if(numero <= 0 || numero > 100){ // Identifica se o número adicionado está entre 1 e 100
            alert('Número invalido, digite um número entre 1 e 100')
        } else if (valores.indexOf(numero) !== -1){ // Verifica se o número inserido é !== (Diferente) de -1 (-1 significa que o número ainda não esta dentro do array), caso o número seja diferente de -1 significa que o mesmo já foi adicionado
            alert(`Esse número já foi inserido`)
        } else {
            valores.push(numero) // Adiciona o número inserido pelo usuário ao array
            valores.sort((a , b) => a - b) // Organiza os valores em ordem crescente
            texto = `Números inseridos: ${valores}`
            limparResultado() // Limpa os valores que são exibidos ao clickar no botao finalizar
        }
    }
    
    res.innerHTML = `${texto}`
    input.value = ''
    input.focus()
}



function finalizar(){ // Executa o bloco de código quando o botão finalizar é pressionado
    if(valores.length == 0){
        alert('Adicione valores antes de finalizar')
    } else{
        res2.innerHTML = `Foram inseridos ${valores.length} números <br>` // Exibe a quantia de números inseridos
        res2.innerHTML += `O menor valor inserido foi ${valores[0]} <br>`// Exibe qual o menor valor inserido

        maior = valores.length - 1 // Pega o total de elementos do array e diminui 1 para pegar o número que esta na ultima vaga do array(nesse caso pega o maior valor inserido pois o array foi organizar por ordem crescente)
        res2.innerHTML += `O maior valor inserido foi ${valores[maior]} <br>` // Exibe qual foi o maior valor inserido
        

        soma= 0 // Inicializa a soma com 0

        for(let pos = 0; pos < valores.length; pos++){ // Percorre todo o array
            soma += valores[pos] // Faz a soma de todos os valores que estão dentro do array
        }
        res2.innerHTML += `A soma de todos os valores é: ${soma} <br>` // Exibe a soma total dos valores do array

        res2.innerHTML += `A média entre todos os valores é: ${soma/valores.length}` // Exibe a média entre a soma total dos valores

    }
    
}