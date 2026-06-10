const botoes = document.querySelectorAll(".etapa-titulo");
const checks = document.querySelectorAll("input[type='checkbox']");
const progressoTexto = document.getElementById("progressoTexto");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    const conteudo = botao.nextElementSibling;
    conteudo.classList.toggle("ativo");
  });
});

function atualizarProgresso() {
  const total = checks.length;
  const marcados = document.querySelectorAll("input[type='checkbox']:checked").length;

  progressoTexto.innerText = `${marcados}/${total} etapas concluídas`;
}

checks.forEach(check => {
  check.addEventListener("change", atualizarProgresso);
});

atualizarProgresso();