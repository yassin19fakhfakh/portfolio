(() => {
  // Chaque groupe correspond à un niveau. « correct » est l’indice de la solution (de 0 à 3).
  const bank = [
    [
      { category: 'Développement Web', text: 'Quel langage décrit la structure d’une page web ?', choices: ['CSS', 'HTML', 'SQL', 'Python'], correct: 1, why: 'HTML organise le contenu avec des titres, des paragraphes et des liens.' },
      { category: 'Programmation', text: 'Quelle structure permet de répéter une instruction ?', choices: ['Une constante', 'Un commentaire', 'Une boucle', 'Un littéral'], correct: 2, why: 'Une boucle répète un bloc selon une condition ou un nombre d’itérations.' },
      { category: 'Bases de données', text: 'À quoi sert la clé primaire d’une table ?', choices: ['Trier les colonnes', 'Masquer les valeurs', 'Nommer la base', 'Identifier chaque ligne'], correct: 3, why: 'Une clé primaire identifie chaque ligne de manière unique.' },
      { category: 'Intelligence artificielle', text: 'Quelle tâche relève de la classification ?', choices: ['Prédire si un message est indésirable', 'Trier une liste par ordre alphabétique', 'Compter les lignes d’un fichier', 'Copier un dossier'], correct: 0, why: 'La classification attribue une catégorie à un exemple, ici « indésirable » ou « légitime ».' },
      { category: 'Génie logiciel', text: 'Pourquoi utiliser un gestionnaire de versions ?', choices: ['Remplacer les tests', 'Suivre les modifications du code', 'Doubler la mémoire', 'Changer la taille de l’écran'], correct: 1, why: 'Le gestionnaire conserve l’historique des modifications et permet de retrouver une version antérieure.' }
    ],
    [
      { category: 'Développement Web', text: 'Quelle technique adapte une grille CSS à la largeur de la fenêtre ?', choices: ['Une jointure SQL', 'Un attribut alt', 'Une media query', 'Un cookie'], correct: 2, why: 'Une media query applique des règles CSS lorsque la fenêtre remplit une condition, par exemple une largeur maximale.' },
      { category: 'Programmation', text: 'En JavaScript, quel est le résultat de [2, 4, 6].map(n => n / 2) ?', choices: ['12', '[2, 4, 6]', '[4, 8, 12]', '[1, 2, 3]'], correct: 3, why: 'map applique la fonction à chaque élément et renvoie un nouveau tableau.' },
      { category: 'Bases de données', text: 'Quelle clause SQL filtre les lignes avant le regroupement ?', choices: ['WHERE', 'ORDER BY', 'HAVING', 'GROUP BY'], correct: 0, why: 'WHERE filtre les lignes individuelles. HAVING filtre les groupes après leur formation.' },
      { category: 'Intelligence artificielle', text: 'Quel exemple illustre l’apprentissage supervisé ?', choices: ['Compresser une image', 'Entraîner un modèle sur des images étiquetées', 'Trier des fichiers par nom', 'Regrouper des points sans étiquettes'], correct: 1, why: 'L’apprentissage supervisé utilise des exemples accompagnés des réponses attendues.' },
      { category: 'Génie logiciel', text: 'Que vérifie en priorité un test unitaire ?', choices: ['Le débit Internet', 'Toute l’application en production', 'Le comportement d’une unité isolée', 'La résolution du moniteur'], correct: 2, why: 'Un test unitaire contrôle une petite unité, telle qu’une fonction, avec des entrées et des attentes définies.' }
    ],
    [
      {
        category: 'Entreprise',
        text: 'Dans quelle entreprise Yassine a-t-il réalisé son projet de fin d’études ?',
        choices: ['Stub-Soft', 'Acteol', 'SOPROPHA', 'Microsoft'],
        correct: 1,
        why: 'Yassine a développé le CRM Marketing Intelligent chez Acteol à Sfax en 2026.'
      },
      {
        category: 'Objectif du projet',
        text: 'Quel est l’objectif principal du CRM Marketing Intelligent ?',
        choices: ['Gérer les stocks', 'Réserver des hôtels', 'Créer des campagnes marketing ciblées', 'Gérer les salaires'],
        correct: 2,
        why: 'Les équipes marketing utilisent les données des clients pour choisir les destinataires et préparer des e-mails adaptés.'
      },
      {
        category: 'Développement Web',
        text: 'Quelle technologie a été utilisée pour développer l’interface du CRM ?',
        choices: ['React.js', 'Angular', 'Flutter', 'Vue.js'],
        correct: 0,
        why: 'L’interface développée avec React.js permet de sélectionner les destinataires et de rédiger les e-mails.'
      },
      {
        category: 'Intelligence artificielle',
        text: 'Quel est le rôle de l’intelligence artificielle dans ce projet ?',
        choices: ['Réparer les ordinateurs', 'Héberger le site web', 'Gérer les paiements', 'Aider à sélectionner les clients et à rédiger les e-mails'],
        correct: 3,
        why: 'L’IA propose des critères de sélection et des suggestions de rédaction que l’équipe marketing peut vérifier et modifier.'
      },
      {
        category: 'Bases de données',
        text: 'Quel système de gestion de base de données a été utilisé dans ce projet ?',
        choices: ['MongoDB', 'SQL Server', 'MySQL', 'Oracle'],
        correct: 1,
        why: 'SQL Server stocke les contacts, les groupes de destinataires et les campagnes du CRM.'
      }
    ]
  ];
  const levels = [...document.querySelectorAll('#quiz-levels li')].map(item => item.textContent);
  const start = document.querySelector('#quiz-start');
  const game = document.querySelector('#game');
  const results = document.querySelector('#results');
  const choices = document.querySelector('#choices');
  const question = document.querySelector('#question');
  const error = document.querySelector('#quiz-error');
  const advance = document.querySelector('#advance');
  const previous = document.querySelector('#previous');
  const total = bank.flat().length;
  let questions = [];
  let answers = [];
  let position = 0;
  let best = null;
  try {
    const stored = localStorage.getItem('yf.best');
    const value = Number(stored);
    if (stored !== null && Number.isInteger(value) && value >= 0 && value <= total) best = value;
  } catch { /* L’accès au stockage est facultatif. */ }
  function showBest() {
    document.querySelector('#best').textContent = best === null ? '—' : best + '/' + total;
  }
  function shuffled(group) {
    const copy = [...group];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function showQuestion() {
    const item = questions[position];
    document.querySelector('#step').textContent = 'Question ' + (position + 1) + ' / ' + total + ' · ' + item.category;
    document.querySelector('#level').textContent = item.level;
    document.querySelector('#progress').value = position + 1;
    previous.disabled = position === 0;
    advance.textContent = position === total - 1 ? 'Valider mes réponses' : 'Suivant';
    question.textContent = item.text;
    choices.replaceChildren();
    item.choices.forEach((text, index) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'answer';
      radio.value = String(index);
      radio.checked = answers[position] === index;
      label.append(radio, document.createTextNode(text));
      choices.append(label);
    });
    error.textContent = '';
    question.focus();
  }
  function newGame() {
    questions = bank.flatMap((group, i) => shuffled(group).map(item => ({ ...item, level: levels[i] })));
    answers = Array(total).fill(null);
    position = 0;
    start.hidden = true;
    results.hidden = true;
    game.hidden = false;
    showQuestion();
  }
  function finish() {
    const score = questions.filter((item, i) => item.correct === answers[i]).length;
    const percent = Math.round(score * 100 / total);
    if (best === null || score > best) {
      best = score;
      try { localStorage.setItem('yf.best', String(best)); } catch { /* Record conservé en mémoire. */ }
    }
    showBest();
    document.querySelector('#percent').textContent = percent + ' %';
    document.querySelector('#score-ring').style.setProperty('--score', percent + '%');
    document.querySelector('#score').textContent = score + ' / ' + total + ' · ' + (score * 20 / total).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' / 20';
    document.querySelector('#score-detail').textContent = 'Bonnes réponses : ' + score + ' · Mauvaises réponses : ' + (total - score) + ' · Record : ' + best + '/' + total;
    document.querySelector('#score-message').textContent = score === total ? 'Sans faute !' : score >= 10 ? 'Beau travail. Retrouvez les explications ci-dessous.' : 'Reprenez les explications à votre rythme, puis retentez le challenge.';
    const review = document.querySelector('#review');
    review.replaceChildren();
    questions.forEach((item, i) => {
      const li = document.createElement('li');
      const correct = answers[i] === item.correct;
      li.className = correct ? 'correct' : 'incorrect';
      const title = document.createElement('strong');
      title.textContent = (correct ? 'Correct · ' : 'Incorrect · ') + item.text;
      li.append(title);
      for (const line of ['Votre choix : ' + item.choices[answers[i]], 'Bonne réponse : ' + item.choices[item.correct], item.why]) {
        const p = document.createElement('p');
        p.textContent = line;
        li.append(p);
      }
      review.append(li);
    });
    game.hidden = true;
    results.hidden = false;
    results.querySelector('h2').focus();
  }
  choices.addEventListener('change', event => {
    answers[position] = Number(event.target.value);
    error.textContent = '';
  });
  previous.addEventListener('click', () => {
    if (position > 0) position--;
    showQuestion();
  });
  game.addEventListener('submit', event => {
    event.preventDefault();
    if (answers[position] === null) {
      error.textContent = 'Choisissez une réponse pour continuer.';
      choices.querySelector('input').focus();
    } else if (position < total - 1) {
      position++;
      showQuestion();
    } else if (answers.every(answer => answer !== null)) finish();
  });
  document.querySelector('#start-quiz').addEventListener('click', newGame);
  document.querySelector('#retry').addEventListener('click', newGame);
  showBest();
})();
