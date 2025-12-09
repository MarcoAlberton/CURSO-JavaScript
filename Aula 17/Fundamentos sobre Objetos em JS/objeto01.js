let amigo ={
    nome: 'José',
    Sexo: 'M',
    peso: 85.4,
    engordar(p=0){ // Cria uma função dentro do objeto amigo
        console.log('Engordou')
        this.peso += p // Atribui ao elemento peso do objeto o valor informado no p
}}

amigo.engordar(2) // Atribui 2 ao parametro p
console.log(`${amigo.nome} pesa ${amigo.peso}Kg`)