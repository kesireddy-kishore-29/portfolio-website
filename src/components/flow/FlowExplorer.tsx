/**
 * The interactive workflows, laid out like a course: the use cases as folders on the left (their runs inside, with
 * how many you have watched), the map in the middle (robots for agents, objects for the rest, messages travelling
 * between them, counters, evidence as it is written), and why each step matters on the right.
 * It plays on its own while on screen, through every run of every use case, and pauses when hidden, paused or stepped
 * by hand (buttons, the step rail, or the arrow keys, R to replay and Space to play or pause). 1× or 2× speed.
 * With reduced motion, nothing travels, moves or plays by itself.
 */
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from 'motion/react';
import {
  BotIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CodeXmlIcon,
  DatabaseIcon,
  FileTextIcon,
  FolderIcon,
  FolderOpenIcon,
  ListOrderedIcon,
  MailIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  ScanSearchIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  StethoscopeIcon,
  TerminalIcon,
  UserRoundIcon,
  WorkflowIcon,
  type LucideIcon,
} from 'lucide-react';
import FlowFigure from './FlowFigure';
import type { Flow, Hop, IconName, Step, Tone } from '../../lib/flows/types';
import { HARNESS_FLOW } from '../../lib/flows/harness';
import { SCHEDULE_FLOW } from '../../lib/flows/schedule';
import './flow-explorer.css';

const FLOWS: Record<string, Flow> = { harness: HARNESS_FLOW, schedule: SCHEDULE_FLOW };

const ICONS: Record<IconName, LucideIcon> = {
  user: UserRoundIcon,
  workflow: WorkflowIcon,
  sliders: SlidersHorizontalIcon,
  search: ScanSearchIcon,
  code: CodeXmlIcon,
  shield: ShieldCheckIcon,
  terminal: TerminalIcon,
  stethoscope: StethoscopeIcon,
  clock: ClockIcon,
  play: PlayIcon,
  database: DatabaseIcon,
  bot: BotIcon,
  mail: MailIcon,
};

// Timing at 1× (2× halves it)
const HOP_MS = 760; // one message, from leaving to the next one leaving
const END_HOLD = 3600; // on a run's last step before the next run
const readTime = (s: Step) => Math.min(5200, Math.max(2600, 1100 + (s.body.length + s.rule.length) * 15));
const EASE = [0.16, 1, 0.3, 1] as const;
const FOLDER_COLORS = ['#5fa77d', '#5b8fd6', '#e0a040', '#8f7ad6', '#d9684f', '#d77fa8'];

const pad = (n: number) => String(n).padStart(2, '0');
// 'UI · Healed' → 'Healed': the folder already says UI
const runName = (tab: string) => tab.split(' · ').pop() ?? tab;
const list = (v: string | string[]) => (Array.isArray(v) ? v : [v]);
const isSelf = (h: Hop) => list(h.from).join() === list(h.to).join();
// Every sender → receiver pair of a message
const pairsOf = (h: Hop): [string, string][] => {
  if (isSelf(h)) return [];
  const from = list(h.from);
  const to = list(h.to);
  if (from.length === 1) return to.map((t) => [from[0], t]);
  if (to.length === 1) return from.map((f) => [f, to[0]]);
  return from.map((f, i) => [f, to[i % to.length]]);
};
const edgeKey = (a: string, b: string) => [a, b].sort().join('|');

const toneOf = (label: string, value?: string): Tone | undefined => {
  if (!value || value === '—') return undefined;
  if (/^0\b/.test(value)) return 'task';
  if (/failed|still failing/i.test(label)) return 'fail';
  if (/rerun passed|passed/i.test(label)) return 'pass';
  if (/rejected|failed|stopped|bug|blocked|env|down/i.test(value)) return 'fail';
  if (/approved|verified|passed|healed|sent|all/i.test(value)) return 'pass';
  return 'task';
};

// A flow's runs, by the group they sit in
const groupsOf = (flow: Flow) =>
  [...new Set(flow.scenarios.map((s) => s.group))].map((name) => ({
    name,
    scenarios: flow.scenarios.flatMap((s, i) => (s.group === name ? [i] : [])),
  }));

const FlowExplorer = ({ flows: flowIds }: { flows: string[] }) => {
  const flows = flowIds.map((id) => FLOWS[id]);
  // Every run of every use case, in order: autoplay walks through all of them
  const runs = flows.flatMap((f, fi) => f.scenarios.map((_, si) => ({ fi, si })));
  const runOf = (fi: number, si: number) => runs.findIndex((r) => r.fi === fi && r.si === si);

  // Hooks
  const reduced = useReducedMotion() ?? false;

  // States
  const [run, setRun] = useState(0);
  const [index, setIndex] = useState(0);
  const [replay, setReplay] = useState(0);
  const [progress, setProgress] = useState({ key: '', hop: 0 });
  const [playing, setPlaying] = useState(true);
  const [fast, setFast] = useState(false);
  const [inView, setInView] = useState(false);
  const [mapSize, setMapSize] = useState({ w: 1000, h: 0 });
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set()); // runs watched to the end
  const [closed, setClosed] = useState<ReadonlySet<string>>(() => new Set()); // folders folded away

  // Refs
  const rootRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const filesRef = useRef<HTMLOListElement>(null);

  // Vars
  const { fi, si } = runs[run];
  const flow = flows[fi];
  const { nodes, scenarios } = flow;
  const groups = groupsOf(flow);
  const ids = Object.keys(nodes);
  const scenario = scenarios[si];
  const nextRun = (run + 1) % runs.length;
  const next = flows[runs[nextRun].fi].scenarios[runs[nextRun].si];
  const { steps } = scenario;
  const step = steps[index];
  const { hops } = step;
  const last = index === steps.length - 1;
  const speed = fast ? 2 : 1;
  const hopMs = HOP_MS / speed;
  const stepKey = `${run}-${index}-${replay}`;
  const hop = reduced ? hops.length : progress.key === stepKey ? progress.hop : 0;
  const done = hop >= hops.length;
  const moving = done ? undefined : hops[hop];
  const shownHop = Math.min(hop, hops.length - 1);
  const current = hops[shownHop];
  const settled = done ? index : index - 1; // the last step whose results count
  const phone = mapSize.w < 520;
  const chipsOnMap = mapSize.w >= 620;
  // Figures fit the map both ways: by its width, and by its height when the map fills the screen
  const blockSize = Math.round(
    Math.max(
      phone ? 50 : 60,
      Math.min(126, mapSize.w * (phone ? 0.17 : 0.105), mapSize.h > 0 ? mapSize.h * 0.27 : Infinity),
    ),
  );

  const metrics: Record<string, string> = {};
  for (let i = 0; i <= settled; i++) Object.assign(metrics, steps[i].metrics);
  const files = steps
    .slice(0, settled + 1)
    .flatMap((s, i) => (s.files ?? []).map((name) => ({ name, fresh: i === index })));
  const sentHops = hops.slice(0, done ? hops.length : hop + 1);
  const involved = new Set(sentHops.flatMap((h) => [...list(h.from), ...list(h.to)]));
  const usedEdges = new Set(sentHops.flatMap((h) => pairsOf(h).map(([a, b]) => edgeKey(a, b))));
  const activeEdges = new Set(current ? pairsOf(current).map(([a, b]) => edgeKey(a, b)) : []);
  const movingFrom = new Set(moving ? list(moving.from) : []);
  const movingTo = new Set(moving && !isSelf(moving) ? list(moving.to) : []);

  const pos = (id: string) => {
    const [x, y] = nodes[id][phone ? 'phone' : 'wide'];
    return { x, y };
  };
  const route = (h: Hop) =>
    h.route ??
    (isSelf(h)
      ? list(h.from)
          .map((id) => nodes[id].name)
          .join(', ')
      : `${list(h.from)
          .map((id) => nodes[id].name)
          .join(', ')} → ${list(h.to)
          .map((id) => nodes[id].name)
          .join(', ')}`);

  // Where a message's label sits: halfway along its lines, or beside the figures working on their own
  const chipAt = (h: Hop) => {
    if (isSelf(h)) {
      const points = list(h.from).map(pos);
      const x = points.reduce((sum, p) => sum + p.x, 0) / points.length;
      const y = points.reduce((sum, p) => sum + p.y, 0) / points.length;
      return { x, y: y > 55 ? y - 21 : y + 21 };
    }
    const mids = pairsOf(h).map(([a, b]) => ({ x: (pos(a).x + pos(b).x) / 2, y: (pos(a).y + pos(b).y) / 2 }));
    return {
      x: mids.reduce((sum, p) => sum + p.x, 0) / mids.length,
      y: mids.reduce((sum, p) => sum + p.y, 0) / mids.length,
    };
  };

  // Reduced motion: nothing plays by itself
  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  // Plays only while on screen in a visible tab
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let visible = false;
    const update = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.25 },
    );

    observer.observe(root);
    document.addEventListener('visibilitychange', update);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  // The map's own size decides the layout: phone positions, figure size, labels on the map or in a bar under it
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const observer = new ResizeObserver(([entry]) =>
      setMapSize({ w: entry.contentRect.width, h: entry.contentRect.height }),
    );
    observer.observe(map);

    return () => observer.disconnect();
  }, []);

  // The messages of a step travel one after another
  useEffect(() => {
    if (reduced || !inView || done) return;
    const timer = window.setTimeout(() => setProgress({ key: stepKey, hop: hop + 1 }), hopMs);
    return () => window.clearTimeout(timer);
  }, [reduced, inView, done, stepKey, hop, hopMs]);

  // Playing: read the step, then the next one; after the last, the next run (of the next use case, at the end)
  useEffect(() => {
    if (!playing || !inView || reduced || !done) return;
    const timer = window.setTimeout(
      () => {
        if (last) {
          setRun(nextRun);
          setIndex(0);
        } else {
          setIndex((i) => i + 1);
        }
      },
      (last ? END_HOLD : readTime(step)) / speed,
    );
    return () => window.clearTimeout(timer);
  }, [playing, inView, reduced, done, last, step, stepKey, nextRun, speed]);

  // A run counts as watched once its last step has played out
  useEffect(() => {
    if (last && done) setSeen((s) => (s.has(run) ? s : new Set(s).add(run)));
  }, [last, done, run]);

  // Phones: only the playing use case's folder starts open, so the map sits nearer the top
  useEffect(() => {
    if (window.matchMedia('(max-width: 640px)').matches) setClosed(new Set(flowIds.slice(1)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The folder of the run on screen is always open
  useEffect(() => {
    setClosed((c) => {
      if (!c.has(flow.id)) return c;
      const open = new Set(c);
      open.delete(flow.id);
      return open;
    });
  }, [flow.id]);

  // The newest evidence stays in view, inside the strip only
  useEffect(() => {
    const strip = filesRef.current;
    if (strip) strip.scrollTo({ left: strip.scrollWidth, behavior: reduced ? 'auto' : 'smooth' });
  }, [files.length, reduced]);

  // Handlers
  const clamp = (i: number) => Math.max(0, Math.min(steps.length - 1, i));
  const go = (target: number) => {
    setPlaying(false);
    setIndex(clamp(target));
  };
  const move = (delta: number) => {
    setPlaying(false);
    setIndex((i) => clamp(i + delta));
  };
  const chooseRun = (target: number) => {
    setPlaying(false);
    setRun(target);
    setIndex(0);
  };
  const toggleFolder = (id: string) =>
    setClosed((c) => {
      const nextClosed = new Set(c);
      if (!nextClosed.delete(id)) nextClosed.add(id);
      return nextClosed;
    });
  const replayStep = () => setReplay((r) => r + 1);
  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (last && done) setIndex(0);
    setPlaying(true);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const onButton = (event.target as HTMLElement).closest('button');

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'r' || event.key === 'R') {
      replayStep();
    } else if (event.key === ' ' && !onButton && !reduced) {
      event.preventDefault();
      togglePlay();
    }
  };

  const mapStyle = {
    '--ar': `100 / ${phone ? flow.aspect.phone : flow.aspect.wide}`,
    '--bw': `${blockSize}px`,
  } as CSSProperties;

  // One run's button in the sidebar
  const runButton = (f: number, s: number) => {
    const r = runOf(f, s);
    const sc = flows[f].scenarios[s];
    return (
      <li key={sc.id}>
        <button
          type='button'
          className='fx-run'
          data-tone={sc.outcome.tone}
          aria-pressed={r === run}
          onClick={() => chooseRun(r)}
        >
          <span className='fx-run-label'>{runName(sc.tab)}</span>
          {seen.has(r) && <CheckIcon className='fx-run-check' aria-label='watched' />}
        </button>
      </li>
    );
  };

  return (
    <LazyMotion features={domAnimation}>
      <div ref={rootRef} className='fx' onKeyDown={handleKeyDown}>
        {/* The use cases as folders, their runs inside, and how many you have watched */}
        <div className='fx-side' role='group' aria-label='Use cases and runs'>
          <div className='fx-side-head'>
            <FolderIcon className='fx-side-icon' aria-hidden='true' />
            <span>Workflows</span>
            <span className='fx-side-total'>{runs.length} runs</span>
          </div>

          <ol className='fx-folders'>
            {flows.map((f, i) => {
              const open = !closed.has(f.id);
              const fRuns = f.scenarios.map((_, s) => runOf(i, s));
              const watched = fRuns.filter((r) => seen.has(r)).length;
              const fGroups = groupsOf(f);

              return (
                <li
                  key={f.id}
                  className='fx-folder'
                  style={{ '--folder': FOLDER_COLORS[i % FOLDER_COLORS.length] } as CSSProperties}
                >
                  <button
                    type='button'
                    className='fx-folder-head'
                    aria-expanded={open}
                    onClick={() => toggleFolder(f.id)}
                  >
                    <ChevronDownIcon className='fx-folder-chevron' aria-hidden='true' />
                    <FolderOpenIcon className='fx-folder-icon' aria-hidden='true' />
                    <span className='fx-folder-name'>
                      {pad(i + 1)}. {f.folder}
                    </span>
                    <span className='fx-folder-count' aria-label={`${watched} of ${fRuns.length} watched`}>
                      {watched}/{fRuns.length}
                    </span>
                  </button>

                  <div className='fx-folder-body' hidden={!open}>
                    {fGroups.length > 1 ? (
                      fGroups.map((g, gi) => (
                        <div
                          key={g.name}
                          className='fx-sub'
                          style={{ '--folder': FOLDER_COLORS[(i + gi + 2) % FOLDER_COLORS.length] } as CSSProperties}
                        >
                          <p className='fx-sub-head'>
                            <FolderIcon className='fx-folder-icon' aria-hidden='true' />
                            <span className='fx-folder-name'>{g.name}</span>
                            <span className='fx-folder-count'>
                              {g.scenarios.filter((s) => seen.has(runOf(i, s))).length}/{g.scenarios.length}
                            </span>
                          </p>
                          <ul className='fx-runs'>{g.scenarios.map((s) => runButton(i, s))}</ul>
                        </div>
                      ))
                    ) : (
                      <ul className='fx-runs'>{f.scenarios.map((_, s) => runButton(i, s))}</ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div className='fx-side-foot'>
            <span>Progress</span>
            <span className='fx-side-bar' aria-hidden='true'>
              <span style={{ width: `${(seen.size / runs.length) * 100}%` }} />
            </span>
            <span>
              {seen.size} / {runs.length}
            </span>
          </div>
        </div>

        <div className='fx-main'>
          {/* Where you are, the use case, and the feature this run builds */}
          <header className='fx-head'>
            <p className='fx-crumbs'>
              <span>
                {pad(fi + 1)}. {flow.folder}
              </span>
              {groups.length > 1 && (
                <>
                  <span className='fx-sep'>/</span>
                  <span>{scenario.group}</span>
                </>
              )}
              <span className='fx-sep'>/</span>
              <span>
                Run {si + 1} of {scenarios.length}
              </span>
            </p>
            <div className='fx-title-row'>
              <h2 className='fx-heading'>{flow.title}</h2>
              <ul className='fx-badges'>
                <li>
                  <ListOrderedIcon size={13} strokeWidth={2.2} aria-hidden='true' /> {steps.length} steps
                </li>
                <li className='fx-outcome' data-tone={scenario.outcome.tone}>
                  {scenario.outcome.label}
                </li>
              </ul>
            </div>
            <p className='fx-feature'>
              <span className='fx-feature-tag'>{flow.featureLabel}</span> {scenario.feature}
            </p>
            <p className='fx-note'>{flow.note}</p>
          </header>

          <div
            className='fx-stage'
            tabIndex={0}
            aria-label={`${flow.label}, step ${index + 1} of ${steps.length}: ${step.title}. Arrow keys step, R replays, Space plays or pauses.`}
          >
            <div className='fx-stage-top'>
              <dl className='fx-metrics' style={{ '--n': flow.metrics.length } as CSSProperties}>
                {flow.metrics.map((label) => {
                  const value = metrics[label];
                  return (
                    <div key={label} data-tone={toneOf(label, value)}>
                      <dt>{label}</dt>
                      <dd>
                        <AnimatePresence mode='wait' initial={false}>
                          <m.span
                            key={value ?? 'none'}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            {value ?? '—'}
                          </m.span>
                        </AnimatePresence>
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <div className='fx-controls'>
                <button type='button' className='fx-ctl' onClick={replayStep} title='Replay (R)'>
                  <RotateCcwIcon size={14} strokeWidth={2} aria-hidden='true' />
                  <span className='fx-ctl-label'>Replay step</span>
                </button>
                {!reduced && (
                  <>
                    <button
                      type='button'
                      className='fx-ctl'
                      onClick={() => setFast((f) => !f)}
                      aria-label={fast ? 'Normal speed' : 'Double speed'}
                      title='Speed'
                    >
                      {speed}×
                    </button>
                    <button
                      type='button'
                      className='fx-ctl'
                      onClick={togglePlay}
                      title={playing ? 'Pause (Space)' : 'Play (Space)'}
                    >
                      {playing ? (
                        <PauseIcon size={14} strokeWidth={2} aria-hidden='true' />
                      ) : (
                        <PlayIcon size={14} strokeWidth={2} aria-hidden='true' />
                      )}
                      <span className='fx-ctl-label'>{playing ? 'Pause' : 'Play'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            <div ref={mapRef} className={`fx-map${phone ? ' is-phone' : ''}`} style={mapStyle} aria-hidden='true'>
              <svg className='fx-lines' viewBox='0 0 100 100' preserveAspectRatio='none'>
                {flow.edges.map(([a, b]) => {
                  const key = edgeKey(a, b);
                  const active = activeEdges.has(key);
                  return (
                    <line
                      key={key}
                      x1={pos(a).x}
                      y1={pos(a).y}
                      x2={pos(b).x}
                      y2={pos(b).y}
                      vectorEffect='non-scaling-stroke'
                      className={`fx-line${usedEdges.has(key) ? ' is-used' : ''}${active ? ' is-active' : ''}`}
                      data-tone={active ? (current?.tone ?? 'task') : undefined}
                    />
                  );
                })}
              </svg>

              {moving &&
                pairsOf(moving).map(([a, b]) => (
                  <m.span
                    key={`packet-${stepKey}-${hop}-${a}-${b}`}
                    className='fx-packet'
                    data-tone={moving.tone ?? 'task'}
                    initial={{ left: `${pos(a).x}%`, top: `${pos(a).y}%` }}
                    animate={{ left: `${pos(b).x}%`, top: `${pos(b).y}%` }}
                    transition={{ duration: (hopMs * 0.72) / 1000, ease: [0.65, 0, 0.35, 1] }}
                  />
                ))}

              {ids.map((id, i) => {
                const node = nodes[id];
                const { x, y } = pos(id);
                const state = movingFrom.has(id)
                  ? 'sending'
                  : movingTo.has(id)
                    ? 'receiving'
                    : involved.has(id)
                      ? 'lit'
                      : 'idle';
                return (
                  <div
                    key={`${flow.id}-${id}`}
                    className='fx-node'
                    data-state={state}
                    data-figure={node.figure}
                    data-dark={node.palette.dark ? '' : undefined}
                    style={{ left: `${x}%`, top: `${y}%`, '--delay': `${-((i * 0.53) % 3.2)}s` } as CSSProperties}
                  >
                    <span className='fx-ring' />
                    <span className='fx-block'>
                      <FlowFigure
                        figure={node.figure}
                        palette={node.palette}
                        Icon={node.figure === 'robot' ? ICONS[node.icon] : undefined}
                        still={reduced}
                      />
                    </span>
                    <span className='fx-label'>
                      <strong>{node.name}</strong>
                      <span className='fx-role'>{node.role}</span>
                    </span>
                  </div>
                );
              })}

              <AnimatePresence>
                {chipsOnMap && current && (
                  <m.span
                    key={`chip-${stepKey}-${shownHop}`}
                    className='fx-chip'
                    data-tone={current.tone ?? 'task'}
                    style={{ left: `${chipAt(current).x}%`, top: `${chipAt(current).y}%`, x: '-50%', y: '-50%' }}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.28, ease: EASE }}
                  >
                    {current.label}
                  </m.span>
                )}
              </AnimatePresence>
            </div>

            {!chipsOnMap && current && (
              <p className='fx-bar' data-tone={current.tone ?? 'task'} aria-hidden='true'>
                <span className='fx-bar-route'>{route(current)}</span>
                <span className='fx-bar-msg'>{current.label}</span>
              </p>
            )}

            <div className='fx-session'>
              <span className='fx-session-tag'>
                <FolderOpenIcon size={14} strokeWidth={2} aria-hidden='true' /> {flow.filesLabel}
              </span>
              <ol ref={filesRef} className='fx-files' aria-label='Evidence written so far'>
                {files.length === 0 && <li className='fx-file is-empty'>empty</li>}
                <AnimatePresence initial={false}>
                  {files.map((f) => (
                    <m.li
                      key={f.name}
                      className={`fx-file${f.fresh ? ' is-fresh' : ''}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <FileTextIcon size={12} strokeWidth={2} aria-hidden='true' />
                      {f.name}
                    </m.li>
                  ))}
                </AnimatePresence>
              </ol>
            </div>

            <ul className='fx-legend' aria-label='Message colours'>
              <li data-tone='task'>task</li>
              <li data-tone='pass'>approved · passed</li>
              <li data-tone='fail'>rejected · failed</li>
              <li data-tone='ask'>to or from a person</li>
            </ul>
          </div>

          {/* The steps of this run, named */}
          <div className='fx-rail-card'>
            <div className='fx-rail-head'>
              <span>In this run</span>
              <span>
                Step {index + 1} of {steps.length}
              </span>
            </div>
            <ol className='fx-rail' aria-label='Steps' style={{ '--n': steps.length } as CSSProperties}>
              {steps.map((s, i) => (
                <li key={`${run}-${i}`}>
                  <button
                    type='button'
                    className='fx-step'
                    data-state={i < index ? 'past' : i === index ? 'current' : 'next'}
                    aria-current={i === index ? 'step' : undefined}
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    title={s.title}
                    onClick={() => go(i)}
                  >
                    <span className='fx-dot'>{i + 1}</span>
                    <span className='fx-step-label'>{s.phase}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className='fx-panel' aria-live={playing ? 'off' : 'polite'}>
          <div className='fx-panel-head'>
            <span>
              Step {index + 1} / {steps.length}
            </span>
            <span className='fx-phase' data-tone={step.tone ?? 'task'}>
              {step.phase}
            </span>
          </div>

          <AnimatePresence mode='wait' initial={false}>
            <m.div
              key={`${run}-${index}`}
              className='fx-panel-body'
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <h3 className='fx-title'>{step.title}</h3>
              <p className='fx-body'>{step.body}</p>
              <div className='fx-rule'>
                <ShieldCheckIcon size={16} strokeWidth={2} aria-hidden='true' />
                <div>
                  <span>Guardrail</span>
                  <p>{step.rule}</p>
                </div>
              </div>
              <ol className='fx-msgs' aria-label='Messages in this step'>
                {hops.map((h, i) => (
                  <li
                    key={i}
                    data-tone={h.tone ?? 'task'}
                    data-state={done || i < hop ? 'sent' : i === hop ? 'sending' : 'waiting'}
                  >
                    <span className='fx-route'>{route(h)}</span>
                    <span className='fx-msg'>{h.label}</span>
                  </li>
                ))}
              </ol>
            </m.div>
          </AnimatePresence>

          <div className='fx-nav'>
            <button type='button' className='fx-btn' onClick={() => move(-1)} disabled={index === 0}>
              <ChevronLeftIcon size={16} strokeWidth={2} aria-hidden='true' /> Back
            </button>
            <button type='button' className='fx-btn primary' onClick={() => (last ? chooseRun(nextRun) : move(1))}>
              <span className='fx-btn-text'>{last ? `Next: ${runName(next.tab)}` : 'Next'}</span>
              <ChevronRightIcon size={16} strokeWidth={2} aria-hidden='true' />
            </button>
          </div>
          <p className='fx-keys' aria-hidden='true'>
            <kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> play / pause
          </p>
        </aside>
      </div>
    </LazyMotion>
  );
};

export default FlowExplorer;
