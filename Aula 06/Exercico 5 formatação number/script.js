let number1 = 1543.5

alert(`O número é: ${number1}`)
alert(`O numero convertido em duas casas decimais é: ${number1.toFixed(2)}`)
alert(`O número convertido em duas casas decimais e alterado o "." para "," é: ${number1.toFixed(2).replace('.',',')}`)
alert(`O número alterado para valor monetário brasileiro é: ${number1.toLocaleString('pt-BR', {style: "currency", currency: 'BRL'})}`)


// -------------- Formatando Number ------------------------------------------------
// numero1.toFixed(2) = Realiza a conversão do valor em duas casas decimais (2)
// numero1.toFixed(2).replace('.', ',') = Faz a alteração do valor em duas casas decimais e converte o "." em ","
// numero1.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'}) = Faz a alteração do numero em valor monetário brasileiro (se fizer a alteração do BRL para USD já faz a alteração para outra moeda)