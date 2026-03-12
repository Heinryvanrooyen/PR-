document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav a");
  const current = location.pathname.split("/").pop() || "index.html";
  links.forEach(link => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('visible');
      menuToggle.classList.toggle('open');
    });
    links.forEach(link => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('visible')) {
          nav.classList.remove('visible');
        }
      });
    });
  }
});
