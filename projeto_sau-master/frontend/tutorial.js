async function carregarTutorial() {
    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    const resposta = await fetch(`http://127.0.0.1:8000/tutoriais/${id}`);
    const tutorial = await resposta.json();

    document.getElementById("titulo").innerText = tutorial.titulo;
    document.getElementById("categoria").innerHTML = `<strong>Categoria:</strong> ${tutorial.categoria}`;
    document.getElementById("descricao").innerText = tutorial.descricao;
    document.getElementById("pdfViewer").src = `http://127.0.0.1:8000/${tutorial.pdf}`;
    document.getElementById("botaoPdf").href = `http://127.0.0.1:8000/${tutorial.pdf}`;
}
    carregarTutorial();