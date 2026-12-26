(() => {
  const form = document.querySelector('#contact-form');
  const fields = [...form.querySelectorAll('[required]')];
  const status = document.querySelector('#contact-status');
  const message = document.querySelector('#message');
  const send = document.querySelector('#send');
  const caption = send.querySelector('span');
  const draft = document.querySelector('#contact-draft');
  const endpoint = form.dataset.endpoint.trim();
  // Le service configuré doit accepter un POST FormData et répondre par HTTP 2xx en cas de succès.
  if (endpoint) {
    caption.textContent = 'Envoyer le message';
    document.querySelector('#delivery').textContent = 'Votre message sera transmis au service de contact configuré pour ce portfolio.';
  }
  function validate(field) {
    let error = '';
    if (!field.value.trim()) error = 'Ce champ est obligatoire.';
    else if (field.validity.typeMismatch) error = 'Saisissez une adresse e-mail valide.';
    else if (!field.validity.valid) error = 'Vérifiez la valeur de ce champ.';
    field.setAttribute('aria-invalid', String(Boolean(error)));
    document.getElementById(field.id + '-error').textContent = error;
    return !error;
  }
  function count() {
    document.querySelector('#length').textContent = message.value.length + ' / 2 000 caractères';
  }
  form.addEventListener('invalid', event => validate(event.target), true);
  fields.forEach(field => {
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
      status.textContent = '';
      draft.hidden = true;
      draft.removeAttribute('href');
    });
  });
  message.addEventListener('input', count);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const values = new FormData(form);
    if (!endpoint) {
      const body = [values.get('message'), '', 'Type de demande : ' + values.get('type'),
        'Nom : ' + values.get('nom'), 'Adresse de réponse : ' + values.get('email')]
        .join('\n').replace(/\r?\n/g, '\r\n');
      const subject = encodeURIComponent(values.get('sujet'));
      draft.href = form.action + '?subject=' + subject + '&body=' + encodeURIComponent(body);
      draft.hidden = false;
      status.textContent = 'Brouillon préparé. Si votre messagerie ne s’ouvre pas, vous pouvez aussi me contacter sur LinkedIn.';
      draft.click();
      return;
    }
    send.disabled = true;
    caption.textContent = 'Envoi en cours…';
    status.textContent = 'Transmission du message…';
    try {
      const response = await fetch(endpoint, { method: 'POST', body: values, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Service indisponible');
      status.textContent = 'Le service de contact a accepté votre message.';
      form.reset();
      fields.forEach(field => field.removeAttribute('aria-invalid'));
      count();
    } catch {
      status.textContent = 'La transmission a échoué. Votre texte est conservé. Réessayez ou utilisez LinkedIn.';
    } finally {
      send.disabled = false;
      caption.textContent = 'Envoyer le message';
    }
  });
})();
