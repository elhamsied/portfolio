// ===== BUBBLE ANIMATION =====
const canvas = document.getElementById('bubbles-canvas');
const ctx = canvas.getContext('2d');
let bubbles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createBubble(randomY) {
  return {
    x: Math.random() * canvas.width,
    y: randomY ? Math.random() * canvas.height : canvas.height + Math.random() * 100,
    radius: Math.random() * 4 + 1,
    speed: Math.random() * 0.8 + 0.2,
    opacity: Math.random() * 0.3 + 0.05,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: Math.random() * 0.02 + 0.005,
    wobbleAmp: Math.random() * 30 + 10,
  };
}

function initBubbles() {
  bubbles = [];
  const count = Math.floor((canvas.width * canvas.height) / 18000);
  for (let i = 0; i < count; i++) {
    bubbles.push(createBubble(true));
  }
}

function drawBubbles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  bubbles.forEach(b => {
    b.y -= b.speed;
    b.wobble += b.wobbleSpeed;

    const wx = b.x + Math.sin(b.wobble) * b.wobbleAmp;

    // Main bubble
    ctx.beginPath();
    ctx.arc(wx, b.y, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(124, 255, 178, ${b.opacity})`;
    ctx.fill();

    // Glow ring
    ctx.beginPath();
    ctx.arc(wx, b.y, b.radius * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(124, 255, 178, ${b.opacity * 0.15})`;
    ctx.fill();

    // Reset when off screen
    if (b.y + b.radius < -20) {
      b.y = canvas.height + 20;
      b.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(drawBubbles);
}

resizeCanvas();
initBubbles();
drawBubbles();

window.addEventListener('resize', () => {
  resizeCanvas();
  initBubbles();
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navItems = navLinks.querySelectorAll('a');

function updateActiveNav() {
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = navLinks.querySelector(`a[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');

function checkReveal() {
  const windowHeight = window.innerHeight;
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 80) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);

  form.reset();
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});