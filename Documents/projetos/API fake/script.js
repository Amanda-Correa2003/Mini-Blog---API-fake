const postsContainer = document.getElementById("posts-container");

// Nosso conteúdo em português
const postsFake = [
  {
    id: 1,
    title: "Cappuccino Caseiro Rápido ☕ ",
    body: "Misture 2 colheres de sopa de café solúvel, 1 colher de sopa de cacau em pó e 1 colher de sopa de açucar. Adicione 200ml de leite quente e bata bem para espumar. Espero que aproveitem o café!"
  },
  {
    id: 2,
    title: "Dica de Delineado: O truque da fita 🖋",
    body: "Quer um delineado gatinho perfeito? Coloque um pedaço de fita adesiva no canto do olho, direcionando-o para a ponta da sobrancelha, e use como guia para traçar o seu delineador sem erros."
  },
  {
    id: 3,
    title: "Tecnologia para estudos 💻",
    body: "Utilize aplicativos de flashcards, como o Anki, para aplicar a repetição espaçada. Essa técnica ajuda a memorizar conteúdos complexos de forma muito mais eficiente e duradoura. Bons estudos!!!!!"
  },
  {
    id: 4,
    title: "Cuidados com o Pet 🐶",
    body: "Pets precisam de estímulos mentais e de exercícios físicos. Tente esconder petiscos pela casa ou usar brinquedos de lógica; isso reduz drasticamente a ansiedade e o comportamento destrutivo quando estão sozinhos."
  },
  {
    id: 5,
    title: "Protetor solar todo dia? ☀",
    body: "O foco da proteção deve ser a radiação solar real que entra pela janela durante o dia, pois a luz visível pode, sim, causar manchas a longo prazo. Em ambientes fechados, sem incidência de sol, o filtro é opcional. O mais importante é garantir a proteção quando houver exposição direta à luz do dia e focar em uma boa limpeza de pele antes de dormir."
  },
  {
    id: 6,
    title: "Técnica de desenho 🎨",
    body: "O truque profissional é simplificar qualquer objeto em formas geométricas básicas, como cubos, esferas e cilindros. Ao construir seu esboço dessa forma, você garante a proporção e a perspectiva corretas antes de passar para o acabamento. Lembre-se: o detalhamento é apenas a camada final de um desenho que já precisa ter uma estrutura sólida."
  }
];

// Renderizar posts na tela
function renderPosts() {
  postsFake.forEach(post => {
    const postEl = document.createElement("div");
    postEl.classList.add("post");

    postEl.innerHTML = `
      <h2>${post.title}</h2>
      <p>${post.body}</p>
      <button onclick="loadComments(${post.id}, this)">Ver comentários</button>
      <div class="comments"></div>
    `;

    postsContainer.appendChild(postEl);
  });
}

// Buscar comentários simulados (só pra exemplo)
function loadComments(postId, buttonEl) {
  const commentsContainer = buttonEl.nextElementSibling;

  // Evitar repetir comentários
  if (commentsContainer.innerHTML.trim() !== "") {
    commentsContainer.innerHTML = "";
    buttonEl.textContent = "Ver comentários";
    return;
  }

  // Simulação de comentários em português
  const fakeComments = [
    { email: "lunaluna@email.com", body: "Sua públicação foi muito útil pra mim." },
    { email: "mariasol@email.com", body: "Isso vai me ajudar muito, obrigadaaaa." },
    { email: "anaju@email.com", body: "Amo esse tipo de conteúdo." }
  ];

  commentsContainer.innerHTML = fakeComments
    .map(c => `<p><strong>${c.email}:</strong> ${c.body}</p>`)
    .join("");

  buttonEl.textContent = "Ocultar comentários";
}

renderPosts();
