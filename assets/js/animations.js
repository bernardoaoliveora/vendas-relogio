/**
 * Kinetic Precision - Animation Orchestrator (Framer Motion / Motion Engine)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  initHeroEntrance();
  initScrollReveal();
});

/**
 * Hero section entrance animation (Cascading spring effect)
 */
function initHeroEntrance() {
  const heroElements = document.querySelectorAll('.hero-section [data-motion]');
  
  heroElements.forEach((el, index) => {
    const delay = index * 120;
    setTimeout(() => {
      el.classList.add('is-visible');
    }, delay);
  });
}

/**
 * Scroll Reveal using Intersection Observer for 60fps performance
 */
function initScrollReveal() {
  const animatedElements = document.querySelectorAll('main section:not(.hero-section) [data-motion], main section:not(.hero-section) .card-health, main section:not(.hero-section) .connectivity__card');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // Trigger once
      }
    });
  }, observerOptions);

  animatedElements.forEach((element, index) => {
    // Add default motion attribute if missing
    if (!element.hasAttribute('data-motion')) {
      element.setAttribute('data-motion', 'slide-up');
    }
    
    // Add stagger delay based on parent container sibling index
    const siblingIndex = Array.from(element.parentNode.children).indexOf(element);
    if (siblingIndex > 0) {
      element.style.transitionDelay = `${siblingIndex * 100}ms`;
    }

    observer.observe(element);
  });
}
