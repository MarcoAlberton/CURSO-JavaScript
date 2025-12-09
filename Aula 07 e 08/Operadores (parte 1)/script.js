let a = 5 + 3
alert(`O resultado de 5 + 3 é: ${a}`)

let b = a % 5
alert(`O resultado da ${a} % 5 é: ${b}`)

let c = 5*b**2
alert(`O resultado de 5 * ${b} ** 2 é: ${c}`)

let d = 10-a/2
alert(`O resultado de 10 - ${a} / 2 é: ${d}`)

let e = 6*2/d
alert(`O resultado de 6 * 2 / ${d} é: ${e}`)

let f = b%e+4/e
alert(`O resultado de ${b} % ${e} + 4 / ${e} é: ${f}`)




let n = 3 // Atribuição simples

// Auto-atribuição
n=n+4 // Nesse caso o n que vale 3, somou com o + 4 e virou o valor 7 visto que foi dito que n seria = ao resultado da operação n(3) + 4
n=n-5 // n assume o valor 2
n=n*4 // n assume o valor 8
n=n/2 // n assume o valor 4
n=n**2 // n assume o valor 16
n=n%5 // n assume o valor 1
alert(n)

// Auto-atribuição de maneira incurtada
// n+=4 (Somente funciona se ele receber ele mesmo(n nesse caso) + outro valor)

// Operador de incremento
// n++ (faz a soma de +1 no valor de n)
// n-- (faz a soma de -1 no valor de n)