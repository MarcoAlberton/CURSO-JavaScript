//Primeiro exercicio
//Atribuição de variáveis
const idade = 20
const temCarteira = true
const temCarro = false


// faz a comparação com as condições impostas, se ambas(idade, temCarteira e temCarro) se adequarem as condições retorna('Pode dirigir') se for falso retorna ('Não pode dirigir'). Como foi utilizado o operador lógio &&(e) todas as condições precisam ser verdadeiras
if(idade>=18 && temCarteira === true && temCarro === false){
    alert('Pode dirigir')
} else {
    alert('Não pode dirigir')
}

//------------------------------------------------------------------------------------------------------------------------------------
//Segundo exercicio
//Atribuição de variável
const numero = 15

let comparação = 15 > 10 && 15 < 20 
// Nesse caso o operador lógico &&(e) faz a comparação entre o resultado da primeira operação (15 > 10) que retorna true; Com a segunda operação (15 < 20) que também retorna true. Como ambas as condições são verdadeiras então o resultado da comparação é true.

// Se em algumas dessa operações retorna-se false o resultado da comparação seria false, visto que uma das condições não se cumpriu  
alert(comparação)

let comparaçãoIgual = 15 > 10 || 15 === 30
// Nesse caso o operador lógico ||(ou) faz a comparação entre o resultado da primeira operação (15 > 10) que retorna true; Com a segunda operação (15 === 30) que retorna false. Como uma das condições retornou true então o resultado da comparação é true

// Para que o resultado da comparação utilizando o operador ||(e) seja true, necessita que somente uma das condições seja true
alert(comparaçãoIgual)