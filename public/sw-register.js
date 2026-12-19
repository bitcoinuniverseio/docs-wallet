// Service worker registration. External file, no inline script: the CSP allows
// scripts from this origin only. The worker's scope is the docs base.
(function () {
  if (!('serviceWorker' in navigator)) return;
  // This file is served from the docs base, so its own URL names the base on
  // every page (a page-relative fallback registered <page>/sw.js and 404ed).
  var self = document.currentScript && document.currentScript.src;
  var base =
    document.documentElement.getAttribute('data-base') ||
    (self ? new URL('.', self).pathname : new URL('.', location.href).pathname);
  window.addEventListener('load', function () {
    navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function () {
      // Registration is an enhancement; the site works fully without it.
    });
  });
})();
