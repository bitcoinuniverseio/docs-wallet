/**
 * SafetyLab: a short practice game. Read a sample request, approve or reject
 * it, and see what mattered. Nothing here signs, sends or is stored. The page
 * also renders every request as static text for readers without JavaScript.
 */
import { render } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { autoMount } from './mount';

type Answer = 'approve' | 'reject';

interface Line {
  label: string;
  amount: number | null;
  yours?: boolean;
  flag?: boolean;
}

interface PracticeRequest {
  id: string;
  title: string;
  ask: string;
  from: Line[];
  to: Line[];
  fee: { amount: number; usual: number; flag?: boolean } | null;
  feeNote?: string;
  answer: Answer;
  why: string;
}

const sats = (value: number): string => `${value.toLocaleString('en-US')} sats`;

function indexFromHash(requests: PracticeRequest[]): number {
  const match = window.location.hash.match(/scenario=([a-z0-9-]+)/i);
  return match ? requests.findIndex((request) => request.id === match[1]) : -1;
}

function Row({ line, marked }: { line: Line; marked: boolean }) {
  return (
    <li class="u-lab-row" data-kind={line.yours ? 'yours' : 'other'} data-marked={marked ? '' : undefined}>
      <span class="u-lab-row__label">{line.label}</span>
      {line.amount !== null && <span class="u-lab-row__amount">{sats(line.amount)}</span>}
    </li>
  );
}

function Flow({ request, answered }: { request: PracticeRequest; answered: boolean }) {
  if (request.to.length === 0) {
    return (
      <div class="u-lab-unreadable" data-marked={answered ? '' : undefined}>
        <strong>Can't read this request</strong>
        <span>No amounts or addresses to show</span>
      </div>
    );
  }
  const { fee } = request;
  const parts = [
    ...request.to.map((line) => ({ kind: line.yours ? 'yours' : 'other', amount: line.amount ?? 0 })),
    ...(fee ? [{ kind: 'fee', amount: fee.amount }] : []),
  ];
  return (
    <div class="u-lab-flow">
      <section>
        <h4>From</h4>
        <ul>
          {request.from.map((line) => (
            <Row line={line} marked={false} />
          ))}
        </ul>
      </section>
      <section>
        <h4>To</h4>
        {parts.length > 1 && (
          <div class="u-lab-bar" aria-hidden="true">
            {parts.map((part) => (
              <span data-kind={part.kind} style={{ flexGrow: part.amount }} />
            ))}
          </div>
        )}
        <ul>
          {request.to.map((line) => (
            <Row line={line} marked={answered && Boolean(line.flag)} />
          ))}
          <li class="u-lab-row" data-kind="fee" data-marked={answered && fee?.flag ? '' : undefined}>
            <span class="u-lab-row__label">
              Network fee
              {fee && <small>usually about {sats(fee.usual)}</small>}
            </span>
            <span class="u-lab-row__amount">{fee ? sats(fee.amount) : request.feeNote}</span>
          </li>
        </ul>
      </section>
    </div>
  );
}

function Lab({ requests, base }: { requests: PracticeRequest[]; base: string }) {
  const [index, setIndex] = useState(() => Math.max(0, indexFromHash(requests)));
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [finished, setFinished] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    const onHash = () => {
      const found = indexFromHash(requests);
      if (found < 0) return;
      setFinished(false);
      setIndex(found);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [requests]);

  // Move focus with the reader, but never on first load.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [index, finished]);

  const request = requests[index];
  const given = answers[request.id];
  useEffect(() => {
    if (given && moved.current) next.current?.focus({ preventScroll: true });
  }, [given]);

  const isRight = (item: PracticeRequest) => answers[item.id] === item.answer;
  const open = (target: number) => {
    moved.current = true;
    setFinished(false);
    setIndex(target);
  };
  const decide = (answer: Answer) => {
    moved.current = true;
    setAnswers((current) => ({ ...current, [request.id]: answer }));
  };
  const goOn = () => {
    moved.current = true;
    const after = [...requests.keys()].map((step) => (index + 1 + step) % requests.length);
    const target = after.find((step) => !answers[requests[step].id]);
    if (target === undefined) setFinished(true);
    else setIndex(target);
  };
  const retry = (ids: string[]) => {
    moved.current = true;
    setAnswers((current) => Object.fromEntries(Object.entries(current).filter(([id]) => !ids.includes(id))));
    setFinished(false);
    setIndex(requests.findIndex((item) => ids.includes(item.id)));
  };

  const missed = requests.filter((item) => answers[item.id] && !isRight(item));
  const last = requests.every((item) => answers[item.id]);

  return (
    <div class="u-lab">
      <nav class="u-lab-steps" aria-label="Practice requests">
        {requests.map((item, step) => {
          const state = !answers[item.id] ? 'todo' : isRight(item) ? 'right' : 'missed';
          const said = state === 'todo' ? '' : state === 'right' ? ', right' : ', missed';
          return (
            <button
              type="button"
              data-state={state}
              aria-current={!finished && step === index ? 'step' : undefined}
              aria-label={`Request ${step + 1} of ${requests.length}${said}`}
              onClick={() => open(step)}
            />
          );
        })}
      </nav>

      {finished ? (
        <div class="u-lab-card u-lab-done">
          <h3 ref={heading} tabIndex={-1}>
            {requests.length - missed.length} of {requests.length} right
          </h3>
          {missed.length === 0 ? (
            <p>You checked who gets paid, what comes back and the fee. Do the same with real requests.</p>
          ) : (
            <>
              <p>Worth another look:</p>
              <ul>
                {missed.map((item) => (
                  <li>{item.title}</li>
                ))}
              </ul>
            </>
          )}
          <div class="u-lab-actions">
            {missed.length > 0 && (
              <button type="button" class="u-lab-primary" onClick={() => retry(missed.map((item) => item.id))}>
                Try again
              </button>
            )}
            <button type="button" onClick={() => retry(requests.map((item) => item.id))}>
              Start over
            </button>
          </div>
          <p>
            <a href={`${base}/simulator/`}>Try the wallet with sample data</a>
          </p>
        </div>
      ) : (
        <div class="u-lab-card">
          <p class="u-lab-tag">
            Sample request {index + 1} of {requests.length}
          </p>
          <h3 ref={heading} tabIndex={-1}>
            {request.ask}
          </h3>
          <Flow request={request} answered={Boolean(given)} />
          <div role="status">
            {given && (
              <div class="u-lab-result" data-state={isRight(request) ? 'right' : 'missed'}>
                <strong>
                  {isRight(request) ? 'Right' : 'Not this time'}: {request.answer === 'approve' ? 'approve it' : 'reject it'}
                </strong>
                <p>{request.why}</p>
              </div>
            )}
          </div>
          <div class="u-lab-actions">
            {given ? (
              <button ref={next} type="button" class="u-lab-primary" onClick={goOn}>
                {last ? 'See how you did' : 'Next request'}
              </button>
            ) : (
              <>
                <button type="button" onClick={() => decide('reject')}>
                  Reject
                </button>
                <button type="button" onClick={() => decide('approve')}>
                  Approve
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function mountSafetyLab(el: HTMLElement) {
  render(<Lab requests={JSON.parse(el.dataset.requests ?? '[]')} base={el.dataset.base ?? ''} />, el);
}

autoMount('[data-safety-lab]', mountSafetyLab);
