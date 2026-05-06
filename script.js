const grid = document.querySelector(".grid"); 
let allProducts = [];

// ======================
// CARRINHO (ÚNICO)
// ======================
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function adicionarCarrinho(produto) {
  const item = carrinho.find(p => p.id === produto.id);

  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({
      id: produto.id,
      nome: produto.nome,
      preco: Number(produto.preco),
      imagem: produto.imagem,
      quantidade: 1
    });
  }

  salvarCarrinho();
}

// ======================
// FORMATAR CATEGORIA
// ======================
function formatCategoria(cat) {
  const map = {
    capinhas: "Capinhas",
    audio: "Áudio",
    carregadores: "Carregadores",
    protecao: "Proteção"
  };

  return map[cat] || cat;
}

// ======================
// BUSCAR PRODUTOS
// ======================
async function loadProducts() {
  try {
    // ✔ CORREÇÃO PRINCIPAL: caminho mais seguro no GitHub Pages
    const res = await fetch("dbTeste.json");

    if (!res.ok) {
      throw new Error("Erro ao carregar dbTeste.json (arquivo não encontrado)");
    }

    const data = await res.json();

    allProducts = data.produtos;
    renderProducts(allProducts);

  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
  }
}

// ======================
// RENDER PRODUTOS
// ======================
function renderProducts(products) {
  if (!grid) return;

  grid.classList.remove("filtered");
  grid.innerHTML = "";

  products.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${prod.imagem}" alt="${prod.nome}">
      <span class="tag">${formatCategoria(prod.categoria)}</span>
      <h3>${prod.nome}</h3>
      <strong>R$ ${Number(prod.preco).toFixed(2)}</strong>
      <button class="btn-add">🛒</button>
    `;

    const btn = card.querySelector(".btn-add");

    btn.addEventListener("click", () => {
      adicionarCarrinho(prod);

      btn.innerText = "✔";
      setTimeout(() => btn.innerText = "🛒", 600);
    });

    grid.appendChild(card);
  });
}

// ======================
// FILTROS
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filters button");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

      document.querySelector(".filters .active")
        ?.classList.remove("active");

      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      if (filter === "all") {
        renderProducts(allProducts);
      } else {
        const filtered = allProducts.filter(
          item => item.categoria === filter
        );

        grid.classList.add("filtered");
        renderProducts(filtered);
      }
    });
  });
});

// scroll botão
document.getElementById("btnProdutos")
?.addEventListener("click", () => {
  document.getElementById("produtos")
    ?.scrollIntoView({ behavior: "smooth" });
});

// INIT
loadProducts();