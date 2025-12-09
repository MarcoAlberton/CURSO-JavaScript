let hora = new Date()
let horaAgora = hora.getHours()
let res = document.getElementById('resultado')

if(horaAgora >=6 && horaAgora <= 12){
    res.innerHTML = `Bom dia! Agora são ${horaAgora} Horas`
} else if(horaAgora > 12 && horaAgora < 18){
    res.innerHTML =`Boa tarde! Agora são ${horaAgora} Horas`
}else{
    res.innerHTML =`Boa noite! Agora são ${horaAgora} Horas`
}
