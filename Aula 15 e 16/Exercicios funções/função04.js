function fatorial(number){
    let fat = 1
    for(let contador = number; contador > 1; contador--){
        fat *= contador
    }
    return fat
}

console.log(fatorial(5))