/**
 * Main Application Logic
 * Smartwatch Landing Page
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyCTA();
  initScrollSpy();
  initSmoothScroll();
  initBuyModal();
});

/**
 * Sticky CTA controller
 * Displays the bottom floating bar when the user scrolls past the Hero section
 */
function initStickyCTA() {
  const stickyCta = document.getElementById('sticky-cta');
  if (!stickyCta) return;

  const handleScroll = () => {
    const scrollThreshold = 480;
    if (window.scrollY > scrollThreshold) {
      stickyCta.classList.add('is-active');
    } else {
      stickyCta.classList.remove('is-active');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * ScrollSpy to keep navigation links in sync with viewport section
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('nav__link--active');
            link.setAttribute('aria-current', 'page');
          } else {
            link.classList.remove('nav__link--active');
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

/**
 * Smooth scrolling with focus management for accessibility
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Manage keyboard accessibility focus
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus({ preventScroll: true });
      }
    });
  });
}

/**
 * Buy Modal & Lead Capture Controller with Web3Forms integration
 */
function initBuyModal() {
  const modal = document.getElementById('buy-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const backdrop = document.getElementById('modal-backdrop');
  const leadForm = document.getElementById('lead-form');
  const submitBtn = document.getElementById('btn-submit-lead');
  const buyButtons = document.querySelectorAll('.btn-buy');

  if (!modal || !leadForm) return;

  const openModal = () => {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Auto focus first input
    const nameInput = document.getElementById('lead-name');
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 150);
    }
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Open modal on all buy button clicks
  buyButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Close handlers
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Web3Forms Form Submission Handling
  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const redirectUrl = 'https://www.mercadolivre.com.br/';
    const btnText = submitBtn.querySelector('.btn-text');

    // UI Loading state
    submitBtn.classList.add('is-loading');

    try {
      const formData = new FormData(leadForm);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success || response.ok) {
        if (btnText) btnText.textContent = 'Pedido Confirmado! Redirecionando...';
      } else {
        console.warn('Web3Forms response status:', result);
      }
    } catch (err) {
      console.error('Erro no envio do formulário:', err);
    } finally {
      // Always safely redirect customer to checkout destination
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 500);
    }
  });
}

