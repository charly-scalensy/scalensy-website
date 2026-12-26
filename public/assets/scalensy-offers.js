/* Simulateur de budget. Tarifs : 499 € au départ, 150 € par rendez-vous, départ déduit. */
(() => {
  'use strict';
  const START = 499, UNIT = 150;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  const once = (element, threshold, run) => new IntersectionObserver((entries, observer) => {
    if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); run(); }
  }, {threshold}).observe(element);

  const sim = document.querySelector('.price-sim');
  if (sim) {
    const range = sim.querySelector('input');
    const get = name => sim.querySelector(`[data-sim-${name}]`);
    const count = get('count'), extra = get('extra'), total = get('total'), note = get('note');
    const tokens = Array.from(sim.querySelectorAll('.price-sim-tokens i'));
    const euros = value => String(value).replace(/\B(?=(\d{3})+$)/g, '\u202f') + '\u00a0€';
    const shown = new Map();
    let demo = 0;
    // Le chiffre glisse vers sa nouvelle valeur ; le texte final est toujours le montant exact.
    const slide = (element, target) => {
      const from = shown.has(element) ? shown.get(element).value : target;
      const state = {value: from};
      shown.set(element, state);
      if (calm || from === target) { state.value = target; element.textContent = euros(target); return; }
      const start = performance.now();
      const tick = now => {
        if (shown.get(element) !== state) return;
        const part = Math.min(1, Math.max(0, (now - start) / 350));
        state.value = Math.round(from + (target - from) * (1 - (1 - part) ** 3));
        element.textContent = euros(state.value);
        if (part < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const explain = meetings => {
      if (meetings < 4) return `${meetings === 1 ? 'Ce rendez-vous est compris' : `Ces ${meetings} rendez-vous sont compris`} dans les 499\u00a0€. Il reste ${START - meetings * UNIT}\u00a0€ de crédit.`;
      if (meetings === 4) return 'Les 49\u00a0€ de crédit sont déduits du 4e rendez-vous, qui coûte 101\u00a0€.';
      return 'Le 4e rendez-vous coûte 101\u00a0€, puis chaque rendez-vous 150\u00a0€.';
    };
    const show = () => {
      const meetings = Number(range.value), sum = Math.max(START, meetings * UNIT);
      count.textContent = meetings;
      slide(extra, sum - START);
      slide(total, sum);
      note.textContent = explain(meetings);
      tokens.forEach((token, index) => token.classList.toggle('is-on', index < meetings));
      range.style.setProperty('--part', `${(meetings - range.min) / (range.max - range.min) * 100}%`);
      range.setAttribute('aria-valuetext', `${meetings} rendez-vous, ${euros(sum)} HT au total`);
    };
    const stop = () => { clearInterval(demo); demo = 0; };
    range.addEventListener('input', () => { stop(); show(); });
    range.addEventListener('pointerdown', stop);
    range.value = 6;
    show();
    // Sur mobile, le simulateur est replié ; son titre et le lien « Simuler votre budget » l'ouvrent.
    const fold = sim.querySelector('.sim-fold');
    const small = window.matchMedia('(max-width:980px)');
    let start = null;
    const setFold = closed => {
      sim.classList.toggle('is-folded', closed);
      fold.setAttribute('aria-expanded', String(!closed));
      if (!closed && start) once(sim, .4, start);
    };
    const fit = () => { fold.hidden = !small.matches; setFold(small.matches); };
    fold.addEventListener('click', () => setFold(!sim.classList.contains('is-folded')));
    document.querySelectorAll('a[href="#simulateur"]').forEach(link => link.addEventListener('click', () => setFold(false)));
    // Si les animations sont permises, on part de 1. À la première apparition, le curseur avance tout seul de 1 à 6.
    if (!calm) {
      let touched = false;
      range.addEventListener('input', () => { touched = true; }, {once: true});
      range.addEventListener('focus', () => { touched = true; }, {once: true});
      let played = false;
      start = () => {
        if (touched || played || sim.classList.contains('is-folded')) return;
        played = true;
        demo = setInterval(() => { range.value = Number(range.value) + 1; show(); if (Number(range.value) >= 6) stop(); }, 380);
      };
      range.value = 1;
      show();
    }
    fit();
    small.addEventListener('change', fit);
    if (small.matches && window.location.hash === '#simulateur') setFold(false);
  }
})();

/* « Qui fait quoi » replié sur mobile, et lien qui l'ouvre. */
(() => {
  'use strict';
  const fold = document.querySelector('.compare-fold');
  const small = window.matchMedia('(max-width:980px)');
  const fit = () => { fold.open = !small.matches; fold.querySelector('summary').tabIndex = small.matches ? 0 : -1; };
  if (fold) { fit(); small.addEventListener('change', fit); }
  const openTarget = hash => {
    if (hash === '#comparatif' && fold) fold.open = true;
  };
  document.querySelectorAll('a[href="#comparatif"]').forEach(link => link.addEventListener('click', () => openTarget(link.hash)));
  openTarget(window.location.hash);
})();
