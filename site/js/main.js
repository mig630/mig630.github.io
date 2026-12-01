// ---------- Tema claro / escuro ----------
const html = document.documentElement;
const temaBtn = document.getElementById("temaBtn");

function aplicarTema(tema) {
  html.dataset.tema = tema;
  document.querySelector('meta[name="theme-color"]').content = tema === "claro" ? "#f3faf6" : "#0b1210";
}

// lembra a escolha do visitante (se o navegador permitir)
try {
  const salvo = localStorage.getItem("tema");
  if (salvo === "claro" || salvo === "escuro") aplicarTema(salvo);
} catch (e) { /* sem localStorage: fica no tema escuro */ }

temaBtn.addEventListener("click", () => {
  const novo = html.dataset.tema === "escuro" ? "claro" : "escuro";
  aplicarTema(novo);
  try { localStorage.setItem("tema", novo); } catch (e) { /* ignora */ }
});

// ---------- Menu ----------
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBtn.setAttribute("aria-expanded", aberto);
});

// fecha o menu ao clicar num link
menu.addEventListener("click", e => {
  if (e.target.tagName === "A") {
    menu.classList.remove("aberto");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});
