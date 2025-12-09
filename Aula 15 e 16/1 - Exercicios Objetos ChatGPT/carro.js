const carro = {
    marca: 'Chevrolet',
    modelo: 'Onix',
    Ano: 2024
}

for(let marca in carro){ // Forma utilizada para exibir os valores que estão armazenados dentro das propriedades do objeto
    console.log(`${carro[marca]}`)
}