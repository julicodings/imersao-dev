let cardContainer = document.querySelector("main");
let dados = [];
let campoBusca = document.querySelector("#campo-busca");

// Adiciona um listener para quando o DOM estiver completamente carregado
document.addEventListener("DOMContentLoaded", () => {
    carregarDados();
    campoBusca.addEventListener("input", () => buscar(campoBusca.value));
});

async function carregarDados() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Renderiza todos os cards inicialmente
    } catch (error) {
        console.error("Erro ao buscar os dados:", error);
    }
}

function renderizarCards(linguagens) {
    // Limpa os cards existentes antes de renderizar novos
    cardContainer.innerHTML = "";
    for (let dado of linguagens) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba Mais</a>`
        cardContainer.appendChild(article);
    }
}

function buscar(termo) {
    const termoBusca = termo.toLowerCase();
    const resultadoBusca = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) || // Busca pelo nome
        dado.descricao.toLowerCase().includes(termoBusca) || // Busca na descrição
        dado.data_criacao.includes(termoBusca) || // Busca pelo ano de criação
        dado.tags.some(tag => tag.toLowerCase().includes(termoBusca)) // Busca nas tags
    );
    renderizarCards(resultadoBusca);
}