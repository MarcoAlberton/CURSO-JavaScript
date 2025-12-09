let login = prompt('Digite o Login: ')
let senha = prompt('Digite a senha: ')
let res = document.getElementById('resultado')

if(login === 'admin' && senha === '1234'){
    res.innerHTML = 'Login bem sucedido'
} else{
    res.innerHTML = 'Login ou senha invalidos, tente novamente!'
}