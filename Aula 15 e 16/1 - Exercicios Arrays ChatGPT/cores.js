let cores = ['Azul', 'Rosa', 'Verde'] // Cria um Array com os valores informados
console.log(cores) // Exibe o Array original 
cores.push('Laranja') // Adiciona um novo elemento com o valor 'Laranja' no final do Array
cores.shift() // Remove o primeiro elemento do Array
cores[3] = 'Marrom' // Adiciona um novo elemente com o valor 'Marrom' passando nesse caso a vaga [3]
console.log(cores) // Exibe o Array com as modificações realizadas


for(let pos in cores){ // Forma simplificada de criar um loop e percorrer os elementos de um array
    console.log(`A posição ${pos} possui a cor ${cores[pos]}`)
}

