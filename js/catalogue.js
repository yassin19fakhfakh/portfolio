/* Le même filtre sert aux projets, aux compétences et aux certifications. */
(() => {
  const catalog = document.querySelector('[data-catalog]');
  if (!catalog) return;
  const buttons = catalog.querySelectorAll('[data-filter]');
  const items = catalog.querySelectorAll('[data-item]');
  const status = catalog.querySelector('.filter-status');
  let category = 'all';
  function display() {
    let count = 0;
    for (const item of items) {
      const matches = category === 'all' || item.dataset.item.split(' ').includes(category);
      item.hidden = !matches;
      if (!item.hidden) {
        count++;
        item.classList.remove('arrive');
        requestAnimationFrame(() => item.classList.add('arrive'));
      }
    }
    for (const group of catalog.querySelectorAll('[data-group]')) {
      group.hidden = !group.querySelector('[data-item]:not([hidden])');
    }
    status.textContent = count ? count + (count === 1 ? ' résultat' : ' résultats') :
      'Aucun résultat dans cette catégorie.';
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    display();
  }));
  display();
})();
