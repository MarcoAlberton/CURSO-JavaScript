let fundo = document.querySelector('body')
let escuro = document.getElementById("dark")
let claro = document.getElementById("titulo")

dark.addEventListener("click", () =>{
    fundo.style.backgroundColor = "black"
    fundo.style.color = "white"
    claro.textContent = "Modo escuro"
})