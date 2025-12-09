const pessoa = { // Cria um variável com o objeto pessoa contendo as propriedades nome, idade e cidade
    nome:'Marco',
    idade: 24,
    cidade: 'Dois Vizinhos'
}

console.log(pessoa) // Exibe o objeto pessoa e as propriedades originais
console.log(pessoa.nome) // Acessa o valor da propriedade (nome) e exibe o valor armazenado
pessoa.idade = 15 // Faz a alteração do valor armazenado na propriedade (idade) para 15
pessoa.profissão = 'Estudante' // Adiciona uma nova propriedade (Profissão) com o valor 'Estudante'
delete pessoa.cidade // Remove a propriedade cidade do objeto pessoa

console.log(pessoa) // Exibe o objeto pessoa e as propriedades com as alterações realizadas




