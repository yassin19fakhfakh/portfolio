/* Ce petit script s’exécute dans le head pour appliquer la palette avant le rendu. */
(() => {
  const root = document.documentElement;
  const key = 'yf.theme';
  let choice = null;
  try {
    choice = localStorage.getItem(key);
  } catch {
    // Certains navigateurs limitent le stockage pour les fichiers locaux.
  }
  function applyTheme() {
    const dark = choice !== 'light';
    root.dataset.theme = dark ? 'dark' : 'light';
    const button = document.querySelector('.theme-button');
    if (button) button.setAttribute('aria-label', dark ? 'Activer le mode clair' : 'Activer le mode sombre');
  }
  function toggleTheme() {
    choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, choice); } catch { /* Le choix reste actif sur la page. */ }
    applyTheme();
  }
  root.classList.add('js');
  applyTheme();
  window.addEventListener('storage', event => {
    if (event.key === key) {
      choice = event.newValue;
      applyTheme();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.querySelector('.theme-button').addEventListener('click', toggleTheme);
  });
})();
