const header = document.getElementById('siteHeader');
const progress = document.getElementById('scrollProgress');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const glow = document.getElementById('cursorGlow');
const featured = document.getElementById('featuredImage');
const featuredTag = document.getElementById('featuredTag');
const featuredTitle = document.getElementById('featuredTitle');
const featuredText = document.getElementById('featuredText');
const galleryFeature = document.querySelector('.gallery-feature');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const compactMotion = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;

function onScroll(){
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = percent + '%';
  header.classList.toggle('scrolled', window.scrollY > 20);
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

if(!reduceMotion && !compactMotion){
  window.addEventListener('pointermove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, {passive:true});

  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - .5;
      const y = (e.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });

  document.addEventListener('pointermove', e => {
    const visual = document.querySelector('[data-depth]');
    if(!visual) return;
    const depth = Number(visual.dataset.depth || 0.018);
    const x = Math.max(-14, Math.min(14, (e.clientX - window.innerWidth / 2) * depth));
    const y = Math.max(-10, Math.min(10, (e.clientY - window.innerHeight / 2) * depth));
    visual.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, {passive:true});
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: compactMotion ? .08 : .16,
  rootMargin: compactMotion ? '0px 0px -14px 0px' : '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el => observer.observe(el));

document.querySelectorAll('.gallery-tab').forEach((item, index) => {
  item.style.transitionDelay = `${index * (compactMotion ? 18 : 45)}ms`;
  item.addEventListener('click', () => {
    document.querySelectorAll('.gallery-tab').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    galleryFeature.classList.add('changing');
    setTimeout(() => {
      featured.src = item.dataset.img;
      featuredTag.textContent = item.dataset.tag;
      featuredTitle.textContent = item.dataset.title;
      featuredText.textContent = item.dataset.text;
      galleryFeature.classList.remove('changing');
    }, 190);
  });
});

const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const service = data.get('service');
  const message = data.get('message') || 'Quiero consultar disponibilidad.';
  const text = `Hola Ébano Lash Studio, soy ${name}. Quiero reservar o consultar por ${service}. ${message}`;
  window.open(`https://wa.me/5493885188333?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
