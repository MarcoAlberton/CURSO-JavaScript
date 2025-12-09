// Primeiro exercicio
// Atribuição de variável
let nota = 7

// Operador ternário seria a versão do if/else.
// Tem sem uma condição (nota>=6) ? Condição caso seja verdadeiro('Aprovado') : Condição caso seja falso('reprovado')
let mensagem = (nota>= 6)? 'Aprovado' : 'Reprovado'
alert(`Você foi ${mensagem}`)

//------------------------------------------------------------------------------------------------------------------------------------
//Segundo exercicio
//Typeof
//Atribuição de variável
const texto = 'Olá, Mundo!'

alert(typeof texto) // Utiliza-se o typeof para que o JS exiba o tipo (String, number, object...). Neste caso retorna string

//------------------------------------------------------------------------------------------------------------------------------------
//Terceiro exercicio
//instaceof
//Atribuição de variável
const numeros = [1,2,3]

alert(numeros instanceof Array) // Utiliza-se o instaceof Array para fazer a verificação se a variável é uma Array, nesse caso retornando true
