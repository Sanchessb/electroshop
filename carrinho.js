let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// ======================
// SALVAR
// ======================
function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// ======================
// RENDER CARRINHO
// ======================
function renderCarrinho() {
  const container = document.querySelector(".carrinho");
  const totalEl = document.getElementById("total");

  if (!container || !totalEl) return;

  container.innerHTML = "";

  let total = 0;

  // vazio
  if (carrinho.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <h3>🛒 Seu carrinho está vazio</h3>
        <p>Adicione produtos para continuar a compra</p>
      </div>
    `;
    totalEl.innerText = "Total: R$ 0,00";
    return;
  }

  // itens
  carrinho.forEach((item, index) => {

    if (!item.quantidade) item.quantidade = 1;

    total += item.preco * item.quantidade;

    const div = document.createElement("div");
    div.classList.add("card-carrinho");

    div.innerHTML = `
      <div>
        <h3>${item.nome}</h3>
        <p>R$ ${Number(item.preco).toFixed(2)}</p>
      </div>

      <div class="qty">
        <button onclick="diminuir(${index})">-</button>
        <span>${item.quantidade}</span>
        <button onclick="aumentar(${index})">+</button>
      </div>

      <button class="remover" onclick="remover(${index})">🗑</button>
    `;

    container.appendChild(div);
  });

  totalEl.innerText = `Total: R$ ${total.toFixed(2)}`;
}

// ======================
// AUMENTAR
// ======================
function aumentar(index) {
  carrinho[index].quantidade++;
  salvarCarrinho();
  renderCarrinho();
}

// ======================
// DIMINUIR
// ======================
function diminuir(index) {
  if (carrinho[index].quantidade > 1) {
    carrinho[index].quantidade--;
  } else {
    carrinho.splice(index, 1);
  }

  salvarCarrinho();
  renderCarrinho();
}

// ======================
// REMOVER
// ======================
function remover(index) {
  carrinho.splice(index, 1);
  salvarCarrinho();
  renderCarrinho();
}

// ======================
// FINALIZAR COMPRA
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("checkoutBtn");

  if (btn) {
    btn.addEventListener("click", () => {

      if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
      }

      carrinho = [];
      salvarCarrinho();
      renderCarrinho();

      alert("Compra finalizada 🎉");
    });
  }

  renderCarrinho();
});