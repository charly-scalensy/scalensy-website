/* Ligne de la méthode liée au défilement et chiffres qui montent. */
(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const card = document.querySelector('.hero-example');
  if (card && window.matchMedia('(max-width: 1099px)').matches) {
    card.classList.add('is-waiting');
    new IntersectionObserver((entries, observer) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      card.classList.remove('is-waiting');
      observer.disconnect();
    }, {threshold: .6}).observe(card);
  }

  const path = document.querySelector('.method-path');
  if (path) {
    const steps = Array.from(path.children);
    const wide = window.matchMedia('(min-width: 981px)');
    const reached = steps.map(() => 0);
    let queued = false, active = false;
    const update = () => {
      queued = false;
      const height = window.innerHeight;
      const top = path.getBoundingClientRect().top;
      const total = (height * .88 - top) / (height * .5) * steps.length;
      steps.forEach((step, index) => {
        const box = step.getBoundingClientRect();
        const value = wide.matches ? total - index : (height * .72 - box.top) / box.height;
        reached[index] = Math.max(reached[index], Math.min(1, value));
        step.style.setProperty('--fill', reached[index].toFixed(3));
        if (reached[index] > .01) step.classList.add('is-lit');
      });
      if (reached.every(value => value >= 1)) window.removeEventListener('scroll', queue);
    };
    const queue = () => { if (active && !queued) { queued = true; requestAnimationFrame(update); } };
    path.classList.add('is-live');
    new IntersectionObserver(entries => { active = entries[entries.length - 1].isIntersecting; if (active) update(); else if (path.getBoundingClientRect().top < 0) update(); }).observe(path);
    window.addEventListener('scroll', queue, {passive: true});
    window.addEventListener('resize', queue);
  }

  const parse = text => {
    const sign = text.startsWith('+') ? '+' : '';
    const space = (text.match(/\d(\s)\d/) || [])[1] || '';
    return {target: Number(text.replace(/\D/g, '')), format: value => sign + String(value).replace(/\B(?=(\d{3})+$)/g, space)};
  };
  // Le chiffre exact reste dans la page tant qu'il n'est pas à l'écran.
  const numbers = new IntersectionObserver((entries, observer) => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const node = entry.target.firstChild;
    const text = entry.target.dataset.value ||= node.data;
    const {target, format} = parse(text);
    if (entry.intersectionRatio < .8) { node.data = format(0); return; }
    observer.unobserve(entry.target);
    const start = performance.now(), length = 1300;
    const tick = now => {
      const part = Math.min(1, Math.max(0, (now - start) / length));
      node.data = part < 1 ? format(Math.round(target * (1 - (1 - part) ** 3))) : text;
      if (part < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), {threshold: [0, .8]});
  document.querySelectorAll('.case-key-result strong').forEach(element => numbers.observe(element));
})();
