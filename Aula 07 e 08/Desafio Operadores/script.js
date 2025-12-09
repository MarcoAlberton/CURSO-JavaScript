let nome = prompt("Informe o seu nome: ") // prompt exibe um caixa aonde o usuário pode responder a pergunta exibida
let idade = Number(prompt("Informe a sua idade: ")) // prompt exibe um caixa aonde o usuário pode responder a pergunta exibida e Number serve para transforma o resultado recebido no prompt que é uma String em Number

let verifica = (idade >=18)? `${nome} é maior de idade` : `${nome} é menor de idade`
// Utilizado o operador ternário para comparar a idade informada pelo usuário com a condição imposta (>=18). Se for true retorna (O nome que o úsuario informou e diz que é maior de idade) caso seja false (Também exibe o nome informado pelo usuário, porém informa que é menor de idade)
alert(verifica)