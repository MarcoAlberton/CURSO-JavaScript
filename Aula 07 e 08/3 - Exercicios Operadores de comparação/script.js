// Primeiro exercicio
// Atribuição de variáveis
let idade = 18
let idadeMinima = '18'

let igual = idade == idadeMinima // retorna o valor true, pois é realizado a comparação entre os dois valores, mesmo que um seja number 18 e o outro string 18 ambos possuem o mesmo valor(18)
alert(`${idade} é igual em valor a '${idadeMinima}' ? ${igual}`)

let igualEstrito = idade === idadeMinima // retorna o valor false, pois é realizado a comparação entre valor e tipo, muito embora ambos possuam o mesmo valor(18), eles são diferentes em relação ao tipo, sendo um do tipo number e o outro do tipo string
alert(`${idade} é igual em valor ou tipo de '${idadeMinima}' ? ${igualEstrito}`)

let diferente = idade != idadeMinima // retorna o valor false, pois a comparação é entre o valor e ambos possuem o valor igual e não diferente
alert(`${idade} é diferente em valor a '${idadeMinima}' ? ${diferente}`)

let diferenteEstrito = idade !== idadeMinima // retorna o valor true, pois a comparação é entre o valor e o tipo, muito embora o valor seja igual o tipo é diferente 
alert(`${idade} é diferente em valor ou tipo de '${idadeMinima}' ? ${diferenteEstrito}`)

//------------------------------------------------------------------------------------------------------------------------------------
// Segundo exercicio
// Atribuição de variável
let numero1 = 10

let maiorQue = numero1 > 8 // Faz a comparação para ver se 10 é maior que 8. Retornando o valor true
alert(`${numero1} > 8? ${maiorQue}`)

let menorIgualQue = numero1 <=10 // Faz a comparação para ver se 10 é menor ou igual a 10. Retornando o valor true visto que o valor é igual
alert(`${numero1} é <= 8 ? ${menorIgualQue}`)

let diferenteQue = numero1 != 5 // faz a comparação para ver se 10 é diferente de 5. Retornando o valor true
alert(`${numero1} é != 5 ? ${diferenteQue}`)
