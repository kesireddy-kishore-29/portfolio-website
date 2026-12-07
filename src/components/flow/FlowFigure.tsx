/**
 * The figures on a flow map, drawn isometric in a 100 × 100 box with ink outlines: a robot for every agent (it
 * hovers, blinks, and waves while it sends), and objects for everything else: a laptop for you, a config file, an
 * alarm clock, a CI server, a database and an envelope. Animation is CSS (flow-explorer.css), except the clock's
 * hands; with `still`, nothing moves.
 */
import type { LucideIcon } from 'lucide-react';
import type { Figure, Palette } from '../../lib/flows/types';

const K = 0.55; // the slope of an isometric edge
type Pt = [number, number];
const pts = (...list: Pt[]) => list.map(([x, y]) => `${+x.toFixed(2)},${+y.toFixed(2)}`).join(' ');

// The two faces you can stand flat things on: front-left (rises to the left) and front-right
const leftFace = (x: number, y: number) => `matrix(1 ${K} 0 1 ${x} ${y})`;
const topFace = (x: number, y: number) => `matrix(1 ${K} 1 ${-K} ${x} ${y})`;

/** A box from its top front-left corner: w along the left face, d along the right face, h down */
const Box = ({
  x,
  y,
  w,
  d,
  h,
  palette,
}: {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  palette: Palette;
}) => {
  const a: Pt = [x, y];
  const b: Pt = [x + w, y + K * w];
  const c: Pt = [x + w + d, y + K * (w - d)];
  const e: Pt = [x + d, y - K * d];
  const down = ([px, py]: Pt): Pt => [px, py + h];
  return (
    <>
      <polygon className='o' points={pts(a, b, down(b), down(a))} fill={palette.left} />
      <polygon className='o' points={pts(b, c, down(c), down(b))} fill={palette.right} />
      <polygon className='o' points={pts(a, b, c, e)} fill={palette.top} />
    </>
  );
};

const SLAB: Palette = { top: '#f6eedd', left: '#e5d7bc', right: '#d4c19e' };

/** The low platform objects stand on; its top's middle is at (50, 68) */
const Slab = ({ palette = SLAB }: { palette?: Palette }) => <Box x={20} y={68} w={30} d={30} h={6} palette={palette} />;

const Shadow = ({ rx = 38 }: { rx?: number }) => <ellipse className='fx-shadow' cx='50' cy='90' rx={rx} ry='8' />;

/* ───────── An agent ───────── */
const Robot = ({ palette, Icon }: { palette: Palette; Icon?: LucideIcon }) => {
  const dark = palette.dark;
  return (
    <>
      <Shadow rx={34} />
      {/* The pad it hovers over, glowing under it */}
      <path className='o' d='M20 83 L20 87 A30 9 0 0 0 80 87 L80 83 Z' fill={dark ? '#2a2420' : '#d9ccb4'} />
      <ellipse className='o' cx='50' cy='83' rx='30' ry='9' fill={dark ? '#3a332e' : '#efe6d4'} />
      <ellipse className='fx-glow' cx='50' cy='83' rx='16' ry='4.6' />

      <g className='fx-bot'>
        {/* Body, chest plate with the role's icon */}
        <Box x={31} y={39} w={24} d={14} h={20} palette={palette} />
        <g transform={leftFace(31, 39)}>
          <rect
            className='o thin'
            x='4'
            y='4'
            width='16'
            height='12'
            rx='3'
            fill={dark ? '#4a413b' : '#ffffff'}
            fillOpacity={dark ? 1 : 0.6}
          />
          {Icon && <Icon className='fx-chest' x={6.5} y={4.5} width={11} height={11} strokeWidth={2.6} />}
        </g>
        <rect className='o fx-arm fx-arm-l' x='25.5' y='41' width='6' height='17' rx='3' fill={palette.left} />
        <rect className='o fx-arm fx-arm-r' x='68.5' y='46' width='6' height='17' rx='3' fill={palette.right} />
        <rect className='o' x='46.5' y='35.5' width='7' height='7' rx='1.5' fill={palette.right} />

        {/* Head: visor with eyes and a smile, an ear, an antenna that lights up */}
        <g className='fx-head'>
          <rect className='o' x='25' y='22' width='3.6' height='9' rx='1.6' fill={palette.right} />
          <Box x={28} y={16} w={28} d={16} h={18} palette={palette} />
          <line className='fx-stem' x1='50' y1='19.3' x2='50' y2='7' />
          <circle className='o fx-antenna' cx='50' cy='5' r='3.2' />
          <g transform={leftFace(28, 16)}>
            <rect
              className='o thin'
              x='3'
              y='3'
              width='22'
              height='11.5'
              rx='3.5'
              fill={dark ? '#0b0908' : '#1d1916'}
            />
            <ellipse className='fx-eye' cx='9.5' cy='8.6' rx='2.4' ry='2.9' />
            <ellipse className='fx-eye' cx='18.5' cy='8.6' rx='2.4' ry='2.9' />
            <path className='fx-mouth' d='M11.6 12.1 q2.4 1.4 4.8 0' />
          </g>
        </g>
      </g>
    </>
  );
};

/* ───────── You ───────── */
const Laptop = ({ palette }: { palette: Palette }) => (
  <>
    <Shadow />
    <Slab palette={palette} />
    {/* Base and keyboard */}
    <Box x={28} y={63.3} w={26} d={18} h={2.5} palette={{ top: '#ebe8f0', left: '#cfcad8', right: '#b8b2c6' }} />
    <g transform={topFace(28, 63.3)}>
      <rect className='o thin' x='3' y='4' width='20' height='9' rx='1.2' fill='#8f88a3' />
      <rect x='8' y='1.2' width='10' height='2' rx='0.8' fill='#b8b2c6' />
    </g>
    {/* Screen, standing on the back edge, with code being typed */}
    <g transform={`matrix(1 ${K} 0.09 -1 46 53.4)`}>
      <rect className='o' x='0' y='0' width='26' height='21' rx='1.6' fill='#2d2934' />
      <rect x='2' y='2' width='22' height='17' rx='1' fill='#1c2b3f' />
      <rect x='4' y='15.2' width='9' height='1.7' rx='0.8' fill='#ff8a6b' />
      <rect x='4' y='12.2' width='14' height='1.7' rx='0.8' fill='#7fd6c2' />
      <rect x='6.5' y='9.2' width='10' height='1.7' rx='0.8' fill='#9bb7ff' />
      <rect className='fx-typing' x='6.5' y='6.2' width='12' height='1.7' rx='0.8' fill='#7fd6c2' />
      <rect className='fx-cursor' x='4' y='3.2' width='1.6' height='2.2' fill='#f2eee8' />
    </g>
  </>
);

/* ───────── config.json ───────── */
const FileDoc = ({ palette }: { palette: Palette }) => (
  <>
    <Shadow />
    <Slab palette={palette} />
    {/* A second sheet behind, then the file */}
    <Box x={43} y={28} w={24} d={3} h={30} palette={{ top: '#ece4d5', left: '#f4eee3', right: '#ddd3c2' }} />
    <Box x={38} y={31.4} w={24} d={3} h={30} palette={{ top: '#f3ede2', left: '#fffdf8', right: '#e6dfd2' }} />
    <g transform={leftFace(38, 31.4)}>
      <polygon className='o thin' points='17,0 24,7 17,7' fill='#e9e1d2' />
      <text className='fx-doc-text' x='3.5' y='10.5'>
        {'{ }'}
      </text>
      <rect className='fx-doc-hot' x='3.5' y='14' width='15' height='2' rx='1' />
      <rect x='3.5' y='18.5' width='11' height='2' rx='1' fill='#cfc4b2' />
      <rect x='3.5' y='23' width='13' height='2' rx='1' fill='#cfc4b2' />
    </g>
  </>
);

/* ───────── Alarm clock: the schedule ───────── */
const Clock = ({ palette, still }: { palette: Palette; still: boolean }) => (
  <>
    <Shadow />
    <Slab />
    {/* Bells and feet, the back rim, then the face */}
    <g transform={leftFace(36, 28.5)}>
      <circle className='o' cx='3.5' cy='3' r='4.5' fill={palette.right} />
      <circle className='o' cx='24.5' cy='3' r='4.5' fill={palette.right} />
      <circle className='o' cx='6' cy='29' r='2.4' fill={palette.right} />
      <circle className='o' cx='22' cy='29' r='2.4' fill={palette.right} />
    </g>
    <g transform={leftFace(39.5, 28.6)}>
      <circle className='o' cx='14' cy='14' r='14' fill={palette.right} />
    </g>
    <g transform={leftFace(36, 30.5)}>
      <circle className='o' cx='14' cy='14' r='14' fill={palette.left} />
      <circle className='o thin' cx='14' cy='14' r='10.5' fill='#fffaf0' />
      {[0, 90, 180, 270].map((deg) => (
        <rect
          key={deg}
          x='13.4'
          y='4.6'
          width='1.2'
          height='2.4'
          rx='0.6'
          fill='#171412'
          transform={`rotate(${deg} 14 14)`}
        />
      ))}
      <line className='fx-hand' x1='14' y1='14' x2='14' y2='8.5'>
        {!still && (
          <animateTransform
            attributeName='transform'
            type='rotate'
            from='0 14 14'
            to='360 14 14'
            dur='24s'
            repeatCount='indefinite'
          />
        )}
      </line>
      <line className='fx-hand fx-hand-min' x1='14' y1='14' x2='19.5' y2='14'>
        {!still && (
          <animateTransform
            attributeName='transform'
            type='rotate'
            from='0 14 14'
            to='360 14 14'
            dur='4s'
            repeatCount='indefinite'
          />
        )}
      </line>
      <circle cx='14' cy='14' r='1.5' fill='#ff4829' />
    </g>
  </>
);

/* ───────── CI server: the nightly run ───────── */
const Server = ({ palette }: { palette: Palette }) => (
  <>
    <Shadow />
    <Slab />
    <Box x={34} y={32.9} w={18} d={14} h={34} palette={palette} />
    <g transform={leftFace(34, 32.9)}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className='o thin' x='2.5' y={3.5 + i * 8} width='13' height='5.5' rx='1' fill='#1f2a3a' />
          <circle className='fx-led' cx='5' cy={6.25 + i * 8} r='1.1' style={{ animationDelay: `${i * 0.4}s` }} />
          <rect x='8' y={5.6 + i * 8} width='5.5' height='1.3' rx='0.6' fill='#4b5d78' />
        </g>
      ))}
      <rect className='o thin' x='2.5' y='27.5' width='13' height='3' rx='1.5' fill='#1f2a3a' />
      <rect className='fx-progress' x='3.2' y='28.2' width='11.6' height='1.6' rx='0.8' />
    </g>
  </>
);

/* ───────── Database: test results ───────── */
const Database = ({ palette }: { palette: Palette }) => (
  <>
    <Shadow rx={32} />
    <path className='o' d='M24 30 V76 A26 10 0 0 0 76 76 V30 Z' fill={palette.left} />
    <path d='M50 40 A26 10 0 0 0 76 30 V76 A26 10 0 0 1 50 86 Z' fill={palette.right} />
    <path className='o thin' d='M24 46 A26 10 0 0 0 76 46' fill='none' />
    <path className='o thin' d='M24 61 A26 10 0 0 0 76 61' fill='none' />
    <path className='o' d='M24 30 V76 A26 10 0 0 0 76 76 V30' fill='none' />
    <ellipse className='o' cx='50' cy='30' rx='26' ry='10' fill={palette.top} />
    <ellipse className='o thin' cx='50' cy='30' rx='15' ry='5.5' fill='none' />
    <circle className='fx-led' cx='33' cy='52.5' r='1.6' />
    <circle className='fx-led' cx='33' cy='67.5' r='1.6' style={{ animationDelay: '0.6s' }} />
  </>
);

/* ───────── Envelope: the report email ───────── */
const Mail = ({ palette }: { palette: Palette }) => (
  <>
    <Shadow />
    <Slab palette={palette} />
    <Box x={36} y={41.3} w={28} d={3} h={19} palette={{ top: '#efe6d6', left: '#fffaf1', right: '#e2d8c6' }} />
    <g transform={leftFace(36, 41.3)}>
      <path className='o thin' d='M0.8 0.8 L14 11 L27.2 0.8' fill='none' />
      <path className='o thin' d='M0.8 18.2 L10.5 8.5 M27.2 18.2 L17.5 8.5' fill='none' />
      <circle className='o thin' cx='14' cy='11' r='2.6' fill='#ff4829' />
      <circle className='o fx-badge' cx='28' cy='0' r='4' />
    </g>
  </>
);

const FlowFigure = ({
  figure,
  palette,
  Icon,
  still,
}: {
  figure: Figure;
  palette: Palette;
  Icon?: LucideIcon;
  still: boolean;
}) => (
  <svg className='fx-figure' viewBox='0 0 100 100' aria-hidden='true' focusable='false'>
    {figure === 'robot' && <Robot palette={palette} Icon={Icon} />}
    {figure === 'laptop' && <Laptop palette={palette} />}
    {figure === 'file' && <FileDoc palette={palette} />}
    {figure === 'clock' && <Clock palette={palette} still={still} />}
    {figure === 'server' && <Server palette={palette} />}
    {figure === 'database' && <Database palette={palette} />}
    {figure === 'mail' && <Mail palette={palette} />}
  </svg>
);

export default FlowFigure;
