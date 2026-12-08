
document.addEventListener("DOMContentLoaded", () => {
  // Menu para celular
  const botaoMenu = document.querySelector(".menu-btn");
  const navegacao = document.querySelector("nav");

  if (botaoMenu && navegacao) {
    botaoMenu.addEventListener("click", () => {
      const aberto = navegacao.classList.toggle("aberto");

      botaoMenu.setAttribute("aria-expanded", aberto);
      botaoMenu.textContent = aberto ? "✕" : "☰";
    });

    navegacao.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navegacao.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.textContent = "☰";
      });
    });
  }

  // Atualiza automaticamente o ano do rodapé
  document.querySelectorAll(".copyright").forEach(rodape => {
    rodape.textContent = rodape.textContent.replace(
      /© \d{4}/,
      `© ${new Date().getFullYear()}`
    );
  });

  // Identifica a página atual no menu
  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("nav a").forEach(link => {
    const destino = link.getAttribute("href");

    if (destino === paginaAtual) {
      link.classList.add("ativo");
    }
  });
});
