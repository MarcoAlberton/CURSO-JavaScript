let numero1 = Number(prompt('Informe um primeiro número'))
let numero2 = Number(prompt('Informe um segundo número'))
// o Prompt por si só devolve o valor informado como uma string
// Utiliza-se o Number.parseInt ou float para realizar a conversão de string para Number
// Ou somente Number, porém nesse caso o próprio JS é quem faz a conversão, pondendo transformar em número inteiro ou real

let soma = numero1 + numero2

alert (`A soma entre ${numero1} + ${numero2} é de: ${soma}`)

// ------------------------ Importante ---------------------------------------------
// O simbolo de "+" serve tanto para adição quanto para a concatenação
// (number + number) o JS faz adição
// (string + string) o JS faz a concatenação


// -------------- Conversão de String para Number ----------------------------------
// Number.parseInt transforma uma string em um número inteiro 
// Number.parseFloat transforma uma string em número real (números "quebrados")


// ------------- Conversão de Number para String -----------------------------------
// String(n) n = valor a ser convertido
// n.toString() n = valor a ser convertido
// Ambos convertem Número em string

