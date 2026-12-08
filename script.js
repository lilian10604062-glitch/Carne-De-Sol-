document.addEventListener("DOMContentLoaded", () => {
  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("nav a").forEach(link => {
    const destino = link.getAttribute("href");

    if (destino === paginaAtual) {
      link.classList.add("ativo");
    }
  });
});