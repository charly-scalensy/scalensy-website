(() => {
  'use strict';
  const form = document.getElementById('scalensy-contact');
  if (!form) return;
  const status = document.getElementById('contact-status');
  const success = document.getElementById('contact-success');
  const button = form.querySelector('button[type="submit"]');
  const interest = document.getElementById('contact-interest');
  const idField = document.getElementById('contact-submission-id');
  const entryField = document.getElementById('contact-entry-point');
  const attributionField = document.getElementById('contact-attribution');
  const dialog = document.getElementById('contact-dialog');
  if (dialog) {
    const openDialog = () => { if (!dialog.open) dialog.showModal(); };
    document.querySelectorAll('[data-contact-open]').forEach(opener => opener.addEventListener('click', openDialog));
    document.querySelectorAll('[data-contact-close]').forEach(closer => closer.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    let shown = false;
    try { shown = sessionStorage.getItem('scalensy_contact_prompt_seen_v1') === '1'; } catch (_) {}
    if (!shown) setTimeout(() => {
      openDialog();
      try { sessionStorage.setItem('scalensy_contact_prompt_seen_v1', '1'); } catch (_) {}
    }, 700);
  }
  idField.value = crypto.randomUUID();
  let sending = false;
  let completed = false;

  const safe = value => String(value || '').trim().slice(0, 120).replace(/[\u0000-\u001f\u007f]/g, '');
  const params = new URLSearchParams(location.search);
  let host = '';
  try { host = new URL(document.referrer).hostname.toLowerCase(); } catch (_) {}
  const external = host && host !== location.hostname && !host.endsWith('.scalensy.com') && host !== 'scalensy.com';
  const search = /(^|\.)(google\.[a-z.]+|bing\.com|search\.yahoo\.com|duckduckgo\.com|ecosia\.org)$/.test(host);
  const attribution = {
    source: safe(params.get('utm_source')) || (external ? host : 'direct'),
    medium: safe(params.get('utm_medium')) || (external ? (search ? 'organic' : 'referral') : 'none'),
    campaign: safe(params.get('utm_campaign')),
    content: safe(params.get('utm_content')),
    term: safe(params.get('utm_term')),
    referrer_host: external ? host : '',
    landing_path: location.pathname
  };
  attributionField.value = JSON.stringify(attribution);

  document.querySelectorAll('a[href="#reservation"]').forEach(link => {
    link.addEventListener('click', () => {
      const offer = link.dataset.offer;
      if (['data', 'setup', 'managed'].includes(offer)) {
        interest.value = offer;
        entryField.value = 'offer_' + offer;
      } else entryField.value = ['hero', 'navigation'].includes(link.dataset.location) ? link.dataset.location : 'contact';
    });
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || completed || !form.reportValidity()) return;
    sending = true;
    button.disabled = true;
    button.textContent = 'Envoi en cours…';
    form.setAttribute('aria-busy', 'true');
    status.hidden = true;
    const payload = Object.fromEntries(new FormData(form));
    payload.attribution = attribution;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || !result?.received) throw new Error(result?.message || 'L’envoi n’a pas abouti. Réessayez dans quelques instants.');
      completed = true;
      form.hidden = true;
      success.hidden = false;
      success.focus();
      // Contact details stay in the form backend; only non-identifying fields go to Analytics.
      if (window.ScalensyConsent?.hasAnalyticsConsent()) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'scalensy_lead_submitted',
          form_id: 'scalensy_project',
          lead_interest: interest.value,
          debug_mode: result.is_test === true
        });
      }
      form.reset();
    } catch (error) {
      status.textContent = error.name === 'AbortError'
        ? 'La confirmation prend plus de temps que prévu. Réessayez : votre demande ne sera pas envoyée deux fois.'
        : error.message;
      status.hidden = false;
      status.focus();
    } finally {
      clearTimeout(timeout);
      sending = false;
      button.disabled = false;
      button.textContent = 'Envoyer ma demande';
      form.removeAttribute('aria-busy');
    }
  });
})();
