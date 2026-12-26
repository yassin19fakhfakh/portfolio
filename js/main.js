(() => {
  const nav = document.querySelector('#navigation');
  const menu = document.querySelector('.menu-toggle');
  const more = nav.querySelector('details');
  const smallScreen = matchMedia('(max-width: 960px)');
  function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    more.open = false;
  }
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    if (!open) more.open = false;
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (more.open) {
      more.open = false;
      more.querySelector('summary').focus();
    } else if (nav.classList.contains('open')) {
      closeMenu();
      menu.focus();
    }
  });
  smallScreen.addEventListener('change', closeMenu);
  const bar = document.querySelector('.read-progress');
  function updateProgress() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (distance > 0 ? scrollY / distance : 0) + ')';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Le contenu reste visible avant et pendant l’animation.
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !motion.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!motion.matches) entry.target.classList.add('arrive');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    document.querySelectorAll('.road-row, .section-head, .page-intro').forEach(el => observer.observe(el));
  }
})();
