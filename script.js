// ---------------- SKILL BARS ----------------
const skillLevels = document.querySelectorAll('.level');

function animateSkills() {
  skillLevels.forEach(level => {
    const targetWidth = level.getAttribute('data-level');
    level.style.width = targetWidth + '%';
  });
}

const skillsSection = document.querySelector('#habilidades');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      animateSkills();
      observer.unobserve(skillsSection);
    }
  });
}, { threshold: 0.5 });

observer.observe(skillsSection);

// ---------------- BACKGROUND CANVAS ----------------
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
let glow = { x: canvas.width / 2, y: canvas.height / 2 };

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

function drawBackground() {
  ctx.fillStyle = '#0a0f2c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

let step = 0;
function drawWaves() {
  step += 0.02;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    for (let x = 0; x <= canvas.width; x++) {
      ctx.lineTo(
        x,
        canvas.height / 2 + Math.sin(x * 0.02 + step + i) * 20 * (i + 1)
      );
    }
    ctx.strokeStyle = `rgba(59,163,255,${0.1 + i*0.1})`;
    ctx.lineWidth = 1 + i;
    ctx.stroke();
  }
}

function drawMouseGlow() {
  glow.x += (mouse.x - glow.x) * 0.1;
  glow.y += (mouse.y - glow.y) * 0.1;

  const gradient = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, 50);
  gradient.addColorStop(0, 'rgba(59,163,255,0.25)');
  gradient.addColorStop(1, 'rgba(59,163,255,0)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(glow.x, glow.y, 50, 0, Math.PI*2);
  ctx.fill();
}

function animate() {
  drawBackground();
  drawWaves();
  drawMouseGlow();
  requestAnimationFrame(animate);
}
animate();

// ---------------- NAVBAR HIDE/SHOW ----------------
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  let currentScroll = window.pageYOffset || document.documentElement.scrollTop;
  if(currentScroll > lastScrollTop){
    navbar.classList.add('hidden');
  } else {
    navbar.classList.remove('hidden');
  }
  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// ---------------- MENU HAMBURGUER ----------------
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Fecha menu ao clicar em um link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});
