const links = document.querySelectorAll("a");
const ano = document.querySelector("#ano");
const anoAtual = new Date().getFullYear();
ano.innerText = anoAtual;

function handleClick(e) {
  const url = e.target.href;
  e.preventDefault();
  buscarPagina(url);
  window.history.pushState(null, null, url);
}

async function buscarPagina(url) {
  const pageResponse = await fetch(url);
  const pageText = await pageResponse.text();

  trocarConteudo(pageText);
}

function trocarConteudo(novoTexto) {
  const novoHtml = document.createElement("div");
  novoHtml.innerHTML = novoTexto;

  const conteudoAntigo = document.querySelector(".conteudo");
  const conteudoNovo = novoHtml.querySelector(".conteudo");
  conteudoAntigo.innerHTML = conteudoNovo.innerHTML;

  document.title = novoHtml.querySelector("title").innerText;
}

window.addEventListener("popstate", () => {
  buscarPagina(window.location.href);
});

links.forEach((link) => {
  link.addEventListener("click", handleClick);
});
