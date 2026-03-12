document.addEventListener("DOMContentLoaded", () => {
  const botaoTopo = document.getElementById("topo");

  botaoTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const links = document.querySelectorAll("nav a[href^='#']");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.getAttribute("href");
      const alvo = document.querySelector(id);
      if (alvo) {
        alvo.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
