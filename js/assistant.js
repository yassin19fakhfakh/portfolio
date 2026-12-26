(() => {
  const panel = document.querySelector('#assistant');
  const launcher = document.querySelector('.assistant-launch');
  const log = panel.querySelector('.assistant-log');
  const form = panel.querySelector('form');
  const question = panel.querySelector('#ask');
  const base = document.body.dataset.pages;
  const storageKey = 'yf.conversation';
  const topics = [
    { label: 'Parcours', words: ['parcours', 'diplome', 'etudes', 'formation', 'licence'], url: 'parcours', answer: 'Après une licence DSI à l’ISET de Sfax, Yassine a rejoint le cycle ingénieur en informatique à l’IIT en septembre 2026.' },
    { label: 'Compétences', words: ['competence', 'technologie', 'langage', 'stack'], url: 'competences', answer: 'Ses réalisations mobilisent notamment React, ASP.NET Core, SQL Server, Flutter et Firebase. Le catalogue présente les usages de chaque technologie.' },
    { label: 'PFE', words: ['pfe', 'fin d', 'crm', 'acteol', 'generative'], url: 'projets.html#crm', answer: 'Chez Acteol, Yassine a développé un CRM de campagnes ciblées avec segmentation, assistant en langage naturel, éditeur d’e-mails et intégration de Brevo.' },
    { label: 'Projets', words: ['projet', 'realisation', 'application'], url: 'projets', answer: 'Ses deux projets académiques portent sur la logistique mobile avec Flutter et Firebase, et le service après-vente avec ASP.NET Core MVC et SQL Server.' },
    { label: 'Stages', words: ['stage', 'experience', 'entreprise'], url: 'experiences', answer: 'À Sfax, il a effectué un stage chez SOPROPHA du 11 janvier au 3 février 2024, chez Stub-Soft du 6 janvier au 1er février 2025 et son PFE chez Acteol du 2 février au 23 mai 2026. Les attestations sont consultables sur la page Expériences.' },
    { label: 'Certifications', words: ['certif', 'python'], url: 'certification', answer: 'En novembre 2026, il a obtenu Introduction to Python et Intermediate Python Programming auprès de 365 Data Science.' },
    { label: 'Contact', words: ['contact', 'joindre', 'ecrire', 'mail'], url: 'contact', answer: 'La page Contact permet de préparer un message ou de retrouver son profil LinkedIn.' }
  ];
  let history = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) history = saved.filter(item => typeof item === 'string').slice(-20);
  } catch { /* La conversation fonctionne aussi en mémoire. */ }
  function answerTo(text) {
    const normalized = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replaceAll('’', "'");
    // Les sujets précis ont priorité sur les mots génériques comme « projet ».
    const priority = [topics[2], topics[5], topics[6], topics[4], topics[1], topics[0], topics[3]];
    return priority.find(topic => topic.words.some(word => normalized.includes(word)));
  }
  function bubble(text, visitor = false) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    if (visitor) paragraph.className = 'visitor';
    log.append(paragraph);
    return paragraph;
  }
  function drawExchange(text) {
    bubble(text, true);
    const topic = answerTo(text);
    const reply = bubble(topic ? topic.answer : 'Je peux vous guider vers le parcours, les compétences, les projets, les stages, les certifications ou le contact. Choisissez un sujet ci-dessous.');
    if (topic) {
      const link = document.createElement('a');
      link.href = base + (topic.url.includes('.html') ? topic.url : topic.url + '.html');
      link.textContent = 'Consulter la rubrique ' + topic.label;
      reply.append(link);
    }
    log.scrollTop = log.scrollHeight;
  }
  function redraw() {
    log.replaceChildren();
    bubble('Bonjour ! Quelle rubrique du portfolio souhaitez-vous explorer ?');
    history.forEach(drawExchange);
  }
  function persist() {
    try { sessionStorage.setItem(storageKey, JSON.stringify(history)); } catch { /* Facultatif. */ }
  }
  function ask(text) {
    if (!text.trim()) return;
    history.push(text.trim());
    history = history.slice(-20);
    persist();
    redraw();
    question.value = '';
    question.focus();
  }
  topics.forEach(topic => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = topic.label;
    button.addEventListener('click', () => ask(topic.label));
    panel.querySelector('.quick-questions').append(button);
  });
  redraw();
  launcher.addEventListener('click', () => {
    panel.showModal();
    log.scrollTop = log.scrollHeight;
  });
  panel.querySelector('[data-close]').addEventListener('click', () => panel.close());
  panel.addEventListener('close', () => launcher.focus({ preventScroll: true }));
  panel.querySelector('.reset-chat').addEventListener('click', () => {
    history = [];
    persist();
    redraw();
    question.focus();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    ask(question.value);
  });
})();
