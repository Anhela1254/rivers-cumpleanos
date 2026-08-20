// Cuenta regresiva al 20 de agosto de 2026 según la zona horaria del visitante.
const countdown = document.getElementById('countdown');
const birthday = new Date('2026-08-20T00:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = birthday - now;

  if (diff <= 0) {
    countdown.textContent = '¡HOY ES SU CUMPLE! 🎂';
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  countdown.textContent = `${days}d · ${hours}h · ${minutes}m · ${seconds}s`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Reveal suave al hacer scroll.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// Fondo de estrellas muy ligero.
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  stars = Array.from({ length: Math.min(95, Math.floor(window.innerWidth / 12)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.25 + 0.2,
    a: Math.random() * 0.65 + 0.15,
    s: Math.random() * 0.09 + 0.02,
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    star.y += star.s;
    if (star.y > window.innerHeight + 2) star.y = -2;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.a})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas();
drawStars();
window.addEventListener('resize', resizeCanvas);

// Confeti de cumpleaños.
const confettiLayer = document.getElementById('confettiLayer');
const celebrateBtn = document.getElementById('celebrateBtn');
const confettiColors = ['#ff4fbc', '#8c56ff', '#d8ff45', '#ffffff', '#ff2f73'];

function launchConfetti(amount = 120) {
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.setProperty('--x', `${(Math.random() - 0.5) * 320}px`);
    piece.style.setProperty('--r', `${Math.random() * 1080 - 540}deg`);
    piece.style.animationDelay = `${Math.random() * 0.45}s`;
    piece.style.animationDuration = `${2.5 + Math.random() * 1.5}s`;
    piece.style.opacity = `${0.65 + Math.random() * 0.35}`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

celebrateBtn.addEventListener('click', () => {
  launchConfetti();
  celebrateBtn.textContent = 'FELIZ CUMPLE, RIVERS 💜';
  setTimeout(() => { celebrateBtn.textContent = 'LANZAR CONFETI ✦'; }, 2600);
});

// Si ya es 20 de agosto al abrirla, lanza una celebración discreta automáticamente.
if (new Date() >= birthday) {
  setTimeout(() => launchConfetti(70), 900);
}
