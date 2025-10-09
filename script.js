// CoHost+ interactions
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Contact form basic validation & fake submission
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (form && statusEl) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name');
      const email = data.get('email');
      const city = data.get('city');
      if (!name || !email || !city) {
        statusEl.textContent = 'Please fill in all required fields.';
        statusEl.style.color = '#ff7c7c';
        return;
      }
      statusEl.textContent = 'Sending...';
      statusEl.style.color = '';
      // Simulate network call
      await new Promise(r => setTimeout(r, 800));
      statusEl.textContent = 'Thanks! We’ll reach out within 24 hours.';
      form.reset();
    });
  }
})();