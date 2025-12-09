// 'for' significa para
// Utiliza-se da seguinte forma:
// for(inicio; teste; incremento){
//
//  Bloco de comando
//
//
// }

let numero = 5
let resultado = 0

//  (Inicio          ;    teste     ; incremento)
for (let contador = 1; contador <=10; contador++){
    resultado = numero*contador
    console.log(`${numero} x ${contador} = ${resultado}`)
}