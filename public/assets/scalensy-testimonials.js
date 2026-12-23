(() => {
  'use strict';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-testimonial-marquee]').forEach(region => {
    const track = region.querySelector('.marquee-track');
    const group = track.querySelector('.marquee-group');
    const pause = region.querySelector('[data-testimonial-pause]');
    const copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    track.append(copy);
    let paused = false;
    const update = () => {
      region.classList.toggle('is-paused', paused);
      pause.textContent = paused ? 'Reprendre le défilement' : 'Mettre en pause';
      pause.setAttribute('aria-pressed', String(paused));
      pause.hidden = motion.matches;
    };
    pause.addEventListener('click', () => { paused = !paused; update(); });
    const visibility = () => region.classList.toggle('is-background', document.hidden);
    document.addEventListener('visibilitychange', visibility);
    motion.addEventListener('change', update);
    region.classList.add('marquee-ready');
    visibility(); update();
  });
})();

(() => {
  'use strict';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-proof-carousel]').forEach(region => {
    const slides = Array.from(region.querySelectorAll('.proof-quote'));
    const navigation = region.querySelector('.proof-navigation');
    const position = region.querySelector('[data-proof-position]');
    const pause = region.querySelector('[data-proof-pause]');
    const announcement = region.querySelector('[data-proof-announcement]');
    const choices = Array.from(region.querySelectorAll('[data-proof-choice]'));
    let index = region.dataset.proofStart === '1' ? 1 : 0, paused = motion.matches, hovered = false, focused = false;
    let visible = !('IntersectionObserver' in window), timer;
    const schedule = () => {
      clearTimeout(timer);
      if (!paused && !motion.matches && !hovered && !focused && visible && !document.hidden) {
        timer = setTimeout(() => { show(index + 1); schedule(); }, 8000);
      }
    };
    const updatePause = () => {
      pause.setAttribute('aria-pressed', String(paused));
      pause.setAttribute('aria-label', paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement');
      pause.querySelector('[data-proof-pause-icon]').toggleAttribute('hidden', paused);
      pause.querySelector('[data-proof-play-icon]').toggleAttribute('hidden', !paused);
      schedule();
    };
    const show = (next, manual = false) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === index);
        slide.setAttribute('aria-hidden', String(i !== index));
        slide.inert = i !== index;
      });
      position.textContent = `${index + 1} / ${slides.length}`;
      position.setAttribute('aria-label', `Témoignage ${index + 1} sur ${slides.length}`);
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(Number(choice.dataset.proofChoice) === index)));
      if (manual) {
        paused = true;
        announcement.textContent = `Témoignage ${index + 1} sur ${slides.length} : ${slides[index].querySelector('figcaption strong').textContent}`;
        updatePause();
      }
    };
    region.querySelector('[data-proof-prev]')?.addEventListener('click', () => show(index - 1, true));
    region.querySelector('[data-proof-next]')?.addEventListener('click', () => show(index + 1, true));
    choices.forEach(choice => choice.addEventListener('click', () => show(Number(choice.dataset.proofChoice), true)));
    pause.addEventListener('click', () => { paused = !paused; updatePause(); });
    region.addEventListener('mouseenter', () => { hovered = true; schedule(); });
    region.addEventListener('mouseleave', () => { hovered = false; schedule(); });
    region.addEventListener('focusin', () => { focused = true; schedule(); });
    region.addEventListener('focusout', event => {
      if (!region.contains(event.relatedTarget)) { focused = false; schedule(); }
    });
    region.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1), true);
      if (choices.length) choices[index].focus();
    });
    let touch;
    region.addEventListener('touchstart', event => {
      const point = event.changedTouches[0]; touch = {x:point.clientX,y:point.clientY};
    }, {passive:true});
    region.addEventListener('touchend', event => {
      if (!touch) return;
      const point = event.changedTouches[0], dx = point.clientX-touch.x, dy = point.clientY-touch.y;
      if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4) show(index+(dx<0?1:-1),true);
      touch = null;
    }, {passive:true});
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', () => { if (motion.matches) paused = true; updatePause(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting; schedule();
    }, {threshold:.35}).observe(region);
    show(index); region.classList.add('is-enhanced'); navigation.hidden = false; updatePause();
  });
})();
