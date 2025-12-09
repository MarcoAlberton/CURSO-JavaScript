

let resto = 27 % 4 // faz o calculo do resto da divisão de 27/4
alert(resto)


//------------------------------------------------------------------------------------------------------------------------------------
let verifica = 5=="5" // faz a comparação entre os valores retornando o resultado true, visto que ambos possuem o valor 5 embora sejam de tipos diferentes 
alert(verifica)

let verifica2 = 5==='5' // faz a comparação entre os valores e os tipos, retornando o resultado false, visto que muito embora os valores sejam iguais, os tipos são diferentes, sendo 5 um number e '5' uma string 
alert(verifica2)


//------------------------------------------------------------------------------------------------------------------------------------
let nota = 7
let mensagem = (nota >=7)? "Aprovado" : "Reprovado" // Operador ternário (forma reduzida de if/else). Se a condição for verdadeira exibe a primeira mensagem antes dos :, caso seja false exibe a segunda mensagem 
alert(mensagem)


//------------------------------------------------------------------------------------------------------------------------------------
let idade = 17

if (idade>= 18){
    alert("Pode dirigir")
} else {
    alert("Não pode dirigir")
}

// Operador lógico, baseado na condição imposta se a mesma for verdadeira exibe o resultado de "if", caso seja falsa exibe o resultado de "else"