// Selecionar o botão
const botao = document.getElementById("criar");

// Selecionar a div onde os parágrafos serão inseridos
const conteudo = document.getElementById("conteudo");

// Adicionar evento de clique
botao.addEventListener("click", function () {

    // 1. Criar um novo elemento <p>
    const novoParagrafo = document.createElement("p");

    // 2. Adicionar o texto dentro do <p>
    novoParagrafo.textContent = "Parágrafo criado pelo JavaScript";

    // 3. Inserir o parágrafo dentro da div #conteudo
    conteudo.appendChild(novoParagrafo);
});