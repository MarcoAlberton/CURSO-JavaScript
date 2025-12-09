let contador = 1 // Iniciliza a variável contado com 1 para realizar a incrementação
let numero = 0 // Inicializa a variável número com 0 para que seja possivel realizar a soma

while(contador<=5){
    numero = contador + numero // Faz a soma do número a cada repetição
    contador++ // Realiza a incrementação para que não gere um loop infinito
}

console.log(`A soma total é ${numero}`) //Exibe o resultado da soma no console ao final da repetição