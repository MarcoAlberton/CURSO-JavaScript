let number = [1,5,3,2,11,8]


for(let pos in number){ // Maneira mais simplificada de exibir todos os valores de um array
    console.log(`A posição ${pos} possui o valor ${number[pos]}`)
}


// Utilizado para pedir ao JS se dentro da Array possui o valor informado, caso ele encontre ele informa em qual posição esta armazenado, caso não encontre retorna o valor -1
number.indexOf(10)

let pos = number.indexOf(11)
console.log(`O valor 11 esta na posição ${pos}`)