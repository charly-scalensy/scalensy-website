(() => {
  'use strict';
  const storageKey = 'scalensy_audience_consent_v1';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  let choice = null;
  let loaded = false;
  let returnFocus = null;
  window.ScalensyConsent = Object.freeze({hasAnalyticsConsent: () => choice === 'granted'});
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && ['granted', 'denied'].includes(saved.value) && saved.expires > Date.now()) choice = saved.value;
  } catch (_) { /* Storage may be unavailable; the visitor can still choose. */ }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  window.gtag('set', 'ads_data_redaction', true);
  window.gtag('set', 'allow_google_signals', false);
  window.gtag('set', 'allow_ad_personalization_signals', false);
  window.gtag('set', 'cookie_expires', 15552000);

  function clearAudienceCookies() {
    const host = location.hostname;
    const domains = ['', host, '.' + host];
    if (host.endsWith('.scalensy.com')) domains.push('scalensy.com', '.scalensy.com');
    document.cookie.split(';').forEach(cookie => {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) return;
      domains.forEach(domain => {
        document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '') + '; SameSite=Lax; Secure';
      });
    });
  }
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
    window.gtag('js', new Date());
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PSJZKMHT';
    document.head.appendChild(script);
  }
  if (choice === 'granted') loadAnalytics();
  else clearAudienceCookies();

  document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('audience-consent');
    if (!banner) return;
    banner.hidden = choice !== null;
    document.querySelectorAll('[data-consent-open]').forEach(button => {
      button.addEventListener('click', () => {
        returnFocus = button;
        banner.classList.add('is-settings');
        banner.hidden = false;
        banner.querySelector('button').focus();
      });
    });
    banner.querySelectorAll('[data-consent-value]').forEach(button => {
      button.addEventListener('click', () => {
        choice = button.dataset.consentValue;
        try { localStorage.setItem(storageKey, JSON.stringify({value: choice, expires: Date.now() + lifetime})); } catch (_) {}
        banner.hidden = true;
        banner.classList.remove('is-settings');
        if (returnFocus) returnFocus.focus();
        if (choice === 'granted') loadAnalytics();
        else {
          clearAudienceCookies();
          if (loaded) location.reload();
        }
      });
    });
    window.addEventListener('storage', event => {
      if (event.key === storageKey) location.reload();
    });
  });
})();
