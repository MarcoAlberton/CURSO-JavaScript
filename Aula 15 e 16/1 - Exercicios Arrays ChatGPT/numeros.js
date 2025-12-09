const numeros = [1,5,10,9,7] // Cria uma variável com um Array contendo valores numericos

console.log(numeros[2]) // Exibe no console o número presente na posição 2

for(let pos in numeros){ // Forma simplificada de percorrer o Array e exibir os valores no console
    console.log(`O numero presente na posição ${pos} é o ${numeros[pos]}`)
}

console.log(`O Array numeros possui ${numeros.length} elementos`) // .length exibe a quantidade de elementos o array possui