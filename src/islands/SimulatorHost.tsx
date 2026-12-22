/**
 * SimulatorHost: embeds the wallet documentation simulator in the narrowest
 * sandbox that can run it. The frame has allow-scripts only: no same-origin,
 * no forms, no popups, no navigation of the parent. The postMessage bridge is
 * validated and allowlisted on both ends; unknown messages are dropped.
 */
import { render } from 'preact';
import { autoMount } from './mount';
import { useEffect, useRef, useState } from 'preact/hooks';

interface Scenario {
  id: string;
  title: string;
  description: string;
}

function Host({
  scenarios,
  artifactPath,
  initialScenario,
  walletVersion,
}: {
  scenarios: Scenario[];
  artifactPath: string;
  initialScenario: string;
  walletVersion: string;
}) {
  const [scenario, setScenario] = useState(initialScenario);
  const [status, setStatus] = useState('Loading the wallet…');
  const frameRef = useRef<HTMLIFrameElement>(null);

  const frameSrc = `${artifactPath}index.html#/scenario=${scenario}`;

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; scenarioId?: string; route?: string } | null;
      if (!data || typeof data !== 'object') return;
      // Only accept messages that name themselves as simulator events.
      if (typeof data.type !== 'string' || !data.type.startsWith('simulator-')) return;
      switch (data.type) {
        case 'simulator-ready':
          setStatus('Ready. Tap anything.');
          break;
        case 'simulator-route':
          setStatus('Ready. Tap anything.');
          break;
        case 'simulator-ack':
          break;
        default:
          // Unknown types are ignored, never replayed or stored.
          break;
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [scenario]);

  const announce = (text: string) => {
    frameRef.current?.contentWindow?.postMessage({ type: 'simulator-announce', text }, '*');
    setStatus(text);
  };

  return (
    <div class="u-simhost">
      <p class="u-simhost__status" role="status">
        {status}
      </p>
      <div class="u-explorer__toolbar">
        <label for="u-sim-scenario" style={{ alignSelf: 'center', fontSize: '0.88rem' }}>
          Screen
        </label>
        <select
          id="u-sim-scenario"
          value={scenario}
          onChange={(event) => setScenario((event.target as HTMLSelectElement).value)}
        >
          {scenarios.map((candidate) => (
            <option value={candidate.id}>{candidate.title}</option>
          ))}
        </select>
        <button
          type="button"
          class="u-button"
          onClick={() => frameRef.current?.contentWindow?.postMessage({ type: 'simulator-reset' }, '*')}
        >
          Reset
        </button>
        <select
          aria-label="Simulator appearance"
          onChange={(event) =>
            frameRef.current?.contentWindow?.postMessage({ type: 'simulator-set-theme', theme: (event.target as HTMLSelectElement).value }, '*')
          }
        >
          <option value="">Appearance…</option>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="oled">OLED black</option>
        </select>
      </div>

      <div class="u-simhost__frame-wrap">
        <p class="u-simhost__sample">
          <span class="u-badge u-badge--caution">
            <span class="u-badge-dot" aria-hidden="true" />
            Sample data
          </span>
          <span>Nothing here is real or sent.</span>
        </p>
        <iframe
          ref={frameRef}
          key={scenario}
          src={frameSrc}
          title={`Universe Wallet documentation simulator: ${scenarios.find((candidate) => candidate.id === scenario)?.title ?? scenario}`}
          sandbox="allow-scripts"
          loading="lazy"
          class="u-simhost__frame"
        />
      </div>
    </div>
  );
}

export function mountSimulatorHost(el: HTMLElement) {
  const scenarios = JSON.parse(el.dataset.scenarios ?? '[]') as Scenario[];
  // The site is static, so ?scenario= links from journeys and the scenario
  // list are read here at runtime. Only known scenario ids are accepted.
  const requested = new URLSearchParams(window.location.search).get('scenario');
  const fromUrl = scenarios.find((candidate) => candidate.id === requested)?.id;
  render(
    <Host
      scenarios={scenarios}
      artifactPath={el.dataset.artifact ?? '/simulator/'}
      initialScenario={fromUrl ?? el.dataset.scenario ?? 'first-launch'}
      walletVersion={el.dataset.walletVersion ?? ''}
    />,
    el,
  );
}


autoMount("[data-simulator-host]", mountSimulatorHost);
