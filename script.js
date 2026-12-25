// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
  navLinks.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

// Ano atual no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Envio do formulário para o WhatsApp
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const WHATSAPP_NUMBER = "5569993663808";

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const perfil = document.getElementById("perfil").value.trim();
  const formato = document.getElementById("formato").value.trim();
  const objetivo = document.getElementById("objetivo").value.trim();

  if (!nome || !perfil || !formato || !objetivo) {
    formFeedback.style.color = "#fca5a5";
    formFeedback.textContent = "Por favor, preencha todos os campos.";
    return;
  }

  const texto = [
    `Olá! Vim pelo site da DevNave e gostaria de trocar uma ideia.`,
    `Nome: ${nome}`,
    `Contexto: ${perfil}`,
    `Caminho imaginado: ${formato}`,
    `Resultado desejado: ${objetivo}`
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

  formFeedback.style.color = "#86efac";
  formFeedback.textContent = "Abrindo o WhatsApp com a sua mensagem...";
  window.open(url, "_blank", "noopener");
  contactForm.reset();
});

// Fundo estrelado animado em canvas
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

let stars = [];
const numStars = 140;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createStars() {
  stars = [];
  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.6 + 0.3,
      speed: Math.random() * 0.35 + 0.08,
      opacity: Math.random() * 0.8 + 0.2
    });
  }
}

function drawStars(animate) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(226, 232, 240, ${star.opacity})`;
    ctx.fill();

    if (animate) {
      star.y += star.speed;
      if (star.y > canvas.height) {
        star.y = 0;
        star.x = Math.random() * canvas.width;
      }
    }
  }
}

function animateStars() {
  const shouldAnimate = !reducedMotionQuery.matches;
  drawStars(shouldAnimate);
  if (shouldAnimate) {
    requestAnimationFrame(animateStars);
  }
}

resizeCanvas();
createStars();
animateStars();

window.addEventListener("resize", () => {
  resizeCanvas();
  createStars();
  if (reducedMotionQuery.matches) {
    drawStars(false);
  }
});

reducedMotionQuery.addEventListener("change", () => {
  animateStars();
});