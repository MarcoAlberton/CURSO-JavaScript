function parimp(number){ // Cria uma função com o nome parimp e com um parametro(number)
    if(number %2 ==0){ // Faz uma condicional para analisar se o parametro passado(number) é par ou impar através da expressao matematica 
        return 'par'
    } else{
        return 'impar'
    }
}

let res = parimp(5) // Cria uma variável res e atribui a função parimp passando o valor(5) ao parametro(number)
console.log(res) // Exibe o resultado no console
console.log(parimp(10)) // É possivel retornar o resultado diretamente sem usar uma variável