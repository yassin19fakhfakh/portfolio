(() => {
  const trigger = document.querySelector('#crm-open');
  const dialog = document.querySelector('#crm-details');
  let pointerStartedOutside = false;

  function onBackdrop(event) {
    if (event.target !== dialog) return false;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    return event.clientX < left || event.clientX > right
      || event.clientY < top || event.clientY > bottom;
  }

  trigger.addEventListener('click', () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  // Fermer uniquement si le clic commence et se termine sur le fond.
  dialog.addEventListener('pointerdown', event => {
    pointerStartedOutside = onBackdrop(event);
  });

  dialog.addEventListener('click', event => {
    if (pointerStartedOutside && onBackdrop(event)) dialog.close();
    pointerStartedOutside = false;
  });

  dialog.addEventListener('close', () => {
    pointerStartedOutside = false;
    trigger.focus({ preventScroll: true });
  });
})();
