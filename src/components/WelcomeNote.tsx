/**
 * A short personal note that opens over the home page on every visit (a refresh, or coming back with the browser's
 * Back button, too), once the ink intro has opened onto the hero.
 * It closes one way only: the visitor ticks the box, then presses OK. There is no close button and Escape does
 * nothing. While it is open the rest of the page is inert and does not scroll.
 * It rises in, its journey draws from one stop to the next, and the signature writes itself. With reduced motion it
 * only fades.
 */
import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useAnimationControls,
  useReducedMotion,
  type Variants,
} from 'motion/react';
import { ArrowRightIcon, BotIcon, ListChecksIcon, WorkflowIcon } from 'lucide-react';
import './welcome-note.css';

type Stop = { when: string; title: string; text: string };

export type WelcomeContent = {
  eyebrow: string;
  title: string;
  lead: string;
  journeyLabel: string;
  journey: Stop[];
  body: string;
  quote: string;
  roles: { label: string; intro: string; items: string[]; note: string };
  thanks: string;
  signature: string;
  confirm: string;
  hint: string;
  ok: string;
};

type Props = { content: WelcomeContent; role: string; avatar?: string };

// One icon per stop of the journey: testing, workflows, agents
const ICONS = [ListChecksIcon, WorkflowIcon, BotIcon];

// How long after the hero is showing the note opens, in ms
const OPEN_DELAY = 650;
// The longest the note waits for the intro, in ms, so it always opens
const INTRO_CAP = 7000;
// From this width up the whole note fits the window, scaled down a little when the window is short; below it, it scrolls
const FIT_FROM = 700;

const EASE = [0.16, 1, 0.3, 1] as const;

const overlay: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.45, ease: 'easeOut' } },
  gone: {
    opacity: 0,
    transition: { duration: 0.35, ease: 'easeIn', delay: 0.1 },
  },
};

const card: Variants = {
  hidden: { opacity: 0, y: 56, scale: 0.94, rotateX: 12 },
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 20,
      mass: 0.9,
      opacity: { duration: 0.4 },
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  gone: {
    opacity: 0,
    y: 32,
    scale: 0.95,
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const title: Variants = { shown: { transition: { staggerChildren: 0.06 } } };

const word: Variants = {
  hidden: { y: '110%' },
  shown: { y: '0%', transition: { duration: 0.7, ease: EASE } },
};

const journey: Variants = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    transition: { duration: 0.3, staggerChildren: 0.45, delayChildren: 0.2 },
  },
};

const stop: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const dot: Variants = {
  hidden: { scale: 0.4 },
  shown: {
    scale: 1,
    transition: { type: 'spring', stiffness: 380, damping: 16 },
  },
};

// The line to the next stop fills while the next stop is on its way
const segment: Variants = {
  hidden: { scale: 0 },
  shown: {
    scale: 1,
    transition: { delay: 0.12, duration: 0.33, ease: 'easeInOut' },
  },
};

const chips: Variants = {
  shown: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
};

const chip: Variants = {
  hidden: { opacity: 0, y: 6, scale: 0.85 },
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 320, damping: 20 },
  },
};

// Roles that bring AI or agents in get the accent
const AI_ROLE = /\bAI\b|agent/i;

const flourish: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: {
    pathLength: 1,
    opacity: 1,
    transition: { delay: 0.5, duration: 0.9, ease: 'easeInOut' },
  },
};

/** Calls back once the hero's ink intro has opened (or straight away when it is skipped), with a cap */
const afterIntro = (callback: () => void) => {
  const started = Date.now();

  const introGone = () => {
    const splash = document.querySelector('.ea-splash');

    return !splash || getComputedStyle(splash).display === 'none';
  };

  if (introGone()) {
    callback();

    return () => {};
  }

  const timer = window.setInterval(() => {
    if (introGone() || Date.now() - started > INTRO_CAP) {
      window.clearInterval(timer);
      callback();
    }
  }, 120);

  return () => window.clearInterval(timer);
};

const WelcomeNote = ({ content, role, avatar }: Props) => {
  // States
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [nudged, setNudged] = useState(false);
  const [fit, setFit] = useState({ scale: 1, height: 0 });

  // Refs
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Hooks
  const titleId = useId();
  const hintId = useId();
  const journeyId = useId();
  const rolesId = useId();
  const checkControls = useAnimationControls();
  const prefersReduced = useReducedMotion();

  // Opens on every load of the page, once the intro is out of the way
  useEffect(() => {
    setMounted(true);

    let timer = 0;
    const stopWaiting = afterIntro(() => {
      timer = window.setTimeout(() => setOpen(true), OPEN_DELAY);
    });

    return () => {
      stopWaiting();
      window.clearTimeout(timer);
    };
  }, []);

  // Coming back with Back or Forward can restore the page as it was left, closed: open it again
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;

      setChecked(false);
      setNudged(false);
      window.setTimeout(() => setOpen(true), OPEN_DELAY);
    };

    window.addEventListener('pageshow', handlePageShow);

    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  // While open, the page behind is inert and still, and the note takes the focus
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const { body } = document;
    const scrollbar = window.innerWidth - root.clientWidth;
    const previous = {
      overflow: root.style.overflow,
      padding: body.style.paddingRight,
    };

    root.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    const behind = [...body.children].filter(
      (element) => element !== overlayRef.current && !element.hasAttribute('inert'),
    );

    behind.forEach((element) => element.setAttribute('inert', ''));

    const frame = window.requestAnimationFrame(() => cardRef.current?.focus({ preventScroll: true }));

    return () => {
      window.cancelAnimationFrame(frame);
      root.style.overflow = previous.overflow;
      body.style.paddingRight = previous.padding;
      behind.forEach((element) => element.removeAttribute('inert'));
    };
  }, [open]);

  // On a laptop or desktop the note never scrolls: when the window is too short for it, it scales down to fit
  useLayoutEffect(() => {
    if (!open) return;

    const measure = () => {
      const card = cardRef.current;

      if (!card || window.innerWidth < FIT_FROM) {
        setFit({ scale: 1, height: 0 });

        return;
      }

      // offsetHeight is the card's own height, untouched by any scaling
      const room = window.innerHeight - 32;
      const height = card.offsetHeight;

      setFit({ scale: Math.min(1, room / height), height });
    };

    measure();

    const observer = new ResizeObserver(measure);

    if (cardRef.current) observer.observe(cardRef.current);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [open]);

  const handleConfirm = useCallback(() => {
    if (checked) {
      setOpen(false);

      return;
    }

    // Not ticked yet: the box asks for it
    setNudged(true);
    checkControls.start({
      x: [0, -9, 9, -6, 6, -3, 0],
      transition: { duration: 0.45 },
    });
  }, [checked, checkControls]);

  const handleCheck = (value: boolean) => {
    setChecked(value);
    if (value) setNudged(false);
  };

  if (!mounted) return null;

  const words = content.title.split(' ');

  return createPortal(
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion='user'>
        <AnimatePresence>
          {open && (
            <m.div
              key='welcome'
              ref={overlayRef}
              className='wn'
              variants={overlay}
              initial='hidden'
              animate='shown'
              exit='gone'
            >
              <div className='wn-backdrop' aria-hidden='true' />

              {/* Scaled down when needed; the negative margins shrink its box to match, so it stays centred */}
              <div
                className='wn-fit'
                style={
                  fit.scale < 1
                    ? { transform: `scale(${fit.scale})`, marginBlock: `${(fit.height * (fit.scale - 1)) / 2}px` }
                    : undefined
                }
              >
                <m.div
                  ref={cardRef}
                  className='wn-card'
                  role='dialog'
                  aria-modal='true'
                  aria-labelledby={titleId}
                  tabIndex={-1}
                  variants={card}
                >
                  <span className='wn-glow' aria-hidden='true' />

                  {/* Two columns on wide screens: who and the journey, then the note, roles and sign-off */}
                  <div className='wn-cols'>
                    <div className='wn-col'>
                      <m.header className='wn-head' variants={item}>
                        {avatar && (
                          <span
                            className='wn-avatar'
                            style={{ backgroundImage: `url(${avatar})` }}
                            aria-hidden='true'
                          />
                        )}
                        <span className='wn-from'>
                          <span className='wn-eyebrow'>
                            <span className='wn-live' aria-hidden='true' />
                            {content.eyebrow}
                          </span>
                          <span className='wn-role'>{role}</span>
                        </span>
                      </m.header>

                      <m.h2 id={titleId} className='wn-title' variants={title}>
                        {/* The spaces sit between the masks: inside an inline-block a trailing space would collapse */}
                        {words.slice(0, -1).map((text, index) => (
                          <Fragment key={`${text}-${index}`}>
                            <span className='wn-word'>
                              <m.span variants={word}>{text}</m.span>
                            </span>{' '}
                          </Fragment>
                        ))}
                        {/* The last word and the wave stay together on one line */}
                        <span className='wn-last'>
                          <span className='wn-word'>
                            <m.span className='wn-accent' variants={word}>
                              {words.at(-1)}
                            </m.span>
                          </span>
                          <m.span
                            className='wn-wave'
                            aria-hidden='true'
                            initial={{ opacity: 0, scale: 0.4 }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              rotate: prefersReduced ? 0 : [0, 18, -8, 18, -4, 12, 0],
                            }}
                            transition={{
                              opacity: { delay: 0.6, duration: 0.3 },
                              scale: {
                                delay: 0.6,
                                type: 'spring',
                                stiffness: 300,
                                damping: 14,
                              },
                              rotate: {
                                delay: 0.9,
                                duration: 1.4,
                                ease: 'easeInOut',
                              },
                            }}
                          >
                            👋
                          </m.span>
                        </span>
                      </m.h2>

                      <m.p className='wn-lead' variants={item}>
                        {content.lead}
                      </m.p>

                      <m.h3 id={journeyId} className='wn-label' variants={item}>
                        {content.journeyLabel}
                      </m.h3>

                      <m.ol className='wn-journey' aria-labelledby={journeyId} variants={journey}>
                        {content.journey.map((entry, index) => {
                          const Icon = ICONS[index] ?? BotIcon;
                          const last = index === content.journey.length - 1;

                          return (
                            <m.li key={entry.title} className='wn-stop' data-now={last || undefined} variants={stop}>
                              {!last && <m.span className='wn-segment' variants={segment} aria-hidden='true' />}
                              <m.span className='wn-dot' variants={dot} aria-hidden='true'>
                                <Icon />
                              </m.span>
                              <span className='wn-stop-text'>
                                <span className='wn-when'>{entry.when}</span>
                                <strong className='wn-stop-title'>{entry.title}</strong>
                                <span className='wn-stop-detail'>{entry.text}</span>
                              </span>
                            </m.li>
                          );
                        })}
                      </m.ol>
                    </div>

                    <div className='wn-col'>
                      <m.p className='wn-body' variants={item}>
                        {content.body}
                      </m.p>

                      <m.blockquote className='wn-quote' variants={item}>
                        {content.quote}
                      </m.blockquote>

                      <m.section className='wn-roles' aria-labelledby={rolesId} variants={item}>
                        <h3 id={rolesId} className='wn-label'>
                          {content.roles.label}
                        </h3>
                        <p className='wn-roles-intro'>{content.roles.intro}</p>
                        <m.ul className='wn-chips' variants={chips}>
                          {content.roles.items.map((role) => (
                            <m.li
                              key={role}
                              className='wn-chip'
                              data-ai={AI_ROLE.test(role) || undefined}
                              variants={chip}
                            >
                              {role}
                            </m.li>
                          ))}
                        </m.ul>
                        <p className='wn-roles-note'>{content.roles.note}</p>
                      </m.section>

                      <m.div className='wn-sign' variants={item}>
                        <span className='wn-thanks'>{content.thanks}</span>
                        <span className='wn-signature'>
                          <span>— {content.signature}</span>
                          <svg viewBox='0 0 120 14' aria-hidden='true' focusable='false'>
                            <m.path d='M3 9 C 22 3, 34 13, 52 7 S 84 3, 100 8 S 112 9, 117 5' variants={flourish} />
                          </svg>
                        </span>
                      </m.div>
                    </div>
                  </div>

                  <m.footer className='wn-foot' variants={item}>
                    <m.label
                      className='wn-check'
                      data-checked={checked || undefined}
                      data-nudged={nudged || undefined}
                      animate={checkControls}
                    >
                      <input
                        type='checkbox'
                        className='wn-check-input'
                        checked={checked}
                        onChange={(event) => handleCheck(event.target.checked)}
                      />
                      <span className='wn-box' aria-hidden='true'>
                        <svg viewBox='0 0 24 24' focusable='false'>
                          <m.path
                            d='M5 12.5 L10 17.5 L19.5 7'
                            initial={false}
                            animate={{
                              pathLength: checked ? 1 : 0,
                              opacity: checked ? 1 : 0,
                            }}
                            transition={{ duration: 0.28, ease: 'easeOut' }}
                          />
                        </svg>
                      </span>
                      <span className='wn-check-label'>{content.confirm}</span>
                    </m.label>

                    <span className='wn-actions'>
                      <AnimatePresence initial={false}>
                        {!checked && (
                          <m.span
                            id={hintId}
                            className='wn-hint'
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                          >
                            {content.hint}
                          </m.span>
                        )}
                      </AnimatePresence>

                      <m.button
                        type='button'
                        className='wn-ok'
                        aria-disabled={!checked}
                        aria-describedby={checked ? undefined : hintId}
                        onClick={handleConfirm}
                        whileTap={checked ? { scale: 0.96 } : undefined}
                      >
                        <span>{content.ok}</span>
                        <ArrowRightIcon aria-hidden='true' />
                      </m.button>
                    </span>
                  </m.footer>
                </m.div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>,
    document.body,
  );
};

export default WelcomeNote;
