// ── Scroll fade-in ──────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── Falling petals (hero only) ────────────────────────────────
const petals = ['🌸', '🌺', '✿', '❀'];
const hero   = document.querySelector('.hero') || document.querySelector('.page-hero');

function createPetal() {
  if (!hero) return;
  // only show petals while hero section is visible
  const heroBottom = hero.getBoundingClientRect().bottom;
  if (heroBottom < 0) return;

  const el = document.createElement('span');
  el.classList.add('petal');
  el.textContent = petals[Math.floor(Math.random() * petals.length)];
  el.style.left               = (Math.random() * 100) + 'vw';
  el.style.fontSize           = (Math.random() * 8 + 9) + 'px';
  el.style.animationDuration  = (Math.random() * 7 + 8) + 's';
  el.style.animationDelay     = '0s';
  el.style.opacity            = (Math.random() * 0.35 + 0.25).toString();
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

// gentle trickle – max ~3 petals visible at once
for (let i = 0; i < 3; i++) setTimeout(createPetal, i * 1200);
setInterval(createPetal, 3500);
