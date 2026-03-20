/* ============================================================
   Matiz Advising — Shared JS
   ============================================================ */

(function () {
  'use strict';

  /* ---- Mobile nav ---------------------------------------- */
  const hamburger = document.querySelector('.nav__hamburger');
  const drawer    = document.querySelector('.nav__drawer');

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      // Animate bars
      const bars = hamburger.querySelectorAll('span');
      if (isOpen) {
        bars[0].style.transform = 'translateY(7px) rotate(45deg)';
        bars[1].style.opacity   = '0';
        bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.opacity   = '';
        bars[2].style.transform = '';
      }
    });

    // Close drawer when a link is clicked
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        const bars = hamburger.querySelectorAll('span');
        bars[0].style.transform = '';
        bars[1].style.opacity   = '';
        bars[2].style.transform = '';
      });
    });
  }

  /* ---- Mark active nav link ------------------------------ */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .nav__drawer .nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- Contact form (client-side only) ------------------- */
  const form    = document.querySelector('#contact-form');
  const success = document.querySelector('#form-success');

  if (form && success) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // In production, replace this with a real form handler (Formspree, Netlify Forms, etc.)
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled    = true;
      btn.textContent = 'Sending…';

      setTimeout(() => {
        form.style.display  = 'none';
        success.style.display = 'block';
      }, 800);
    });
  }

  /* ---- Subtle scroll-in animation ----------------------- */
  if ('IntersectionObserver' in window) {
    const style = document.createElement('style');
    style.textContent = `
      .reveal { opacity: 0; transform: translateY(18px); transition: opacity .55s ease, transform .55s ease; }
      .reveal.visible { opacity: 1; transform: none; }
    `;
    document.head.appendChild(style);

    const cards = document.querySelectorAll(
      '.service-card, .service-block, .value-item, .sidebar-card, .form-card'
    );

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    cards.forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
})();
