// Emergency page offline behavior: save/refresh/remove the emergency bundle
// through the service worker, and report cached-state honestly.
import { autoMount } from './mount';

const BUNDLE_NAME = 'universe-emergency-bundle';
const EMERGENCY_ROUTES = [
  'emergency/',
  'safety/compromised-wallet/',
  'safety/phishing/',
  'safety/security-model/',
  'concepts/backup-and-recovery/',
  'tasks/review-a-transaction/',
  'start/versions/',
  'help/support/',
  'llms.txt',
];

function mount(status: HTMLElement) {
  // The buttons sit beside the status line, not inside it.
  const save = document.querySelector<HTMLButtonElement>('[data-save-offline]');
  const refresh = document.querySelector<HTMLButtonElement>('[data-refresh-offline]');
  const clear = document.querySelector<HTMLButtonElement>('[data-clear-offline]');
  if (!save) return;

  const base = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;

  const report = async () => {
    if (!('serviceWorker' in navigator) || !window.caches) {
      status.textContent = 'This browser cannot save pages. The guide still works online.';
      save.hidden = true;
      return;
    }
    try {
      const cache = await caches.open(BUNDLE_NAME);
      const keys = await cache.keys();
      if (keys.length === 0) {
        status.textContent = 'Not saved yet. Save it now so you can read it without internet.';
        save.textContent = 'Save for offline use';
        save.hidden = false;
        if (refresh) refresh.hidden = true;
        if (clear) clear.hidden = true;
      } else {
        const cachedAt = await cache.match(`${base}emergency/`);
        const dateHeader = cachedAt?.headers.get('date') ?? null;
        status.textContent = `Saved on this device${dateHeader ? ` on ${new Date(dateHeader).toLocaleString()}` : ''}. You can read it without internet.`;
        if (refresh) refresh.hidden = false;
        if (clear) clear.hidden = false;
        save.hidden = true;
      }
    } catch {
      status.textContent = 'Could not check the saved copy. The guide still works online.';
    }
  };

  const saveBundle = async () => {
    if (!('serviceWorker' in navigator)) return;
    status.textContent = 'Saving…';
    try {
      const registration = await navigator.serviceWorker.ready;
      await registration.active?.postMessage({ type: 'universe-save-emergency', routes: EMERGENCY_ROUTES.map((route) => `${base}${route}`) });
    } catch {
      status.textContent = 'Saving failed. The guide still works online.';
    }
  };

  save.addEventListener('click', () => void saveBundle());
  refresh?.addEventListener('click', async () => {
    if (window.caches) await caches.delete(BUNDLE_NAME);
    await saveBundle();
  });
  clear?.addEventListener('click', async () => {
    if (window.caches) await caches.delete(BUNDLE_NAME);
    await report();
  });

  // The worker says when every page is stored.
  navigator.serviceWorker?.addEventListener('message', (event) => {
    if (event.data?.type === 'universe-emergency-saved') void report();
  });

  void report();
}

autoMount('[data-offline-status]', mount);
