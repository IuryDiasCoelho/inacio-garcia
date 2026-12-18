// Inácio Garcia — interações da página

// Header com sombra ao rolar
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu mobile
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Animação de entrada ao rolar (reveal)
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Contadores animados dos números
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const useMilhar = el.dataset.format === 'milhar';
  const duration = 1600;
  const start = performance.now();

  function format(value) {
    if (decimals > 0) return value.toFixed(decimals).replace('.', ',');
    const rounded = Math.round(value);
    return useMilhar ? rounded.toLocaleString('pt-BR') : String(rounded);
  }

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    el.textContent = format(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = format(target);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// Alternância mensal / anual nas cotas
const toggleBtns = document.querySelectorAll('.toggle-btn');
toggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    toggleBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const period = btn.dataset.period;

    document.querySelectorAll('.price-value').forEach(el => {
      el.textContent = el.dataset[period];
    });
    document.querySelectorAll('.price-period').forEach(el => {
      el.textContent = period === 'mensal' ? '/mês' : '/ano';
    });
    document.querySelectorAll('.price-alt').forEach(el => {
      el.textContent = el.dataset[period];
    });
  });
});

// Botão compartilhar (usa o compartilhamento nativo do celular)
const shareBtn = document.getElementById('shareBtn');
if (shareBtn) {
  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'Inácio Garcia · Jiu-Jitsu',
      text: 'Portfólio do Inácio Garcia para empresas parceiras — 13 medalhas em 17 competições na temporada 2026.',
      url: 'https://inaciogarciabjj.vercel.app/'
    };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (e) { /* usuário cancelou */ }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        shareBtn.textContent = 'Link copiado!';
        setTimeout(() => { shareBtn.textContent = 'Compartilhar portfólio'; }, 2200);
      } catch (e) {
        window.prompt('Copie o link do portfólio:', shareData.url);
      }
    }
  });
}

// Lightbox das fotos da galeria
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(img) {
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  const caption = img.closest('figure')?.querySelector('figcaption');
  lightboxCaption.textContent = caption ? caption.textContent.trim() : img.alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.gallery figure img').forEach(img => {
  img.addEventListener('click', () => openLightbox(img));
});
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
