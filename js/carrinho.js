// Função que soma todos os itens do localStorage e coloca no badge
function atualizarContadorHeader() {
    let carrinho = JSON.parse(localStorage.getItem("carrinho") || "{}");
    let totalItens = Object.values(carrinho).reduce((soma, qtd) => soma + qtd, 0);

    // Procura todos os badges possíveis no topo das páginas
    const badges = document.querySelectorAll("#badgeQtd, #contador-carrinho, .navbar .badge");
    badges.forEach(badge => {
        badge.textContent = totalItens;
    });
}

// Função executada ao clicar no botão 'Comprar'
function adicionarCarrinho(id) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho") || "{}");

    // Soma +1 no item
    carrinho[id] = (carrinho[id] || 0) + 1;

    // Salva no localStorage
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    // Atualiza a tela imediatamente
    atualizarContadorHeader();

    // Exibe o aviso do Toast (se existir na página)
    const toastEl = document.getElementById("meuToast");
    if (toastEl && window.bootstrap) {
        const toast = bootstrap.Toast.getOrCreateInstance(toastEl);
        toast.show();
    }
}

// Garante que o número seja atualizado logo que a página terminar de carregar
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", atualizarContadorHeader);
} else {
    atualizarContadorHeader();
}
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))