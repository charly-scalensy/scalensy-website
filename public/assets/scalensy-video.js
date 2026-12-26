/* Témoignage vidéo : lecture muette quand la carte est visible, son sur demande. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData);
  document.querySelectorAll('[data-video-card]').forEach(card => {
    const video = card.querySelector('video');
    const actions = card.querySelector('.trust-video-actions');
    const toggle = card.querySelector('[data-video-toggle]');
    const sound = card.querySelector('[data-video-sound]');
    const source = video.getAttribute('src');
    let stopped = reduced, measured = false, loading;

    // Chargée en entier (environ 2 Mo) à l'approche de la section : Safari exige sinon des requêtes partielles.
    video.removeAttribute('controls');
    video.removeAttribute('src');
    const load = () => loading ||= fetch(source)
      .then(response => { if (!response.ok) throw Error(response.status); return response.blob(); })
      .then(blob => { video.src = URL.createObjectURL(new Blob([blob], {type: 'video/mp4'})); })
      .catch(() => { video.src = source; });

    const update = () => {
      toggle.setAttribute('aria-label', video.paused ? 'Lire la vidéo' : 'Mettre la vidéo en pause');
      toggle.querySelector('[data-icon-play]').toggleAttribute('hidden', !video.paused);
      toggle.querySelector('[data-icon-pause]').toggleAttribute('hidden', video.paused);
      sound.setAttribute('aria-pressed', String(!video.muted));
      sound.setAttribute('aria-label', video.muted ? 'Activer le son' : 'Couper le son');
      sound.querySelector('[data-icon-off]').toggleAttribute('hidden', !video.muted);
      sound.querySelector('[data-icon-on]').toggleAttribute('hidden', video.muted);
    };
    const play = () => load().then(() => video.play()).catch(() => {}).then(update);
    const switchPlay = () => { stopped = !video.paused; if (stopped) video.pause(); else play(); };

    toggle.addEventListener('click', switchPlay);
    video.addEventListener('click', switchPlay);
    sound.addEventListener('click', () => {
      video.muted = !video.muted;
      video.loop = video.muted;
      if (!video.muted) { stopped = false; if (video.readyState) video.currentTime = 0; play(); }
      // Une seule mesure par visite, sur la première écoute avec le son.
      if (!video.muted && !measured) { measured = true; if (typeof sendEvent === 'function') sendEvent('video_play', {location: 'temoignage_theo'}); }
      update();
    });
    ['play', 'pause', 'ended', 'volumechange'].forEach(name => video.addEventListener(name, update));
    video.addEventListener('ended', () => { stopped = true; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries, observer) => {
        if (entries.some(entry => entry.isIntersecting) && !reduced) { load(); observer.disconnect(); }
      }, {rootMargin: '600px'}).observe(card);
      new IntersectionObserver(entries => {
        const visible = entries[entries.length - 1].isIntersecting;
        if (!visible) video.pause(); else if (!stopped) play();
      }, {threshold: .5}).observe(card);
    }
    actions.hidden = false;
    update();
  });

  /* Films muets en boucle : ils tournent quand ils sont visibles, avec un bouton pause. */
  document.querySelectorAll('[data-film]').forEach(film => {
    const video = film.querySelector('video');
    const toggle = film.querySelector('[data-film-toggle]');
    const wide = {source: video.getAttribute('src'), poster: video.getAttribute('poster')};
    const phone = video.dataset.phone && {source: video.dataset.phone + '.mp4', poster: video.dataset.phone + '.jpg'};
    const narrow = window.matchMedia('(max-width:700px)');
    let source;
    const choose = () => { const pick = phone && narrow.matches ? phone : wide; source = pick.source; video.setAttribute('poster', pick.poster); };
    let stopped = reduced, visible = false, loading;
    video.removeAttribute('controls');
    video.removeAttribute('src');
    video.muted = true;
    choose();
    const load = () => {
      if (loading) return loading;
      const wanted = source;
      const show = url => { if (wanted === source) video.src = url; };
      return loading = fetch(wanted)
        .then(response => { if (!response.ok) throw Error(response.status); return response.blob(); })
        .then(blob => show(URL.createObjectURL(new Blob([blob], {type: 'video/mp4'}))))
        .catch(() => show(wanted));
    };
    const update = () => {
      toggle.setAttribute('aria-label', video.paused ? 'Lancer l’animation' : 'Mettre l’animation en pause');
      toggle.querySelector('[data-icon-play]').toggleAttribute('hidden', !video.paused);
      toggle.querySelector('[data-icon-pause]').toggleAttribute('hidden', video.paused);
    };
    const play = () => load().then(() => { if (visible && !stopped) return video.play(); }).catch(() => {}).then(update);
    toggle.addEventListener('click', () => {
      stopped = !video.paused;
      if (stopped) video.pause(); else { visible = true; play(); }
    });
    ['play', 'pause'].forEach(name => video.addEventListener(name, update));
    const watch = () => {
      if (!('IntersectionObserver' in window)) return;
      new IntersectionObserver((entries, observer) => {
        if (entries.some(entry => entry.isIntersecting) && !reduced) { load(); observer.disconnect(); }
      }, {rootMargin: '500px'}).observe(film);
      new IntersectionObserver(entries => {
        visible = entries[entries.length - 1].isIntersecting;
        if (!visible) video.pause(); else if (!stopped) play();
      }, {threshold: .35}).observe(film);
    };
    // Le texte et l'image fixe passent d'abord, la vidéo ensuite.
    if (document.readyState === 'complete') watch(); else window.addEventListener('load', watch, {once: true});
    // Téléphone tourné ou fenêtre redimensionnée : on passe à l'autre version.
    if (phone) narrow.addEventListener?.('change', () => {
      video.pause(); video.removeAttribute('src'); video.load(); loading = null; choose();
      if (visible && !stopped) play();
    });
    toggle.hidden = false;
    update();
  });
})();
