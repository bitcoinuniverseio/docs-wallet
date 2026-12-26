/**
 * AtlasExplorer: filter and search over every verified capture, with deep
 * links. The page also renders a complete static listing below this island, so
 * the atlas is fully usable without JavaScript.
 */
import { render } from 'preact';
import { autoMount } from './mount';
import { useEffect, useMemo, useState } from 'preact/hooks';

interface Capture {
  captureId: string;
  publicTitle: string;
  caption: string;
  workflow: string;
  state: string;
  theme: string;
  riskLevel: string;
  releaseId: string;
  walletVersion: string;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
  imageWebp?: string;
  consumers: string[];
}

const FIRST = ['home', 'receive', 'send', 'connection-approval', 'history'];

/** 'install-and-onboarding' reads as 'Install and onboarding'. */
function plain(id: string): string {
  if (id === 'oled') return 'OLED black';
  if (id === 'nft-gallery') return 'Collectibles';
  const words = id.replace(/-/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function Explorer({ captures, base }: { captures: Capture[]; base: string }) {
  const [query, setQuery] = useState('');
  const [workflow, setWorkflow] = useState('');
  const [theme, setTheme] = useState('');
  const [deepLink, setDeepLink] = useState<string | null>(null);

  useEffect(() => {
    const read = () => {
      const match = window.location.hash.match(/capture=([a-z0-9-]+)/i);
      setDeepLink(match ? match[1] : null);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const showAll = () => {
    setDeepLink(null);
    window.history.replaceState(null, '', window.location.pathname);
  };

  const workflows = useMemo(() => [...new Set(captures.map((capture) => capture.workflow))].sort(), [captures]);
  const themes = useMemo(() => [...new Set(captures.map((capture) => capture.theme))].sort(), [captures]);

  // The same screen is captured at several widths. Browsing shows it once, and
  // the screens people use every day come first.
  const browse = useMemo(() => {
    const widest = captures.filter(
      (capture) =>
        !/--360$/.test(capture.captureId) ||
        !captures.some((other) => other.captureId === capture.captureId.replace(/--360$/, '--400')),
    );
    const rank = (capture: Capture) => {
      if (capture.captureId.startsWith('home-populated')) return -1;
      const at = FIRST.indexOf(capture.workflow);
      return at === -1 ? FIRST.length : at;
    };
    return widest.slice().sort((a, b) => rank(a) - rank(b));
  }, [captures]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (deepLink ? captures : browse).filter((capture) => {
      if (deepLink) return capture.captureId === deepLink;
      if (workflow && capture.workflow !== workflow) return false;
      if (theme && capture.theme !== theme) return false;
      if (!needle) return true;
      return (
        capture.publicTitle.toLowerCase().includes(needle) ||
        capture.caption.toLowerCase().includes(needle) ||
        capture.state.toLowerCase().includes(needle) ||
        capture.workflow.toLowerCase().includes(needle)
      );
    });
  }, [captures, browse, query, workflow, theme, deepLink]);

  return (
    <div class="u-explorer" data-atlas-explorer>
      <div class="u-explorer__toolbar">
        <input
          type="search"
          placeholder="Search screens"
          aria-label="Search screens"
          value={deepLink ? '' : query}
          onInput={(event) => {
            if (deepLink) showAll();
            setQuery((event.target as HTMLInputElement).value);
          }}
        />
        <select value={workflow} onChange={(event) => setWorkflow((event.target as HTMLSelectElement).value)} aria-label="Topic">
          <option value="">All topics</option>
          {workflows.map((name) => (
            <option value={name}>{plain(name)}</option>
          ))}
        </select>
        <select value={theme} onChange={(event) => setTheme((event.target as HTMLSelectElement).value)} aria-label="Filter by theme">
          <option value="">All themes</option>
          {themes.map((name) => (
            <option value={name}>{plain(name)}</option>
          ))}
        </select>
      </div>

      <p role="status" style={{ margin: '0 0 0.6rem', fontSize: '0.85rem', color: 'var(--u-dim)' }}>
        {deepLink ? (
          <button type="button" class="u-button" onClick={showAll}>
            Show all {browse.length} screens
          </button>
        ) : (
          `${filtered.length} of ${browse.length} screens`
        )}
      </p>

      <ul class={deepLink ? 'u-atlas-grid u-atlas-grid--one' : 'u-atlas-grid'}>
        {filtered.map((capture) => {
          const imgSrc = `${base}/${capture.imageWebp || `captures/${capture.captureId}.webp`}`;
          return (
            <li key={capture.captureId}>
              <a href={`${base}/atlas/#capture=${capture.captureId}`} class="u-atlas-card">
                <div class="u-atlas-card__thumb">
                  <img
                    src={imgSrc}
                    alt={capture.caption || capture.publicTitle}
                    loading="lazy"
                    width={capture.intrinsicWidth || 360}
                    height={capture.intrinsicHeight || 720}
                  />
                </div>
                <div class="u-atlas-card__body">
                  <span class="u-atlas-card__title">{capture.publicTitle}</span>
                  <span class="u-atlas-card__meta">
                    {plain(capture.workflow)} · {plain(capture.theme)}
                  </span>
                  <span class="u-atlas-card__caption">{capture.caption}</span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
      {filtered.length === 0 && <p class="u-explorer__empty">No screen matches. Try another word or topic.</p>}
    </div>
  );
}

export function mountAtlas(el: HTMLElement) {
  const captures = JSON.parse(el.dataset.captures ?? '[]') as Capture[];
  const base = el.dataset.base ?? '';
  render(<Explorer captures={captures} base={base} />, el);
}


autoMount("[data-atlas-mount]", mountAtlas);
