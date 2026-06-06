const API_URL = "http://localhost:3000/cursos";

async function fetchItems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Falha ao buscar os cursos");
  }
  return response.json();
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "course-card";

  card.innerHTML = `
    <div class="card-media">
      <img src="${item.imagem}" alt="${item.nome}" loading="lazy">
      ${item.destaque ? '<span class="card-flag">Destaque</span>' : ""}
    </div>
    <div class="card-body">
      <span class="card-category">${item.categoria}</span>
      <h3 class="card-title">${item.nome}</h3>
      <p class="card-text">${item.descricaoCurta}</p>
      <div class="card-footer">
        <span class="card-price">R$ ${item.valor}<small>/mês</small></span>
        <a class="card-link" href="details.html?id=${item.id}">Ver detalhes</a>
      </div>
    </div>
  `;

  return card;
}

function renderCards(items) {
  const list = document.getElementById("course-list");
  const count = document.getElementById("course-count");
  list.innerHTML = "";

  items.forEach(item => {
    list.appendChild(createCard(item));
  });

  count.textContent = `${items.length} cursos disponíveis`;
}

function showFeedback(message) {
  const feedback = document.getElementById("feedback-state");
  feedback.textContent = message;
  feedback.hidden = false;
}

async function init() {
  try {
    const items = await fetchItems();
    renderCards(items);
  } catch (error) {
    showFeedback("Não foi possível carregar os cursos. Verifique se o JSON Server está rodando na porta 3000.");
  }
}

init();