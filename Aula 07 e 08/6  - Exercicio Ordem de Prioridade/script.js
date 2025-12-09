// Operação 1
// 10 + 2 * 3
// A) 3 * 2 = 6 (Primeiro a multiplicação)
// B) 10 + 6 = 16 (Depois a soma)
// Resultado = 16

let operacao1 = 10 + 2 * 3
alert(`O resulta de 10 + 2 * 3 é: ${operacao1}`)

//------------------------------------------------------------------------------------------------------------------------------------

// Operação 2
// (10 + 2) * 3
// A) (10 + 2) = 12 (Neste caso se da prioridade ao que estiver entre as chaves ()
// B) 12 * 3 = 36
// Resultado = 36

let operacao2 = (10 + 2) * 3
alert(`O resultado de (10 + 2) * 3 é: ${operacao2}`)

//------------------------------------------------------------------------------------------------------------------------------------

// Operação 3
// 4 + 10 / 2 > 8 && 5 * 2 === 10
// A) 10/2 = 5 (Primeiro resolve-se os Operadores aritméticos da esquerda para direita, nesse caso a divisão)
// B) 5 + 4 = 9 (Como é da direita para esquerda, depois vem a soma)
// C) 9 > 8 = True (E agora o Operador de comparação)
// D) 5 * 2 = 10 (Outro lado da conta, primeiros os Operadores aritméticos, neste caso a multiplicação)
// E) 10 === 10 = True (depois o operador de comparação)
// F) True && True = True (e por último o operador lógico)
// Resultado = True (Resultado é True, pois está sendo utilizado o operador lógico &&(e) e ambas as condições retornam true)

let operacao3 = 4 + 10 / 2 > 8 && 5 * 2 === 10
alert(`O resultado de 4 + 10 / 2 > 8 && 5 * 2 === 10 é: ${operacao3}`)

//------------------------------------------------------------------------------------------------------------------------------------

// Operação 4
// 3 + 4 * 2 ** 2
// A) 2 ** 2 = 4 (Neste caso primeiro realiza-se a exponenciação)
// B) 4 * 4 = 16 (Em segundo a multiplicação)
// C) 16 + 3 = 19 (E depois a soma)
// D) Resultado = 19

let operacao4 = 3 + 4 * 2 ** 2
alert(`O resultado de 3 + 4 * 2 ** 2 é: ${operacao4}`)