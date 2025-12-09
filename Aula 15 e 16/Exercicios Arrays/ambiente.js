
// Array comum, cria uma variável e utiliza-se os [] para armazenar os valores. Cada número ocupa uma vaga começando na vaga 0 (que nesse caso é ocupado pelo número 1)
let number = [1,5,3,2,11,8]

// Usado para adicionar um novo valor a Array indicado a vaga desejada, caso já tenha um número nessa vaga ele faz a alteração e se não tiver nenhum número o JS cria a vaga[3] e adiciona o valor informado. 
number[3] = 6

// Usado para adicionar um novo valor a Array sem declarar uma posição especifica. O próprio JS cria uma nova vaga e adiciona o valor
number.push(10)
number.push(20)

// Atributo usado para informar quantos elementos possuem dentro de uma Array
number.length

// Utilizado para organizar o Array em ordem crescente númerica. Usar somente o sort() faz com que o array seja organizado em ordem alfabética 
number.sort(function(a,b){
    return a-b
})

console.log(`Nosso vetor é o ${number}`)
console.log(`O vetor possui ${number.length} posições, iniciando no 0`)


for(let posição = 0; posição <number.length; posição++){ // Estrutura de repetição utilizada para mostrar todos os valores
    console.log(`O número armazenado na posição ${posição} é o ${number[posição]}`) 
}
