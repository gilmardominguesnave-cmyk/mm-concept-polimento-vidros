// Configuração central — atualize o link oficial de checkout Hotmart do curso de Polimento de Vidros aqui
const SITE_CONFIG = {
  checkoutUrl:
    'https://wa.me/5528992748294?text=Ol%C3%A1%20Eric!%20Quero%20fazer%20minha%20inscri%C3%A7%C3%A3o%20no%20Curso%20Online%20de%20Polimento%20de%20Vidros%20(M%C3%A9todo%203%20Lixas).',
};

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initBeforeAfterSlider();
  initAccordions();
  initScrollReveal();
  initCheckoutButton();

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !isOpen;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initBeforeAfterSlider() {
  const range = document.getElementById('ba-range');
  const beforeClip = document.getElementById('ba-before-clip');
  const divider = document.getElementById('ba-divider');
  if (!range || !beforeClip || !divider) return;

  const updateSlider = (value) => {
    const pct = Math.max(0, Math.min(100, Number(value)));
    beforeClip.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = `${pct}%`;
  };

  range.addEventListener('input', (event) => {
    updateSlider(event.target.value);
  });

  updateSlider(range.value);
}

function initAccordions() {
  document.querySelectorAll('.accordion').forEach((group) => {
    const triggers = group.querySelectorAll('.accordion-trigger');

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;

        triggers.forEach((other) => {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            const otherId = other.getAttribute('aria-controls');
            const otherPanel = otherId ? document.getElementById(otherId) : null;
            if (otherPanel) otherPanel.hidden = true;
          }
        });

        trigger.setAttribute('aria-expanded', String(!isExpanded));
        if (panel) {
          panel.hidden = isExpanded;
        }
      });
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function initCheckoutButton() {
  const btn = document.getElementById('btn-checkout');
  if (!btn) return;
  btn.setAttribute('href', SITE_CONFIG.checkoutUrl);
  btn.setAttribute('target', '_blank');
  btn.setAttribute('rel', 'noopener noreferrer');
}
