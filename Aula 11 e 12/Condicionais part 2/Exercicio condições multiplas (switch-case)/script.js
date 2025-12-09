// Condição multipla 
// Comando switch(expressão){
// case valor 1
// case valor 2
// case valor 3
// default
//   }
// todo case precisa utilizar um brake ao final, pois se não o codigo não para de ser executado


let agora = new Date()
let diaSem = agora.getDay()

switch(diaSem){
    case 0:
        console.log('Domingo')
        break
    case 1:
        console.log('segunda')
        break
    case 2: 
        console.log('terça')
        break
    case 3: 
        console.log('quarta')
        break
    case 4: 
        console.log('quinta')
        break
    case 5:
        console.log('sexta')
        break
    case 6:
        console.log('sabado')
        break
    case 7:
        console.log("[Erro] Valor inválido")
}
