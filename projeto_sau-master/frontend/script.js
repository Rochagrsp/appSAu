const tutoriais = [
  {
    id: 1,
    titulo: "Erro Siafi",
    categoria: "SIGADAER",
    descricao: "Tutorial de acesso ao sistema",
    pdf: "pdfs/Tutorial_Siafi_erro_no_Download.pdf"
  },
  {
    id: 2,
    titulo: "Mapeamento de Pasta (Win 11)",
    categoria: "Pasta de Rede",
    descricao: "Como mapear pasta no Windows 11",
    pdf: "pdfs/mapeamento_win11.pdf"
  },
  {
    id: 3,
    titulo: "Mapeamento de Pasta (Win 10)",
    categoria: "Pasta de Rede",
    descricao: "Como mapear pasta no Windows 10",
    pdf: "pdfs/mapeamento_win10.pdf"
  },
  {
    id: 4,
    titulo: "Configurar Java",
    categoria: "Java",
    descricao: "Como configurar Java",
    pdf: "pdfs/tutorial_java_excecoes.pdf"
  },
  {
    id: 5,
    titulo: "Windows Update",
    categoria: "Windows",
    descricao: "Corrigir erro de download",
    pdf: "pdfs/windows_update.pdf"
  },
  {
    id: 6,
    titulo: "Token GDS",
    categoria: "Token",
    descricao: "Configuração do Token",
    pdf: "pdfs/token_gds.pdf"
  },
  {
    id: 7,
    titulo: "Proxy",
    categoria: "Proxy",
    descricao: "Configuração do Proxy",
    pdf:"pdfs/proxy.pdf"

  },
  {
  id: 8,
  titulo: "Checklist - Configuração de PC",
  categoria: "Check-in",
  descricao: "Passo a passo para configurar um computador do zero",
  pdf: "checkin.html"
}
];

document.getElementById("contador").innerText =
  `${tutoriais.length} tutoriais disponíveis`;

const listaTutoriais = document.getElementById("tutoriais");
const busca = document.getElementById("pesquisa");

function mostrarTutoriais(lista) {
  listaTutoriais.innerHTML = "";

  document.getElementById("contador").innerText =
    `${lista.length} tutoriais disponíveis`;

  lista.forEach(tutorial => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
  <span class="categoria">${tutorial.categoria}</span>
  <h2>${tutorial.titulo}</h2>
  <p>${tutorial.descricao}</p>
  <a class="btn" href="tutorial.html?id=${tutorial.id}">
     Abrir Tutorial
  </a>
`;

    listaTutoriais.appendChild(card);
  });
}

mostrarTutoriais(tutoriais);

busca.addEventListener("input", () => {
  const texto = busca.value.toLowerCase();

  const filtrados = tutoriais.filter(tutorial =>
    tutorial.titulo.toLowerCase().includes(texto) ||
    tutorial.categoria.toLowerCase().includes(texto) ||
    tutorial.descricao.toLowerCase().includes(texto)
  );

  mostrarTutoriais(filtrados);
});