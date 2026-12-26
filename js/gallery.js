/* Un bouton data-image peut désigner une illustration ou un certificat publiable. */
(() => {
  const triggers = document.querySelectorAll('button[data-image]');
  if (!triggers.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.setAttribute('aria-labelledby', 'gallery-caption');
  const header = document.createElement('div');
  header.className = 'dialog-bar';
  const title = document.createElement('strong');
  title.id = 'gallery-caption';
  const close = document.createElement('button');
  close.textContent = 'Fermer';
  close.className = 'btn secondary';
  const image = document.createElement('img');
  header.append(title, close);
  dialog.append(header, image);
  document.body.append(dialog);
  let opener;
  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      opener = trigger;
      title.textContent = trigger.dataset.caption;
      image.alt = trigger.dataset.caption;
      image.src = trigger.dataset.image;
      dialog.showModal();
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
  });
})();
