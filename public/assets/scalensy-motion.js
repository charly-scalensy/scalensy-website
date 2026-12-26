/* Effets liés au défilement, ligne de la méthode et chiffres qui montent. */
(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const moves = [];
  const clamp = value => Math.min(1, Math.max(0, value));

  // 1. Le haut de page reste presque en place pendant que la suite passe devant.
  const hero = document.querySelector('.hero');
  const heroContent = hero && hero.querySelector('.container');
  if (heroContent) {
    hero.classList.add('is-scrolled-over');
    moves.push({area: hero, run: (box, height) => {
      // Sous 1100 px, la vidéo passe sous le texte : elle serait recouverte avant d'être vue.
      const past = window.innerWidth < 1100 ? 0 : Math.min(box.height, Math.max(0, height - box.bottom));
      heroContent.style.transform = past ? `translateY(${(past * .6).toFixed(1)}px)` : '';
    }});
  }

  // 2. Les mots des titres s'allument au fil du défilement, puis restent allumés.
  document.querySelectorAll('.section-title, .founder-band h2, .booking-copy h2').forEach(title => {
    if (title.closest('dialog')) return;
    const texts = [], words = [], walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(text => {
      const parts = document.createDocumentFragment();
      text.data.split(/([ \n\t]+)/).forEach(part => {
        if (!part) return;
        if (/^[ \n\t]+$/.test(part)) { parts.append(' '); return; }
        const word = document.createElement('span');
        word.className = 'word'; word.textContent = part;
        words.push(word); parts.append(word);
      });
      text.replaceWith(parts);
    });
    let best = -1;
    moves.push({area: title, run: (box, height) => {
      const part = clamp((height * .9 - box.top) / (height * .38));
      if (part <= best) return;
      best = part;
      words.forEach((word, index) => { word.style.opacity = (.16 + .84 * clamp(part * (words.length + 1.5) - index)).toFixed(2); });
    }});
  });

  // 3. La photo glisse dans son cadre.
  const frame = document.querySelector('.founder-frame');
  if (frame) {
    frame.classList.add('is-moving');
    moves.push({area: frame, run: (box, height) => frame.style.setProperty('--shift', ((clamp((height - box.top) / (height + box.height)) - .5) * -14).toFixed(2) + '%')});
  }

  // 4. La vidéo arrive par la gauche, les avis par la droite.
  document.querySelectorAll('.trust-grid > .trust-card').forEach((card, index) => {
    const from = (index ? 1 : -1) * (window.innerWidth < 981 ? 26 : 64);
    let best = -1;
    moves.push({area: card.parentElement, run: (box, height) => {
      const top = window.innerWidth < 981 ? card.getBoundingClientRect().top : box.top;
      const part = clamp((height - top) / (height * .5));
      if (part <= best) return;
      best = part;
      const rest = (1 - part) ** 2;
      card.style.transform = rest ? `translateX(${(from * rest).toFixed(1)}px)` : '';
    }});
  });

  let waiting = false;
  const play = () => {
    waiting = false;
    const height = window.innerHeight;
    moves.forEach(move => {
      const box = move.area.getBoundingClientRect();
      if (box.top < height * 1.2 || move.area === hero) move.run(box, height);
    });
  };
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(play); } };
  window.addEventListener('scroll', ask, {passive: true});
  window.addEventListener('resize', ask);
  // Les titres pas encore atteints partent en gris.
  moves.forEach(move => { const box = move.area.getBoundingClientRect(); move.run(box, window.innerHeight); });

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
