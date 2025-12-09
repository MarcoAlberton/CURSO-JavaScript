let pessoa = { // Cria um objeto contendo nome, idade e cidade
    nome: 'Marco',
    idade: 24,
    cidade: 'Dois Vizinhos'
}

for(let pessoas in pessoa){
    console.log(`${pessoas}: ${pessoa[pessoas]}`) // Exibe os elementos do objeto através de um loop
}