/* Barre de réservation sur mobile : après le bouton du haut, avant le calendrier, et jamais en double.
   Flèche de retour en haut : après un écran de défilement. */
(() => {
  'use strict';
  const bar = document.querySelector('[data-booking-bar]');
  const toTop = document.querySelector('[data-to-top]');
  const target = document.querySelector('#reservation');
  const consent = document.querySelector('#audience-consent');
  const buttons = Array.from(document.querySelectorAll('main .button--booking'));
  if (!bar || !target || !buttons.length) return;
  let queued = false;
  const update = () => {
    queued = false;
    const height = window.innerHeight;
    const onScreen = element => { const box = element.getBoundingClientRect(); return box.bottom > 0 && box.top < height; };
    const consentShown = Boolean(consent && !consent.hidden && onScreen(consent));
    if (toTop) toTop.hidden = consentShown || window.scrollY < height;
    bar.hidden = consentShown
      || buttons[0].getBoundingClientRect().bottom > 0
      || target.getBoundingClientRect().top < height
      || buttons.some(onScreen);
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, {passive: true});
  window.addEventListener('resize', queue);
  if (consent) new MutationObserver(queue).observe(consent, {attributes: true, attributeFilter: ['hidden']});
  update();
})();
