// 'Do' significa (faça) é utilizado quando se quer executar um bloco de comando primeiro e depois testar a condição
// utiliza-se da seguinte forma

// do{
//   
//  Bloco de comando
//
//  } while(condição)

// Primeiro executa o bloco e depois testa a repetição


let contador = 1

do{
    console.log(`Passo ${contador}`)
    contador++
} while (contador<=5)