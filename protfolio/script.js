// ===== PARTICLES =====
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.getElementById('particles').appendChild(canvas);

canvas.style.cssText = 'width:100%;height:100%;';

let particles = [];
let W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '124,58,237' : '6,182,212';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(124,58,237,${0.15 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== TYPED TEXT =====
const texts = ['Web Developer', 'React Developer', 'UI Designer', 'Frontend Engineer'];
let textIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  const current = texts[textIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) { isDeleting = false; textIndex = (textIndex + 1) % texts.length; setTimeout(type, 500); return; }
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) { isDeleting = true; setTimeout(type, 1500); return; }
  }
  setTimeout(type, isDeleting ? 60 : 100);
}
setTimeout(type, 1000);

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
        // Animate skill bars
        const fill = entry.target.querySelector('.skill-fill');
        if (fill) fill.style.width = fill.dataset.width + '%';
      }, i * 100);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-card, .skill-item, .project-card').forEach(el => observer.observe(el));

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? '#7c3aed' : '';
  });
});

// ===== EMAILJS SETUP =====
// Apna Public Key yahan lagao
emailjs.init('OQtoEk7FE7SOmWQ1f');

// ===== CONTACT FORM =====
document.querySelector('.contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const form = e.target;

  btn.textContent = 'Sending...';
  btn.disabled = true;

  const templateParams = {
    from_name: form.querySelector('input[type="text"]').value,
    from_email: form.querySelector('input[type="email"]').value,
    message: form.querySelector('textarea').value,
  };

  emailjs.send('service_h3p05ca', 'template_h8c8l0n', templateParams)
    .then(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      btn.disabled = false;
      form.reset();
      setTimeout(() => {
        btn.innerHTML = 'Send Message <i class="bx bx-send"></i>';
        btn.style.background = '';
      }, 3000);
    })
    .catch((error) => {
      console.error('EmailJS Error:', error);
      alert('Error: ' + JSON.stringify(error));
      btn.textContent = '✗ Failed! Try Again';
      btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
      btn.disabled = false;
      setTimeout(() => {
        btn.innerHTML = 'Send Message <i class="bx bx-send"></i>';
        btn.style.background = '';
      }, 3000);
    });
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinksEl = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinksEl.style.display = navLinksEl.style.display === 'flex' ? 'none' : 'flex';
  navLinksEl.style.flexDirection = 'column';
  navLinksEl.style.position = 'absolute';
  navLinksEl.style.top = '70px';
  navLinksEl.style.left = '0';
  navLinksEl.style.right = '0';
  navLinksEl.style.background = 'rgba(10,10,15,0.98)';
  navLinksEl.style.padding = '1.5rem 6%';
  navLinksEl.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
});

// Close menu on link click
navLinks.forEach(a => a.addEventListener('click', () => {
  if (window.innerWidth <= 768) navLinksEl.style.display = 'none';
}));

// ===== MOUSE GLOW EFFECT =====
document.addEventListener('mousemove', (e) => {
  const glow = document.querySelector('.hero-image .image-wrapper');
  if (!glow) return;
  const rect = glow.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX - cx) / 30;
  const dy = (e.clientY - cy) / 30;
  glow.style.transform = `perspective(600px) rotateY(${dx}deg) rotateX(${-dy}deg)`;
});
