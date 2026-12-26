(() => {
  const video = document.querySelector('#presentation-video');
  const playButton = document.querySelector('.video-play');

  if (!video || !playButton || typeof video.play !== 'function') return;

  video.controls = false;
  playButton.hidden = false;

  playButton.addEventListener('click', () => {
    const restoreFocus = document.activeElement === playButton;
    video.controls = true;
    playButton.hidden = true;
    if (restoreFocus) video.focus({ preventScroll: true });

    video.play().catch(() => {
      // En cas d’échec, les commandes natives permettent de relancer la lecture.
    });
  }, { once: true });
})();
