let hora = new Date()
let horaAgora = hora.getHours()

if(horaAgora >=12 && horaAgora <=17){
    console.log(`Boa tarde! Agora são exatamente ${horaAgora}`)
} else if (horaAgora > 17 && horaAgora <=23){
    console.log(`Boa noite! Agora é exatamente ${horaAgora}`)
} else if (horaAgora >= 0 && horaAgora <=6){
    console.log(`Boa madrugada! Agora é exatamente ${horaAgora}`)
} else{
    console.log(`Bom dia! Agora é exatamente ${horaAgora}`)
}


