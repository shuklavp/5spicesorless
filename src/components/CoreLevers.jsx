import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

// The Five Essentials on /advisory/.
// Desktop: the five Essentials scroll on the right. Each one names the Before
// situation. The sticky panel on the left shows what
// changes with advisory, the After result, and a photo-editor style wipe
// slider that shows the Before and After drawings side by side.
// Mobile and tablet: one self-contained card per Essential.

const ESSENTIALS = [
  {
    title: 'The Foundations',
    tone: 'fe-c0',
    short: 'Cash, margin and billing on one weekly page.',
    beforeLines: ['Chasing headline growth while', 'margins and cash stay unclear'],
    summary:
      'A company lasts because of dull things done well: unit economics, cash discipline and clear billing. These matter long before anyone looks at vanity metrics.',
    before:
      'The team chases headline growth and polished decks, while margins and collections stay unclear.',
    effect:
      'I sit with the founder and put cash, margin and billing on one weekly page.',
    after:
      'You can see what the business earns and collects before you decide to expand.',
  },
  {
    title: 'Plain Truth',
    tone: 'fe-c1',
    short: 'What customers pay for, not polite forecasts.',
    beforeLines: ['Building on polite talk and', 'comforting spreadsheets'],
    summary:
      'Look at what customers actually do, rather than the comforting spreadsheet. Honest talk between co-founders, and in the boardroom, saves months of wasted build.',
    before:
      'People assume customers will pay, based on polite conversations and hopeful forecasts.',
    effect:
      'I ask for direct customer conversations and small paid tests before serious money goes in.',
    after:
      'You know whether customers will pay, from what they do, before you commit serious capital.',
  },
  {
    title: 'Cohesion',
    tone: 'fe-c2',
    short: 'One shared priority across product, sales and ops.',
    beforeLines: ['Competing team targets and', 'long status meetings'],
    summary:
      'Keep the mission, the incentives and the day-to-day work pointing the same way, so people move together and office politics do not slow them down.',
    before:
      'Sales, product and operations chase different targets, and long status meetings fill the week.',
    effect:
      'I help the team agree one shared priority, line up incentives and write decisions down.',
    after:
      'Everyone works towards the same priority, and the decisions are plain enough to act on.',
  },
  {
    title: 'Calculated Risk',
    tone: 'fe-c3',
    short: 'Cap the downside early, then back one bold bet.',
    beforeLines: ['Endless analysis or small', 'bets spread too thin'],
    summary:
      'Playing not to lose is a slow way to fade. Once you have checked the downside and know the numbers, make the bold bet.',
    before:
      'Decisions stall in long analysis, or small bets are spread too thin to matter.',
    effect:
      'I help you limit the downside early and test the main assumption before you commit.',
    after:
      'The downside is capped, the main assumption has been tested, and one clear bet gets proper backing.',
  },
  {
    title: 'Restraint',
    tone: 'fe-c4',
    short: 'Drop what does not earn its keep; protect the core.',
    beforeLines: ['Saying yes until the roadmap', 'and week fill with clutter'],
    summary:
      'Know when the work is done. Resist adding features, and leave the core of the product and your calendar uncrowded.',
    before:
      'Every request gets a yes, until the product, the roadmap and the founder week fill up with clutter.',
    effect:
      'I help you drop what does not earn its keep, so the core stays sharp.',
    after:
      'The product and the week stay focused on the work that matters, with room left to think.',
  },
];

/* ------------------------------------------------------------------ */
/* Drawings. Each pair shares one viewBox (0 0 340 220), the same paper  */
/* grid and the same anchor positions, so the wipe moves cleanly from    */
/* the Before drawing into the After drawing.                           */
/* ------------------------------------------------------------------ */

const SANS = '"Plus Jakarta Sans", Inter, system-ui, sans-serif';

function Paper() {
  const lines = [];
  for (let x = 20; x < 340; x += 20) {
    lines.push(<line key={'v' + x} x1={x} y1="0" x2={x} y2="220" />);
  }
  for (let y = 20; y < 220; y += 20) {
    lines.push(<line key={'h' + y} x1="0" y1={y} x2="340" y2={y} />);
  }
  return (
    <g aria-hidden="true">
      <rect x="0" y="0" width="340" height="220" className="fe-paper" />
      <g className="fe-grid" strokeWidth="0.7" opacity="0.75">
        {lines}
      </g>
    </g>
  );
}

function Label({ x, y, children, tone = 'after', anchor = 'middle', size = 16, weight = 600 }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={SANS}
      fontSize={size}
      fontWeight={weight}
      className={tone === 'after' ? 'fe-after-text' : tone === 'before' ? 'fe-before-text' : 'fe-muted-text'}
    >
      {children}
    </text>
  );
}

function arrowHead(x, y, angleDeg, size = 9) {
  const a = (angleDeg * Math.PI) / 180;
  const p1 = [x + size * Math.cos(a + Math.PI - 0.45), y + size * Math.sin(a + Math.PI - 0.45)];
  const p2 = [x + size * Math.cos(a + Math.PI + 0.45), y + size * Math.sin(a + Math.PI + 0.45)];
  return p1[0] + ',' + p1[1] + ' ' + x + ',' + y + ' ' + p2[0] + ',' + p2[1];
}

/* ---------- The Foundations: stacked courses ---------- */

function FoundationsBefore() {
  const slabs = [
    { x: 58, y: 142, w: 214, r: -3 },
    { x: 74, y: 100, w: 196, r: 2.5 },
    { x: 64, y: 58, w: 206, r: -2 },
  ];
  return (
    <g>
      <g className="fe-before-stroke" strokeWidth="1.8" strokeDasharray="8 7" fill="none">
        <line x1="30" y1="186" x2="140" y2="186" />
        <line x1="156" y1="188" x2="226" y2="184" />
        <line x1="242" y1="186" x2="312" y2="187" />
      </g>
      {slabs.map((c, i) => (
        <rect
          key={i}
          x={c.x}
          y={c.y}
          width={c.w}
          height="32"
          rx="2"
          transform={'rotate(' + c.r + ' ' + (c.x + c.w / 2) + ' ' + (c.y + 16) + ')'}
          className="fe-before-fill fe-before-stroke"
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />
      ))}
      <Label x={92} y={79} tone="before" anchor="start">Decks</Label>
      <Label x={92} y={121} tone="before" anchor="start">Growth</Label>
      <Label x={76} y={163} tone="before" anchor="start">Guesses</Label>
    </g>
  );
}

function FoundationsAfter() {
  const courses = [
    { y: 150, x: 44, w: 252, joints: [108, 172, 236] },
    { y: 114, x: 56, w: 228, joints: [112, 168, 224] },
    { y: 78, x: 68, w: 204, joints: [120, 172, 224] },
  ];
  return (
    <g>
      <rect x="32" y="182" width="276" height="12" rx="2" className="fe-after-fill fe-after-stroke" strokeWidth="1.6" />
      {courses.map((c) => (
        <g key={c.y}>
          <rect x={c.x} y={c.y} width={c.w} height="32" className="fe-after-fill fe-after-stroke" strokeWidth="1.8" />
          {c.joints.map((j) => (
            <line key={j} x1={j} y1={c.y} x2={j} y2={c.y + 32} className="fe-after-stroke" strokeWidth="1" opacity="0.45" />
          ))}
        </g>
      ))}
      <Label x={262} y={99} anchor="end">Billing</Label>
      <Label x={274} y={135} anchor="end">Margin</Label>
      <Label x={286} y={171} anchor="end">Cash</Label>
    </g>
  );
}

/* ---------- Plain Truth: forecasts against what customers do ---------- */

function ChartAxes({ tone }) {
  return (
    <g className={tone === 'after' ? 'fe-after-stroke' : 'fe-before-stroke'} strokeWidth="1.4" opacity="0.8">
      <line x1="46" y1="30" x2="46" y2="176" />
      <line x1="46" y1="176" x2="312" y2="176" />
    </g>
  );
}

function PlainTruthBefore() {
  return (
    <g>
      <ChartAxes tone="before" />
      <g className="fe-before-stroke" fill="none" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round">
        <path d="M56 150 C 110 142, 170 104, 220 82 S 280 52, 306 40" />
        <path d="M56 150 C 120 150, 180 140, 230 132 S 280 122, 306 116" />
        <path d="M56 150 C 110 160, 170 168, 230 166 S 280 160, 306 156" />
      </g>
      <circle cx="56" cy="150" r="4.5" className="fe-before-fill fe-before-stroke" strokeWidth="1.8" />
      <Label x={300} y={30} tone="before" anchor="end">Forecast</Label>
      <Label x={306} y={108} tone="before" anchor="end">Hopeful plan</Label>
    </g>
  );
}

function PlainTruthAfter() {
  const pts = [
    [56, 150],
    [118, 140],
    [180, 128],
    [242, 118],
    [300, 108],
  ];
  return (
    <g>
      <ChartAxes tone="after" />
      <polyline
        points={pts.map((p) => p.join(',')).join(' ')}
        fill="none"
        className="fe-after-stroke"
        strokeWidth="2.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" className="fe-dot-after fe-after-stroke" strokeWidth="2.2" />
      ))}
      <Label x={306} y={80} anchor="end">Customers pay</Label>
    </g>
  );
}

/* ---------- Cohesion: three teams and where they point ---------- */

const TEAM_ROWS = [
  { y: 40, label: 'Sales' },
  { y: 92, label: 'Product' },
  { y: 144, label: 'Operations' },
];

function CohesionBefore() {
  const rows = [
    { ...TEAM_ROWS[0], x: 34, r: -5, tx: 292, ty: 30 },
    { ...TEAM_ROWS[1], x: 52, r: 4, tx: 300, ty: 150 },
    { ...TEAM_ROWS[2], x: 28, r: -3, tx: 236, ty: 204 },
  ];
  return (
    <g>
      {rows.map((r) => {
        const x2 = r.x + 104;
        const cy = r.y + 18;
        const ang = (Math.atan2(r.ty - cy, r.tx - x2) * 180) / Math.PI;
        return (
          <g key={r.label}>
            <g transform={'rotate(' + r.r + ' ' + (r.x + 52) + ' ' + cy + ')'}>
              <rect x={r.x} y={r.y} width="104" height="36" rx="3" className="fe-before-fill fe-before-stroke" strokeWidth="1.6" strokeDasharray="6 4" />
              <Label x={r.x + 52} y={cy + 5} tone="before">{r.label}</Label>
            </g>
            <g className="fe-before-stroke" strokeWidth="1.8" fill="none" strokeDasharray="5 4">
              <line x1={x2 + 6} y1={cy} x2={r.tx} y2={r.ty} />
              <polyline points={arrowHead(r.tx, r.ty, ang, 9)} strokeDasharray="none" />
            </g>
          </g>
        );
      })}
    </g>
  );
}

function CohesionAfter() {
  return (
    <g>
      <line x1="292" y1="28" x2="292" y2="192" className="fe-after-stroke" strokeWidth="2.2" />
      {TEAM_ROWS.map((r) => {
        const cy = r.y + 18;
        return (
          <g key={r.label}>
            <rect x="34" y={r.y} width="104" height="36" rx="3" className="fe-after-fill fe-after-stroke" strokeWidth="1.8" />
            <Label x={86} y={cy + 5}>{r.label}</Label>
            <g className="fe-after-stroke" strokeWidth="2.2" fill="none">
              <line x1="146" y1={cy} x2="280" y2={cy} />
              <polyline points={arrowHead(284, cy, 0, 9)} />
            </g>
          </g>
        );
      })}
      <Label x={284} y={212} tone="after" anchor="end">One priority</Label>
    </g>
  );
}

/* ---------- Calculated Risk: stalling against one tested bet ---------- */

function RiskBefore() {
  return (
    <g>
      <path d="M30 112 L118 112" className="fe-before-stroke" strokeWidth="2" strokeDasharray="6 5" fill="none" />
      <g className="fe-before-stroke" strokeWidth="2" strokeDasharray="6 5" fill="none">
        <path d="M150 112 C 184 112, 190 62, 224 62 L 300 62" />
        <path d="M150 112 C 184 112, 190 162, 224 162 L 300 162" />
      </g>
      <g className="fe-before-stroke" strokeWidth="2">
        <line x1="302" y1="50" x2="302" y2="74" />
        <line x1="302" y1="150" x2="302" y2="174" />
      </g>
      {[
        [124, 112, 11],
        [146, 98, 8],
        [146, 126, 8],
        [166, 112, 10],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className="fe-before-fill fe-before-stroke" strokeWidth="1.5" strokeDasharray="3 3" />
      ))}
      <Label x={262} y={44} tone="before">Stalled</Label>
      <Label x={262} y={192} tone="before">Stalled</Label>
    </g>
  );
}

function RiskAfter() {
  return (
    <g>
      <circle cx="40" cy="150" r="5" className="fe-dot-after fe-after-stroke" strokeWidth="2.2" />
      <line x1="46" y1="150" x2="72" y2="150" className="fe-after-stroke" strokeWidth="2.4" />
      <circle cx="96" cy="150" r="24" className="fe-after-fill fe-after-stroke" strokeWidth="2" />
      <Label x={96} y={155} size={14}>Test</Label>
      <g className="fe-muted-stroke" strokeWidth="1.4">
        <line x1="72" y1="192" x2="120" y2="192" />
        <line x1="72" y1="187" x2="72" y2="197" />
        <line x1="120" y1="187" x2="120" y2="197" />
      </g>
      <Label x={96} y={206} tone="muted" size={14} weight={500}>Downside capped</Label>
      <path d="M120 150 C 170 150, 184 104, 226 82 S 276 58, 300 46" fill="none" className="fe-after-stroke" strokeWidth="3" strokeLinecap="round" />
      <polyline points={arrowHead(304, 44, -26, 12)} fill="none" className="fe-after-stroke" strokeWidth="2.6" />
      <Label x={236} y={128}>One clear bet</Label>
    </g>
  );
}

/* ---------- Restraint: a crowded board against one clear core ---------- */

const CLUTTER = [
  [28, 30, 70, 40], [108, 24, 56, 46], [176, 32, 64, 38], [250, 26, 62, 44],
  [22, 84, 60, 44], [92, 80, 72, 48], [176, 84, 58, 42], [244, 82, 70, 46],
  [30, 142, 66, 44], [106, 140, 60, 46], [176, 138, 70, 44], [256, 142, 58, 42],
];

function RestraintBefore() {
  return (
    <g>
      {CLUTTER.map(([x, y, w, h], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height={h}
          rx="3"
          transform={'rotate(' + ((i % 3) - 1) * 4 + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')'}
          className="fe-before-fill fe-before-stroke"
          strokeWidth="1.5"
          strokeDasharray={i % 2 ? '5 4' : undefined}
        />
      ))}
    </g>
  );
}

function RestraintAfter() {
  return (
    <g>
      {CLUTTER.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="3" className="fe-ghost-stroke" strokeWidth="1" strokeDasharray="3 5" fill="none" />
      ))}
      <rect x="112" y="62" width="116" height="92" rx="4" className="fe-core-fill fe-after-stroke" strokeWidth="2.4" />
      <Label x={204} y={113} size={17}>Core</Label>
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

function Drawing({ index, mode, idPrefix }) {
  const Shape = DRAWINGS[index][mode === 'before' ? 0 : 1];
  const title = ESSENTIALS[index].title;
  return (
    <svg
      viewBox="0 0 340 220"
      role="img"
      aria-label={title + (mode === 'before' ? ', before advisory' : ', after advisory')}
      data-schematic={idPrefix + '-' + index + '-' + mode}
      className="absolute inset-0 block h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <Paper />
      <Shape />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Shared single-stroke glyphs for all five Essentials.               */
/* Used across the Masala Dabba Seal and cards. */
/* ------------------------------------------------------------------ */

const SERIF = 'Fraunces, "Playfair Display", Georgia, serif';
const MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

function ptPolar(r, angleDeg, cx = 0, cy = 0) {
  const rad = (angleDeg * Math.PI) / 180;
  return [
    +(cx + r * Math.cos(rad)).toFixed(2),
    +(cy + r * Math.sin(rad)).toFixed(2),
  ];
}

function GlyphPaths({ index, strokeWidth = 2.1, strokeClass = 'fe-glyph', dotClass = 'fe-glyph-dot' }) {
  const common = {
    fill: 'none',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: strokeClass,
  };
  if (index === 0) {
    return (
      <>
        <line x1="-17" y1="12" x2="17" y2="12" {...common} />
        <line x1="-13" y1="2" x2="13" y2="2" {...common} />
        <line x1="-8" y1="-8" x2="8" y2="-8" {...common} />
        <circle cx="0" cy="-16" r="2.3" className={dotClass} />
      </>
    );
  }
  if (index === 1) {
    return (
      <>
        <path d="M -18 0 Q 0 -15 18 0 Q 0 15 -18 0 Z" {...common} />
        <circle cx="0" cy="0" r="4.8" {...common} />
        <circle cx="0" cy="0" r="1.7" className={dotClass} />
      </>
    );
  }
  if (index === 2) {
    return (
      <>
        <line x1="0" y1="15" x2="0" y2="-15" {...common} />
        <line x1="-13" y1="11" x2="0" y2="-15" {...common} />
        <line x1="13" y1="11" x2="0" y2="-15" {...common} />
        <circle cx="0" cy="-15" r="2.8" className={dotClass} />
      </>
    );
  }
  if (index === 3) {
    return (
      <>
        <path d="M -14 11 A 17 17 0 0 1 14 11" {...common} />
        <line x1="-16" y1="11" x2="16" y2="11" {...common} />
        <line x1="-2" y1="11" x2="11" y2="-13" {...common} />
        <polyline points="4,-12 11,-13 12,-6" {...common} />
      </>
    );
  }
  return (
    <>
      <rect x="-13" y="-13" width="26" height="26" rx="2" {...common} />
      <line x1="0" y1="-7" x2="0" y2="7" {...common} />
    </>
  );
}

function EssentialGlyph({ index, className = '' }) {
  return (
    <svg viewBox="-22 -22 44 44" className={className} aria-hidden="true">
      <GlyphPaths index={index} strokeWidth={2.3} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Direction B: Interactive Masala Dabba Seal                         */
/* Five vessels around one central Simplicity lid, scroll-synced.     */
/* ------------------------------------------------------------------ */

const SEAL_VESSELS = ESSENTIALS.map((item, k) => {
  const [cx, cy] = ptPolar(110, -90 + k * 72);
  return { item, index: k, cx, cy };
});

const SEAL_BEZEL_DOTS = Array.from({ length: 5 }, (_, k) => {
  const [dx, dy] = ptPolar(185, -90 + 36 + k * 72);
  return [dx, dy];
});

function FrameworkMark({ activeIndex, onSelect, size = 'lg' }) {
  const big = size === 'lg';
  return (
    <div
      className={
        'fe-framework relative mx-auto w-full max-w-[290px] sm:max-w-[320px] ' +
        (big ? 'lg:max-w-none lg:w-[340px] xl:w-[380px]' : '')
      }
      data-framework="masala-dabba"
    >
      <svg
        viewBox="-210 -210 420 420"
        className="block h-auto w-full mx-auto overflow-visible"
        role="group"
        aria-label="The Five Essentials Masala Dabba seal. Choose an essential."
      >
        {/* Outer double rim */}
        <circle cx="0" cy="0" r="191" fill="none" className="fe-seal-outer-rim" strokeWidth="2.8" />
        <circle cx="0" cy="0" r="179" fill="none" className="fe-seal-inner-rim" strokeWidth="1" />

        {/* Five subtle bezel dots */}
        {SEAL_BEZEL_DOTS.map(([dx, dy], k) => (
          <circle key={k} cx={dx} cy={dy} r="2.2" className="fe-seal-bezel-dot" />
        ))}

        {/* Five interactive outer spice vessels */}
        {SEAL_VESSELS.map(({ item, index, cx, cy }) => {
          const on = index === activeIndex;
          return (
            <g
              key={item.title}
              transform={'translate(' + cx + ',' + cy + ')'}
              role="button"
              tabIndex={0}
              aria-label={'Go to ' + item.title}
              aria-current={on ? 'true' : undefined}
              data-vessel={index}
              data-vessel-active={on ? 'true' : 'false'}
              onClick={() => onSelect(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(index);
                }
              }}
              className={item.tone + ' fe-vessel focus:outline-none ' + (on ? 'is-active' : '')}
            >
              <circle cx="0" cy="0" r="61.5" className="fe-vessel-halo" />
              <circle cx="0" cy="0" r="56" className="fe-vessel-bg" />
              <circle cx="0" cy="0" r="48.5" className="fe-vessel-inner" />
              <GlyphPaths index={index} strokeWidth={2.2} strokeClass="fe-vessel-glyph" dotClass="fe-vessel-dot" />
            </g>
          );
        })}

        {/* Central Simplicity lid medallion */}
        <circle cx="0" cy="0" r="45" className="fe-seal-well fe-seal-outer-rim" strokeWidth="2" />
        <circle cx="0" cy="0" r="39.5" fill="none" className="fe-seal-inner-rim" strokeWidth="0.9" />
        <text
          x="0"
          y="5.5"
          textAnchor="middle"
          className="fe-seal-centre-text"
          fontFamily={SERIF}
          fontStyle="italic"
          fontWeight="500"
          fontSize="16"
        >
          Simplicity
        </text>
      </svg>
    </div>
  );
}

function FrameworkLegend({ activeIndex, onSelect, className = '' }) {
  return (
    <ul className={'flex flex-wrap justify-center gap-x-3.5 gap-y-2 ' + className} aria-label="The five essentials">
      {ESSENTIALS.map((item, i) => {
        const on = i === activeIndex;
        return (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={on ? 'true' : undefined}
              className={
                item.tone +
                ' fe-legend inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-sans text-[13px] font-semibold cursor-pointer transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ' +
                (on ? 'is-active' : '')
              }
            >
              <span aria-hidden="true" className="fe-legend-swatch inline-block h-2.5 w-2.5 rounded-[2px]" />
              {item.title}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Before and after wipe slider                                        */
/* ------------------------------------------------------------------ */

const DEFAULT_SPLIT = 50;

function BeforeAfterWipe({ index, idPrefix }) {
  const [split, setSplit] = useState(DEFAULT_SPLIT);
  const frameRef = useRef(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX) => {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    const pct = ((clientX - r.left) / r.width) * 100;
    setSplit(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {
      /* capture is best effort */
    }
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    setFromClientX(e.clientX);
  };
  const stopDrag = (e) => {
    dragging.current = false;
    try {
      if (e.currentTarget.hasPointerCapture && e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch (err) {
      /* ignore */
    }
  };
  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 4;
    let next = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = split - step;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = split + step;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = 100;
    if (next === null) return;
    e.preventDefault();
    setSplit(Math.min(100, Math.max(0, next)));
  };

  const rounded = Math.round(split);
  const title = ESSENTIALS[index].title;

  return (
    <div
      ref={frameRef}
      role="slider"
      tabIndex={0}
      aria-label={title + ': drag to compare before and after'}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={rounded}
      aria-valuetext={rounded + '% before, ' + (100 - rounded) + '% after'}
      data-wipe={idPrefix}
      data-tone={ESSENTIALS[index].tone}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onKeyDown={onKeyDown}
      className={ESSENTIALS[index].tone + ' fe-wipe relative w-full aspect-[340/220] overflow-hidden rounded-xl border border-[#DCE3EE] dark:border-[#24324A] cursor-ew-resize select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C4094] dark:focus-visible:ring-[#9BB8F0] focus-visible:ring-offset-2'}
      style={{ touchAction: 'pan-y', userSelect: 'none', WebkitUserSelect: 'none' }}
    >
      {/* After underneath, full frame */}
      <Drawing index={index} mode="after" idPrefix={idPrefix} />
      {/* Before on top, clipped to the left of the handle */}
      <div
        className="absolute inset-0"
        data-wipe-clip={idPrefix}
        style={{ clipPath: 'inset(0 calc(100% - ' + split + '%) 0 0)', WebkitClipPath: 'inset(0 calc(100% - ' + split + '%) 0 0)' }}
        aria-hidden="true"
      >
        <Drawing index={index} mode="before" idPrefix={idPrefix} />
      </div>

      {/* Divider and drag knob */}
      <div
        className="absolute top-0 bottom-0 pointer-events-none fe-divider"
        style={{ left: split + '%', width: '2px', transform: 'translateX(-1px)' }}
        aria-hidden="true"
      />
      <div
        className="fe-knob absolute top-[72%] flex h-9 w-9 items-center justify-center rounded-full pointer-events-none"
        style={{ left: split + '%', transform: 'translate(-50%, -50%)' }}
        aria-hidden="true"
      >
        <ChevronsLeftRight className="h-[18px] w-[18px]" strokeWidth={2.2} />
      </div>

      {/* Corner labels */}
      <span
        className={
          'fe-tag fe-tag-before absolute left-3 top-3 pointer-events-none transition-opacity duration-150 motion-reduce:transition-none ' +
          (split < 14 ? 'opacity-0' : 'opacity-100')
        }
        aria-hidden="true"
      >
        Before
      </span>
      <span
        className={
          'fe-tag fe-tag-after absolute right-3 top-3 pointer-events-none transition-opacity duration-150 motion-reduce:transition-none ' +
          (split > 86 ? 'opacity-0' : 'opacity-100')
        }
        aria-hidden="true"
      >
        After
      </span>
    </div>
  );
}

function DragHint() {
  return (
    <p className="flex items-center gap-1.5 text-[13px] font-sans text-[#64748B] dark:text-[#A8B4C4]">
      <ChevronsLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
      Drag to compare
    </p>
  );
}

function AfterStatement({ item, className = '' }) {
  return (
    <p className={'font-serif text-[15px] sm:text-base leading-relaxed text-[#1E293B] dark:text-[#E2E8F0] ' + className}>
      <span className="fe-accent-text font-sans text-sm font-bold">After: </span>
      {item.after}
    </p>
  );
}

function BeforeStatement({ item }) {
  return (
    <p className="mt-5 rounded-lg bg-[#F8F4F2] dark:bg-[#172033] border border-[#EADFD9] dark:border-[#2B3850] px-4 py-3 font-serif text-[15px] xl:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
      <span className="font-sans text-sm font-bold text-[#8A5A50] dark:text-[#E0A39C]">Before: </span>
      {item.before}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const READING_LINE = 0.38;

export default function CoreLevers() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);
  const activeRef = useRef(0);

  // Deterministic scroll sync: the item whose box crosses the reading line
  // (38% of the viewport height) is active. Above the first item, item 0 is
  // active; below the last item, the last item is active.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const items = cardRefs.current.filter(Boolean);
      if (items.length !== ESSENTIALS.length) return;
      if (items[0].offsetParent === null) return; // desktop list hidden
      const line = window.innerHeight * READING_LINE;
      const rects = items.map((el) => el.getBoundingClientRect());
      let next = 0;
      if (line <= rects[0].top) {
        next = 0;
      } else if (line >= rects[rects.length - 1].bottom) {
        next = rects.length - 1;
      } else {
        let found = -1;
        for (let i = 0; i < rects.length; i++) {
          if (line >= rects[i].top && line <= rects[i].bottom) {
            found = i;
            break;
          }
        }
        if (found === -1) {
          // Reading line sits in a gap: pick the nearest item.
          let best = Infinity;
          rects.forEach((r, i) => {
            const d = line < r.top ? r.top - line : line - r.bottom;
            if (d < best) {
              best = d;
              found = i;
            }
          });
        }
        next = found;
      }
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActiveIndex(next);
      }
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToItem = (i) => {
    const el = cardRefs.current[i];
    if (!el || typeof window === 'undefined') return;
    const r = el.getBoundingClientRect();
    const line = window.innerHeight * READING_LINE;
    const top = window.scrollY + r.top + r.height / 2 - line;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  };

  const mobileRefs = useRef([]);
  const goToItem = (i) => {
    const desktop = cardRefs.current[i];
    if (desktop && desktop.offsetParent !== null) {
      scrollToItem(i);
      return;
    }
    const el = mobileRefs.current[i];
    if (!el || typeof window === 'undefined') return;
    activeRef.current = i;
    setActiveIndex(i);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = window.scrollY + el.getBoundingClientRect().top - 88;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  };

  const active = ESSENTIALS[activeIndex];

  return (
    <section
      aria-labelledby="five-essentials-heading"
      className="fe-section edge-lit-dm relative rounded-3xl bg-white dark:bg-[#0F1829] text-[#0F172A] dark:text-[#F8FAFC] border border-[#E2E4E8] dark:border-[#1E293B] shadow-sm p-5 sm:p-10 lg:p-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <h2 id="five-essentials-heading" className="font-serif text-3xl md:text-5xl font-bold tracking-tight leading-tight text-[#0F172A] dark:text-white">
            The Five Essentials
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed">
            Five rules I come back to in every company I work with. When you stop chasing everything, the work that matters becomes obvious.
          </p>
          <FrameworkLegend activeIndex={activeIndex} onSelect={goToItem} className="hidden lg:flex lg:justify-start mt-7" />
        </div>
        <div className="lg:col-span-6 flex flex-col items-center">
          <FrameworkMark activeIndex={activeIndex} onSelect={goToItem} size="lg" />
          <FrameworkLegend activeIndex={activeIndex} onSelect={goToItem} className="lg:hidden mt-5" />
        </div>
      </div>

      {/* Desktop: sticky result panel on the left, scrolling Essentials on the right */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-12 items-start mt-12">
        <div className="lg:col-span-6 lg:sticky lg:top-24" data-sticky-panel="desktop">
          <div className={active.tone + ' fe-panel rounded-2xl border bg-[#F7F9FC] dark:bg-[#0C1424] p-6 xl:p-7'}>
            <div className="min-h-[196px]" data-active-panel={activeIndex}>
              {/* The Essential's name stays once, on the active card to the right.
                  This panel shows what changes with advisory, so its header is a
                  quiet contextual label rather than a repeat of the name. */}
              <p
                data-active-title="desktop"
                className="fe-accent-text flex items-center gap-3 font-sans text-sm font-bold tracking-wide"
              >
                <span className="fe-glyph-badge inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                  <EssentialGlyph index={activeIndex} className="h-6 w-6" />
                </span>
                <span>With advisory</span>
                <span className="sr-only">{': ' + active.title}</span>
              </p>
              <p className="mt-3 font-serif text-[15px] xl:text-base leading-relaxed text-[#334155] dark:text-slate-300">
                {active.effect}
              </p>
              <AfterStatement item={active} className="mt-2" />
            </div>

            <div className="mt-4">
              <BeforeAfterWipe key={activeIndex} index={activeIndex} idPrefix="desktop" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <DragHint />
              <div className="flex items-center gap-1" role="group" aria-label="Jump to an essential">
                {ESSENTIALS.map((item, i) => {
                  const on = i === activeIndex;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      aria-label={'Go to ' + item.title}
                      aria-current={on ? 'true' : undefined}
                      onClick={() => scrollToItem(i)}
                      className={item.tone + ' group flex h-6 items-center px-1 cursor-pointer focus:outline-none'}
                    >
                      <span
                        className={
                          'block h-2 rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none group-focus-visible:ring-2 group-focus-visible:ring-[#1C4094] ' +
                          (on ? 'fe-accent-bg w-6' : 'w-2 bg-[#C3CEDD] dark:bg-[#3A4A66] group-hover:bg-[#8FA3C4]')
                        }
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6 lg:pb-[26vh]">
          {ESSENTIALS.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <article
                key={item.title}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                data-index={i}
                data-essential-card={item.title}
                tabIndex={0}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => scrollToItem(i)}
                onFocus={(e) => {
                  if (e.target === e.currentTarget && e.currentTarget.matches(':focus-visible')) scrollToItem(i);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    scrollToItem(i);
                  }
                }}
                className={
                  item.tone +
                  ' fe-card min-h-[300px] rounded-2xl border p-6 xl:p-7 cursor-pointer transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ' +
                  (isActive ? 'is-active bg-white dark:bg-[#13203A]' : 'bg-[#FBFCFD] dark:bg-[#0F1829]')
                }
              >
                <h3 className="flex items-center gap-3 font-serif text-2xl xl:text-[28px] font-bold leading-snug text-[#0F172A] dark:text-white">
                  <span className={'fe-glyph-badge inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ' + (isActive ? 'is-active' : '')}>
                    <EssentialGlyph index={i} className="h-6 w-6" />
                  </span>
                  {item.title}
                  <span
                    aria-hidden="true"
                    className={'fe-accent-bg ml-auto inline-block h-2.5 w-2.5 shrink-0 rounded-full transition-opacity duration-200 ' + (isActive ? 'opacity-100' : 'opacity-0')}
                  />
                </h3>
                <p className="mt-3 font-serif text-[15px] xl:text-base leading-relaxed text-[#334155] dark:text-slate-300">
                  {item.summary}
                </p>
                <BeforeStatement item={item} />
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile and tablet: one self-contained card per Essential */}
      <div className="lg:hidden mt-8 space-y-6">
        {ESSENTIALS.map((item, i) => (
          <article
            key={item.title}
            ref={(el) => {
              mobileRefs.current[i] = el;
            }}
            data-essential-mobile={item.title}
            className={item.tone + ' fe-card is-active rounded-2xl border bg-white dark:bg-[#0F1829] p-4 sm:p-6'}
          >
            <h3 className="flex items-center gap-3 font-serif text-2xl font-bold leading-snug text-[#0F172A] dark:text-white">
              <span className="fe-glyph-badge is-active inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <EssentialGlyph index={i} className="h-6 w-6" />
              </span>
              {item.title}
            </h3>
            <p className="mt-3 font-serif text-[15px] leading-relaxed text-[#334155] dark:text-slate-300">{item.summary}</p>
            <BeforeStatement item={item} />
            <div className="mt-4">
              <BeforeAfterWipe index={i} idPrefix={'mobile-' + i} />
            </div>
            <div className="mt-2.5">
              <DragHint />
            </div>
            <div className="mt-4 border-t border-[#E6EBF2] dark:border-[#1E293B] pt-4">
              <p className="font-serif text-[15px] leading-relaxed text-[#334155] dark:text-slate-300">{item.effect}</p>
              <AfterStatement item={item} className="mt-2" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
