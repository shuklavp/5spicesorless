import React, { useEffect, useRef, useState } from 'react';

// The Five Essentials: hybrid section for /advisory/.
// Desktop: sticky visual panel on the left, five editorial cards on the right.
// Mobile and tablet: tab row with one compact panel.

const ESSENTIALS = [
  {
    num: '01',
    title: 'The Foundations',
    tab: '01 Foundations',
    pillar: 'A Working Partner',
    path: '/advisory/fractional-operator',
    accent: '#6FD3B3',
    summary:
      'A company lasts because of dull things: unit economics, cash discipline and clear billing, long before anyone worries about vanity metrics.',
    before:
      'Chasing headline growth and polished decks while basic margins and collections stay muddy.',
    after:
      'Cash flow, gross margin and one-page operating numbers reviewed every week before expanding.',
  },
  {
    num: '02',
    title: 'Plain Truth',
    tab: '02 Plain Truth',
    pillar: 'Testing Ground',
    path: '/advisory/eir',
    accent: '#7DD3FC',
    summary:
      'Look at what customers actually do, not the comforting spreadsheet. Plain honesty between co-founders and in boardrooms saves months of wasted build.',
    before:
      'Assuming customers will pay based on polite conversations and optimistic forecasts.',
    after:
      'Direct customer conversations, small paid tests and unvarnished numbers before committing serious capital.',
  },
  {
    num: '03',
    title: 'Cohesion',
    tab: '03 Cohesion',
    pillar: 'A Working Partner',
    path: '/advisory/fractional-operator',
    accent: '#6FD3B3',
    summary:
      'Keep the mission, the incentives and the day-to-day work pointing the same way, so people move together without office politics slowing them down.',
    before:
      'Sales, product and operations chasing different targets inside long status meetings.',
    after:
      'One shared priority, aligned incentives and plain written decisions everyone can act on.',
  },
  {
    num: '04',
    title: 'Calculated Risk',
    tab: '04 Risk',
    pillar: 'Testing Ground',
    path: '/advisory/eir',
    accent: '#7DD3FC',
    summary:
      'Playing not to lose is a slow way to fade. Once you have checked the downside and know the numbers, make the bold bet.',
    before:
      'Stalling in endless analysis or spreading small bets too thin to matter.',
    after:
      'Capping the downside early, testing the core assumption and backing the clear bet properly.',
  },
  {
    num: '05',
    title: 'Restraint',
    tab: '05 Restraint',
    pillar: 'A Ben to Your Jules',
    path: '/advisory/ben-to-jules',
    accent: '#F4A7B2',
    summary:
      'Know when the work is done. Resist adding features or noise, and leave the core of the product and your calendar uncrowded.',
    before:
      'Saying yes to every request until the product, roadmap and founder week all fill with clutter.',
    after:
      'Removing what does not earn its keep so the core stays sharp and the founder keeps room to think.',
  },
];

const SLATE = '#94A3B8';
const PINK = '#DE2573';

function Cross({ x, y, o = 0.28 }) {
  return (
    <g stroke={SLATE} strokeWidth="0.8" opacity={o}>
      <line x1={x - 4} y1={y} x2={x + 4} y2={y} />
      <line x1={x} y1={y - 4} x2={x} y2={y + 4} />
    </g>
  );
}

function Blueprint() {
  const dots = [];
  for (let x = 30; x <= 390; x += 30) {
    for (let y = 30; y <= 230; y += 25) {
      dots.push(<circle key={x + '-' + y} cx={x} cy={y} r="0.7" fill={SLATE} opacity="0.16" />);
    }
  }
  return (
    <g aria-hidden="true">
      {dots}
      <Cross x={22} y={22} />
      <Cross x={398} y={22} />
      <Cross x={22} y={238} />
      <Cross x={398} y={238} />
    </g>
  );
}

function arrowHead(x, y, angleDeg, size = 8) {
  const a = (angleDeg * Math.PI) / 180;
  const left = a + Math.PI - 0.42;
  const right = a + Math.PI + 0.42;
  const p1 = [x + size * Math.cos(left), y + size * Math.sin(left)];
  const p2 = [x + size * Math.cos(right), y + size * Math.sin(right)];
  return p1[0] + ',' + p1[1] + ' ' + x + ',' + y + ' ' + p2[0] + ',' + p2[1];
}

/* ---------- 01 The Foundations ---------- */

function FoundationsBefore() {
  const bars = [
    { x: 62, y: 150, w: 64, h: 16, r: -9 },
    { x: 132, y: 118, w: 58, h: 16, r: 7 },
    { x: 196, y: 142, w: 70, h: 16, r: -5 },
    { x: 118, y: 92, w: 60, h: 15, r: 12 },
    { x: 250, y: 104, w: 62, h: 15, r: -13 },
    { x: 300, y: 146, w: 56, h: 16, r: 6 },
    { x: 186, y: 70, w: 66, h: 14, r: -4 },
  ];
  return (
    <g>
      {/* Broken, dashed baseline */}
      <g stroke={SLATE} strokeWidth="1.2" strokeDasharray="6 5" opacity="0.6">
        <line x1="36" y1="214" x2="150" y2="214" />
        <line x1="172" y1="214" x2="236" y2="216" />
        <line x1="262" y1="214" x2="384" y2="214" />
      </g>
      <g stroke={SLATE} strokeWidth="0.8" opacity="0.35" strokeDasharray="2 4">
        <line x1="160" y1="206" x2="164" y2="222" />
        <line x1="248" y1="206" x2="252" y2="222" />
      </g>
      {/* Shaky tilted bars floating above the baseline */}
      {bars.map((b, i) => (
        <g key={i} transform={'rotate(' + b.r + ' ' + (b.x + b.w / 2) + ' ' + (b.y + b.h / 2) + ')'}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx="1.5"
            fill={SLATE}
            fillOpacity="0.08"
            stroke={SLATE}
            strokeWidth="1.2"
            strokeDasharray="5 4"
            opacity="0.85"
          />
          <line x1={b.x + 6} y1={b.y + b.h / 2} x2={b.x + b.w - 6} y2={b.y + b.h / 2} stroke={SLATE} strokeWidth="0.6" opacity="0.35" />
        </g>
      ))}
      {/* Faint drop lines showing nothing resting on the base */}
      <g stroke={SLATE} strokeWidth="0.7" strokeDasharray="1.5 5" opacity="0.35">
        <line x1="94" y1="172" x2="94" y2="210" />
        <line x1="330" y1="168" x2="330" y2="210" />
      </g>
    </g>
  );
}

function FoundationsAfter({ accent }) {
  const courses = [
    { y: 196, x: 52, w: 316, joints: [110, 170, 232, 296] },
    { y: 172, x: 64, w: 292, joints: [96, 150, 206, 262, 320] },
    { y: 148, x: 76, w: 268, joints: [132, 190, 248, 306] },
    { y: 124, x: 88, w: 244, joints: [118, 172, 226, 282] },
  ];
  const ticks = [];
  for (let i = 0; i <= 16; i++) {
    const x = 70 + i * 17.5;
    ticks.push(
      <line key={i} x1={x} y1="62" x2={x} y2={i % 4 === 0 ? 52 : 57} stroke={accent} strokeWidth="0.9" opacity={i % 4 === 0 ? 0.9 : 0.55} />
    );
  }
  return (
    <g>
      {/* Ground line */}
      <line x1="36" y1="220" x2="384" y2="220" stroke={SLATE} strokeWidth="1" opacity="0.45" />
      {/* Interlocking foundation courses */}
      {courses.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={c.y} width={c.w} height="22" fill={accent} fillOpacity={0.07 + i * 0.02} stroke={accent} strokeWidth="1.3" opacity="0.9" />
          {c.joints.map((j) => (
            <line key={j} x1={j} y1={c.y} x2={j} y2={c.y + 22} stroke={accent} strokeWidth="0.9" opacity="0.55" />
          ))}
          {/* Hatching for tonal engraving */}
          <g stroke={accent} strokeWidth="0.5" opacity="0.18">
            {Array.from({ length: Math.floor(c.w / 14) }).map((_, k) => (
              <line key={k} x1={c.x + 6 + k * 14} y1={c.y + 20} x2={c.x + 14 + k * 14} y2={c.y + 3} />
            ))}
          </g>
        </g>
      ))}
      {/* Balanced level beam */}
      <rect x="64" y="96" width="292" height="18" rx="1" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.6" />
      <line x1="64" y1="105" x2="356" y2="105" stroke={accent} strokeWidth="0.6" opacity="0.5" />
      {/* Measurement ticks above the beam */}
      <line x1="70" y1="62" x2="350" y2="62" stroke={accent} strokeWidth="0.9" opacity="0.7" />
      {ticks}
      {/* Level marker at the centre */}
      <g>
        <line x1="210" y1="70" x2="210" y2="92" stroke={PINK} strokeWidth="1.1" />
        <circle cx="210" cy="80" r="6.5" fill="#0B1426" stroke={PINK} strokeWidth="1.3" />
        <circle cx="210" cy="80" r="2.2" fill={PINK} />
      </g>
    </g>
  );
}

/* ---------- 02 Plain Truth ---------- */

function PlainTruthBefore() {
  return (
    <g>
      {/* Reference axis */}
      <line x1="40" y1="214" x2="384" y2="214" stroke={SLATE} strokeWidth="0.8" strokeDasharray="2 5" opacity="0.35" />
      <circle cx="58" cy="150" r="4" fill="none" stroke={SLATE} strokeWidth="1.2" opacity="0.8" />
      {/* Wandering, diverging dotted projections */}
      <g fill="none" stroke={SLATE} strokeWidth="1.4" strokeDasharray="1.5 5" strokeLinecap="round" opacity="0.85">
        <path d="M58 150 C 120 140, 160 96, 220 84 S 330 70, 380 44" />
        <path d="M58 150 C 120 150, 170 150, 220 142 S 320 128, 382 112" />
        <path d="M58 150 C 110 162, 160 184, 220 190 S 330 204, 382 222" />
        <path d="M58 150 C 120 134, 150 170, 210 120 S 300 160, 380 150" opacity="0.6" />
      </g>
      {/* Uncertain end marks */}
      <g stroke={SLATE} strokeWidth="1" opacity="0.6">
        {[[380, 44], [382, 112], [382, 222], [380, 150]].map(([x, y], i) => (
          <g key={i}>
            <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
            <line x1={x - 4} y1={y + 4} x2={x + 4} y2={y - 4} />
          </g>
        ))}
      </g>
    </g>
  );
}

function PlainTruthAfter({ accent }) {
  const ticks = [];
  for (let i = 0; i <= 10; i++) {
    const y = 60 + i * 14;
    ticks.push(<line key={i} x1="62" y1={y} x2={i % 5 === 0 ? 74 : 69} y2={y} stroke={accent} strokeWidth="0.9" opacity="0.6" />);
  }
  return (
    <g>
      {/* Calibrated vertical scale (plumb reference) */}
      <line x1="62" y1="56" x2="62" y2="206" stroke={accent} strokeWidth="1" opacity="0.7" />
      {ticks}
      {/* Plumb bob */}
      <line x1="62" y1="40" x2="62" y2="56" stroke={accent} strokeWidth="1" opacity="0.7" />
      <path d="M56 206 L68 206 L62 220 Z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.1" />
      {/* Origin */}
      <circle cx="92" cy="196" r="4.5" fill="#0B1426" stroke={accent} strokeWidth="1.4" />
      {/* Sightline converging on the target */}
      <line x1="92" y1="196" x2="318" y2="92" stroke={accent} strokeWidth="1.8" />
      {/* Faint parallel calibration lines */}
      <g stroke={accent} strokeWidth="0.6" opacity="0.3">
        <line x1="100" y1="206" x2="326" y2="102" />
        <line x1="84" y1="186" x2="310" y2="82" />
      </g>
      {/* Sight marks along the line */}
      {[0.25, 0.5, 0.75].map((t) => {
        const x = 92 + (318 - 92) * t;
        const y = 196 + (92 - 196) * t;
        return <circle key={t} cx={x} cy={y} r="2" fill={accent} opacity="0.8" />;
      })}
      {/* Verified target mark */}
      <g>
        <circle cx="326" cy="88" r="22" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.8" />
        <circle cx="326" cy="88" r="12" fill="none" stroke={accent} strokeWidth="1" opacity="0.6" />
        <line x1="296" y1="88" x2="356" y2="88" stroke={accent} strokeWidth="0.8" opacity="0.6" />
        <line x1="326" y1="58" x2="326" y2="118" stroke={accent} strokeWidth="0.8" opacity="0.6" />
        <circle cx="326" cy="88" r="4" fill={PINK} />
      </g>
      {/* Baseline */}
      <line x1="40" y1="226" x2="384" y2="226" stroke={SLATE} strokeWidth="0.8" opacity="0.35" />
    </g>
  );
}

/* ---------- 03 Cohesion ---------- */

function CohesionBefore() {
  const arrows = [
    { x1: 210, y1: 130, x2: 120, y2: 62 },
    { x1: 210, y1: 130, x2: 330, y2: 70 },
    { x1: 210, y1: 130, x2: 356, y2: 176 },
    { x1: 210, y1: 130, x2: 236, y2: 222 },
    { x1: 210, y1: 130, x2: 84, y2: 190 },
  ];
  return (
    <g>
      {/* Tangled centre */}
      <g fill="none" stroke={SLATE} strokeWidth="1" opacity="0.55">
        <path d="M196 122 C 206 108, 226 112, 222 128 C 218 144, 196 142, 198 128 C 200 116, 214 118, 212 130" />
        <path d="M204 138 C 190 134, 192 118, 208 116 C 226 114, 232 132, 220 140" strokeDasharray="3 3" />
      </g>
      {arrows.map((a, i) => {
        const ang = (Math.atan2(a.y2 - a.y1, a.x2 - a.x1) * 180) / Math.PI;
        return (
          <g key={i} stroke={SLATE} opacity="0.85">
            <line x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} strokeWidth="1.4" strokeDasharray="5 4" />
            <polyline points={arrowHead(a.x2, a.y2, ang, 9)} fill="none" strokeWidth="1.4" />
          </g>
        );
      })}
    </g>
  );
}

function CohesionAfter({ accent }) {
  const ys = [62, 96, 130, 164, 198];
  return (
    <g>
      {/* Horizon axis */}
      <line x1="36" y1="130" x2="384" y2="130" stroke={SLATE} strokeWidth="0.8" strokeDasharray="2 5" opacity="0.4" />
      {/* Shared start and finish lines */}
      <g stroke={accent} strokeWidth="0.9" opacity="0.45">
        <line x1="70" y1="48" x2="70" y2="214" />
        <line x1="344" y1="48" x2="344" y2="214" />
      </g>
      {ys.map((y, i) => (
        <g key={y}>
          <line x1="70" y1={y} x2="330" y2={y} stroke={accent} strokeWidth={i === 2 ? 2 : 1.5} opacity={i === 2 ? 1 : 0.85} />
          <polyline points={arrowHead(338, y, 0, 9)} fill="none" stroke={accent} strokeWidth="1.5" opacity="0.9" />
          <circle cx="70" cy={y} r="2.4" fill={accent} opacity="0.8" />
        </g>
      ))}
      {/* Focal mark on the shared direction */}
      <circle cx="210" cy="130" r="5" fill="#0B1426" stroke={PINK} strokeWidth="1.4" />
      <circle cx="210" cy="130" r="1.8" fill={PINK} />
    </g>
  );
}

/* ---------- 04 Calculated Risk ---------- */

function RiskBefore() {
  return (
    <g>
      {/* Incoming path to the fork */}
      <path d="M40 150 L150 150" stroke={SLATE} strokeWidth="1.4" strokeDasharray="5 4" opacity="0.8" />
      {/* Fork with flat stalled paths */}
      <g fill="none" stroke={SLATE} strokeWidth="1.3" strokeDasharray="5 4" opacity="0.75">
        <path d="M196 150 C 230 150, 240 96, 280 96 L 372 96" />
        <path d="M196 150 C 230 150, 240 204, 280 204 L 372 204" />
      </g>
      {/* Stalled ends */}
      <g stroke={SLATE} strokeWidth="1.2" opacity="0.7">
        <line x1="372" y1="86" x2="372" y2="106" />
        <line x1="372" y1="194" x2="372" y2="214" />
      </g>
      {/* Hesitant small dashed circles clustering at the fork */}
      {[
        [160, 150, 9],
        [178, 138, 7],
        [176, 164, 7],
        [194, 150, 10],
        [192, 128, 6],
        [194, 172, 6],
        [210, 140, 6],
        [210, 160, 6],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={SLATE} fillOpacity="0.05" stroke={SLATE} strokeWidth="1.1" strokeDasharray="3 3" opacity="0.8" />
      ))}
    </g>
  );
}

function RiskAfter({ accent }) {
  return (
    <g>
      {/* Start */}
      <circle cx="52" cy="176" r="4" fill="#0B1426" stroke={accent} strokeWidth="1.4" />
      <line x1="56" y1="176" x2="92" y2="176" stroke={accent} strokeWidth="1.6" />
      {/* Small bounded test loop */}
      <circle cx="118" cy="176" r="26" fill={accent} fillOpacity="0.06" stroke={accent} strokeWidth="1.4" />
      <circle cx="118" cy="176" r="3" fill={accent} />
      {/* Capped downside marker under the loop */}
      <g stroke={SLATE} strokeWidth="0.9" opacity="0.55">
        <line x1="92" y1="222" x2="144" y2="222" />
        <line x1="92" y1="217" x2="92" y2="227" />
        <line x1="144" y1="217" x2="144" y2="227" />
      </g>
      {/* Decisive bold arc */}
      <path d="M144 176 C 200 176, 214 120, 262 96 S 330 70, 366 52" fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
      <polyline points={arrowHead(368, 51, -24, 11)} fill="none" stroke={accent} strokeWidth="2.2" />
      {/* Clear threshold */}
      <line x1="286" y1="30" x2="286" y2="226" stroke={SLATE} strokeWidth="1" strokeDasharray="4 5" opacity="0.6" />
      <g stroke={SLATE} strokeWidth="0.8" opacity="0.45">
        {[50, 80, 110, 140, 170, 200].map((y) => (
          <line key={y} x1="286" y1={y} x2="293" y2={y} />
        ))}
      </g>
      {/* Focal mark where the arc crosses the threshold */}
      <circle cx="286" cy="84" r="6" fill="#0B1426" stroke={PINK} strokeWidth="1.5" />
      <circle cx="286" cy="84" r="2.2" fill={PINK} />
      {/* Baseline */}
      <line x1="36" y1="236" x2="384" y2="236" stroke={SLATE} strokeWidth="0.8" opacity="0.3" />
    </g>
  );
}

/* ---------- 05 Restraint ---------- */

function RestraintBefore() {
  const rects = [
    [30, 28, 90, 60, -4], [112, 22, 70, 74, 3], [176, 30, 110, 56, -2], [280, 24, 108, 70, 5],
    [36, 84, 64, 80, 6], [92, 90, 96, 62, -5], [180, 80, 72, 90, 2], [246, 92, 84, 66, -6],
    [322, 86, 70, 84, 4], [28, 156, 104, 76, 3], [124, 150, 66, 84, -3], [184, 162, 92, 70, 5],
    [270, 152, 60, 82, -4], [324, 164, 68, 68, 2], [60, 60, 120, 40, 8], [210, 120, 130, 46, -7],
    [140, 190, 140, 44, 4],
  ];
  return (
    <g>
      {rects.map(([x, y, w, h, r], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height={h}
          transform={'rotate(' + r + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')'}
          fill={SLATE}
          fillOpacity={i % 3 === 0 ? 0.1 : 0.05}
          stroke={SLATE}
          strokeWidth="1.1"
          strokeDasharray={i % 2 === 0 ? undefined : '4 3'}
          opacity="0.75"
        />
      ))}
    </g>
  );
}

function RestraintAfter({ accent }) {
  return (
    <g>
      {/* Faint margin hairlines */}
      <g stroke={SLATE} strokeWidth="0.7" opacity="0.35">
        <line x1="84" y1="24" x2="84" y2="236" />
        <line x1="336" y1="24" x2="336" y2="236" />
        <line x1="24" y1="52" x2="396" y2="52" />
        <line x1="24" y1="208" x2="396" y2="208" />
      </g>
      {/* Corner registration marks */}
      <Cross x={84} y={52} o={0.5} />
      <Cross x={336} y={52} o={0.5} />
      <Cross x={84} y={208} o={0.5} />
      <Cross x={336} y={208} o={0.5} />
      {/* One crisp centred keystone square */}
      <rect x="168" y="88" width="84" height="84" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.8" />
      <rect x="180" y="100" width="60" height="60" fill="none" stroke={accent} strokeWidth="0.7" opacity="0.45" />
      {/* Keystone wedge hint */}
      <path d="M196 172 L202 88 L218 88 L224 172" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.35" />
      <circle cx="210" cy="130" r="4" fill={PINK} />
    </g>
  );
}

const DRAWINGS = [
  [FoundationsBefore, FoundationsAfter],
  [PlainTruthBefore, PlainTruthAfter],
  [CohesionBefore, CohesionAfter],
  [RiskBefore, RiskAfter],
  [RestraintBefore, RestraintAfter],
];

function Schematic({ index, mode, accent, idPrefix }) {
  return (
    <div className="relative aspect-[420/260] w-full">
      {['before', 'after'].map((m) => {
        const Drawing = DRAWINGS[index][m === 'before' ? 0 : 1];
        const visible = m === mode;
        return (
          <svg
            key={m}
            viewBox="0 0 420 260"
            role="img"
            aria-label={ESSENTIALS[index].title + ', ' + m + ' illustration'}
            aria-hidden={visible ? undefined : true}
            data-schematic={idPrefix + '-' + index + '-' + m}
            className={
              'absolute inset-0 h-full w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ' +
              (visible ? 'opacity-100' : 'opacity-0 pointer-events-none')
            }
          >
            <Blueprint />
            <Drawing accent={accent} />
          </svg>
        );
      })}
    </div>
  );
}

function ModeToggle({ mode, setMode, accent }) {
  return (
    <div
      role="group"
      aria-label="Show before or after"
      className="inline-flex items-center rounded-full border border-[#1E2E4A] bg-[#070D1B] p-0.5"
    >
      {['before', 'after'].map((m) => {
        const on = mode === m;
        return (
          <button
            key={m}
            type="button"
            aria-pressed={on}
            onClick={() => setMode(m)}
            className={
              'px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ' +
              (on ? 'bg-[#16243F] text-white' : 'text-slate-400 hover:text-slate-200')
            }
            style={on ? { boxShadow: 'inset 0 0 0 1px ' + accent + '66' } : undefined}
          >
            {m === 'before' ? 'Before' : 'After'}
          </button>
        );
      })}
    </div>
  );
}

function PillarLink({ item, prefix }) {
  return (
    <a
      href={item.path}
      onClick={(e) => e.stopPropagation()}
      className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide underline-offset-4 decoration-1 hover:underline focus:outline-none focus-visible:underline"
      style={{ color: item.accent }}
    >
      <span>
        {prefix} {item.pillar}
      </span>
      <span aria-hidden="true">&rarr;</span>
    </a>
  );
}

function Caption({ item, mode }) {
  return (
    <div className="min-h-[104px] sm:min-h-[88px]">
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
        {mode === 'before' ? 'Before' : 'After'}
      </div>
      <p className="mt-2 font-serif text-[15px] sm:text-base leading-relaxed text-slate-200">
        {mode === 'before' ? item.before : item.after}
      </p>
    </div>
  );
}

export default function CoreLevers() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState('after');
  const [mobileIndex, setMobileIndex] = useState(0);
  const cardRefs = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: 0 }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const active = ESSENTIALS[activeIndex];
  const mobile = ESSENTIALS[mobileIndex];

  const activateCard = (i) => setActiveIndex(i);

  return (
    <section
      aria-labelledby="five-essentials-heading"
      className="edge-lit relative rounded-3xl bg-[#070D1B] text-white border border-[#18233C] shadow-xl p-6 sm:p-10 lg:p-14 overflow-x-clip"
    >
      {/* Section header */}
      <div className="max-w-3xl">
        <h2 id="five-essentials-heading" className="font-serif text-3xl md:text-5xl font-bold tracking-tight leading-tight text-white">
          The Five Essentials
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
          Five rules I come back to in every company I work with. When you stop chasing everything, the work that matters becomes obvious.
        </p>
      </div>

      {/* Desktop: sticky split-screen */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-12 items-start mt-12">
        <div className="lg:col-span-6 lg:sticky lg:top-24" data-sticky-panel="desktop">
          <div className="edge-lit bg-[#0B1426] border border-[#1E2E4A] rounded-2xl p-6 xl:p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono text-xs tabular-nums tracking-wider text-slate-400">
                  {active.num} / 05
                </span>
                <span className="font-serif text-lg font-bold text-white truncate">{active.title}</span>
              </div>
              <ModeToggle mode={mode} setMode={setMode} accent={active.accent} />
            </div>

            <div className="mt-6 rounded-xl bg-[#0B1426]">
              <Schematic index={activeIndex} mode={mode} accent={active.accent} idPrefix="desktop" />
            </div>

            <div className="mt-5">
              <Caption item={active} mode={mode} />
            </div>

            <div className="mt-5 pt-4 border-t border-[#1E2E4A] flex items-center justify-between">
              <PillarLink item={active} prefix="Applied in" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5 py-2">
          {ESSENTIALS.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={item.num}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                data-index={i}
                data-essential-card={item.num}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={'Show ' + item.title}
                onClick={() => activateCard(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activateCard(i);
                  }
                }}
                className={
                  'min-h-[210px] rounded-2xl border p-6 xl:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ' +
                  (isActive ? 'opacity-100' : 'border-[#1E2E4A] bg-[#0B1426] opacity-75 hover:opacity-100')
                }
                style={
                  isActive
                    ? { backgroundColor: '#0F1A30', borderColor: item.accent + '99' }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs tabular-nums tracking-wider font-semibold"
                      style={{ color: isActive ? item.accent : '#94A3B8' }}
                    >
                      {item.num}
                    </span>
                  </div>
                  <h3
                    className={
                      'mt-3 font-serif text-2xl font-bold leading-snug transition-colors duration-300 motion-reduce:transition-none ' +
                      (isActive ? 'text-white' : 'text-slate-300')
                    }
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 font-serif text-[15px] xl:text-base leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#1E2E4A]">
                  <PillarLink item={item} prefix="See" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile and tablet: tabs and one panel */}
      <div className="lg:hidden mt-8">
        <div role="group" aria-label="Choose an essential" className="flex flex-wrap gap-2">
          {ESSENTIALS.map((item, i) => {
            const on = i === mobileIndex;
            return (
              <button
                key={item.num}
                type="button"
                aria-pressed={on}
                onClick={() => setMobileIndex(i)}
                className={
                  'px-3.5 py-2 rounded-full border font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ' +
                  (on ? 'text-white bg-[#0F1A30]' : 'border-[#1E2E4A] bg-[#0B1426] text-slate-400 hover:text-slate-200')
                }
                style={on ? { borderColor: item.accent + 'AA', color: item.accent } : undefined}
              >
                {item.tab}
              </button>
            );
          })}
        </div>

        <div className="edge-lit mt-4 bg-[#0B1426] border border-[#1E2E4A] rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="font-mono text-xs tabular-nums tracking-wider font-semibold" style={{ color: mobile.accent }}>
                {mobile.num} / 05
              </span>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white leading-snug">{mobile.title}</h3>
            </div>
            <div className="sm:shrink-0">
              <ModeToggle mode={mode} setMode={setMode} accent={mobile.accent} />
            </div>
          </div>
          <p className="mt-3 font-serif text-[15px] leading-relaxed text-slate-300">{mobile.summary}</p>

          <div className="mt-5">
            <Schematic index={mobileIndex} mode={mode} accent={mobile.accent} idPrefix="mobile" />
          </div>

          <div className="mt-4">
            <Caption item={mobile} mode={mode} />
          </div>

          <div className="mt-4 pt-4 border-t border-[#1E2E4A]">
            <PillarLink item={mobile} prefix="Applied in" />
          </div>
        </div>
      </div>
    </section>
  );
}
