const grid = document.querySelector(".grid");

// ======================
// CARREGAR PRODUTOS DA API
// ======================
async function carregarProdutos() {
  try {
    const res = await fetch("http://localhost:3000/produtos");
    const produtos = await res.json();

    renderProdutos(produtos);

  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
  }
}

// ======================
// RENDERIZAR PRODUTOS
// ======================
function renderProdutos(produtos) {
  if (!grid) return;

  grid.innerHTML = "";

  produtos.forEach(produto => {

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <span class="tag">${produto.categoria}</span>
      <h3>${produto.nome}</h3>
      <strong>R$ ${Number(produto.preco).toFixed(2)}</strong>
      <button class="btn-carrinho">🛒</button>
    `;

    const btn = card.querySelector(".btn-carrinho");

    btn.addEventListener("click", () => {

      // chama função GLOBAL do carrinho.js
      if (window.adicionarCarrinho) {
        window.adicionarCarrinho(produto);
      } else {
        console.error("Carrinho não carregado");
      }

      // feedback visual simples (UX)
      btn.innerText = "✔";
      btn.style.transform = "scale(1.1)";

      setTimeout(() => {
        btn.innerText = "🛒";
        btn.style.transform = "scale(1)";
      }, 400);

    });

    grid.appendChild(card);
  });
}

// ======================
// BOTÃO HERO (scroll)
// ======================
document.getElementById("btnProdutos")
?.addEventListener("click", () => {
  document.getElementById("produtos")
    ?.scrollIntoView({ behavior: "smooth" });
});

// ======================
// INIT
// ======================
carregarProdutos();