// Animated hero illustration: server rack on the left, sunlit vista window in
// the center, dual dashboards on the right, data flowing from the window-side
// monitor to the server and then to the cloud, and vapor rising from the mug.
//
// Self-contained: all keyframes live in the <style> block so the piece animates
// wherever it is dropped in. Respects prefers-reduced-motion.

const FLOWS = [
  {
    id: 'monitor-to-server',
    // Starts at the left edge of the window-side monitor, drops onto the warm
    // desk band so the bright cyan stream stays clearly visible.
    d: 'M 700 296 C 668 336 618 358 548 362 C 470 366 404 374 344 382 C 312 386 288 382 268 370',
    delay: '0s',
    dur: '4.4s',
  },
  {
    id: 'server-to-cloud',
    // Lifts off the top of the rack and arcs into the cloud floating in the window.
    d: 'M 208 149 C 300 116 352 110 420 132 C 468 147 498 168 514 190',
    delay: '0.8s',
    dur: '3.8s',
  },
  {
    id: 'server-to-cloud-2',
    d: 'M 208 149 C 300 116 352 110 420 132 C 468 147 498 168 514 190',
    delay: '2.0s',
    dur: '3.8s',
  },
]

const WISPS = [
  { cls: 'w1', d: 'M 654 344 C 642 322 666 310 654 288 C 644 270 659 262 654 244', delay: '0s' },
  { cls: 'w2', d: 'M 672 347 C 662 325 684 313 674 291 C 664 273 680 263 675 247', delay: '1.4s' },
  { cls: 'w3', d: 'M 690 344 C 680 323 702 311 692 290 C 683 273 698 264 693 248', delay: '2.8s' },
]

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'

const STYLE = `
.heroart { shape-rendering: geometricPrecision; }

/* --- LEDs on the rack --- */
.heroart .ha-led { fill: #22D3EE; animation: ha-pulse 2.4s ease-in-out infinite; }
@keyframes ha-pulse { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }

/* --- Blinking status dot --- */
.heroart .ha-blink { fill: #34D399; animation: ha-blink 2.2s steps(1, end) infinite; }
@keyframes ha-blink { 0%, 55% { opacity: 1; } 56%, 100% { opacity: .12; } }

/* --- Dashed data streams --- */
.heroart .ha-flow { animation: ha-dash .9s linear infinite; }
@keyframes ha-dash { to { stroke-dashoffset: -20; } }

/* --- Glowing data packets travelling along the streams --- */
.heroart .ha-packet {
  transform-box: fill-box;
  transform-origin: center;
  offset-rotate: 0deg;
  animation-name: ha-packet;
  animation-timing-function: cubic-bezier(.5, .05, .5, .95);
  animation-iteration-count: infinite;
}
@keyframes ha-packet {
  0%   { offset-distance: 0%;   opacity: 0; transform: scale(.5); }
  10%  {                        opacity: 1; transform: scale(1); }
  85%  {                        opacity: 1; transform: scale(1); }
  100% { offset-distance: 100%; opacity: 0; transform: scale(.5); }
}

/* --- Screen scanline sweep --- */
.heroart .ha-scan { animation: ha-scan 5.5s linear infinite; }
@keyframes ha-scan {
  0%   { transform: translateY(-140px); opacity: 0; }
  12%  {                                opacity: .85; }
  82%  {                                opacity: .85; }
  100% { transform: translateY(150px);  opacity: 0; }
}

/* --- Clouds drifting behind the window --- */
.heroart .ha-skycloud.c1 { animation: ha-drift 46s ease-in-out infinite alternate; }
.heroart .ha-skycloud.c2 { animation: ha-drift 34s ease-in-out infinite alternate-reverse; }
@keyframes ha-drift { from { transform: translateX(-16px); } to { transform: translateX(18px); } }

/* --- Birds gliding across the vista --- */
.heroart .ha-birds { animation: ha-glide 90s linear infinite; }
@keyframes ha-glide {
  0%   { transform: translateX(-70px); }
  100% { transform: translateX(310px); }
}

/* --- Sun halo breathe --- */
.heroart .ha-sun-glow { animation: ha-sun 7s ease-in-out infinite; }
@keyframes ha-sun { 0%, 100% { opacity: .7; } 50% { opacity: 1; } }

/* --- Cloud in the window bobbing --- */
.heroart .ha-target-cloud {
  transform-box: fill-box;
  transform-origin: center;
  animation: ha-bob 6s ease-in-out infinite;
}
@keyframes ha-bob { 0%, 100% { transform: translateY(-3px); } 50% { transform: translateY(3px); } }

/* --- Expanding signal rings around the cloud --- */
.heroart .ha-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: ha-ring 3.4s ease-out infinite;
}
@keyframes ha-ring {
  0%   { transform: scale(.8); opacity: .55; }
  100% { transform: scale(1.45); opacity: 0; }
}

/* --- Rack ambient glow --- */
.heroart .ha-machine-glow { animation: ha-machine 5s ease-in-out infinite; }
@keyframes ha-machine { 0%, 100% { opacity: .85; } 50% { opacity: 1; } }

/* --- Coffee vapor --- */
.heroart .ha-wisp {
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: ha-wisp 4.2s ease-in-out infinite;
}
@keyframes ha-wisp {
  0%   { opacity: 0;   transform: translateY(8px)  scaleX(.85); }
  25%  { opacity: .7; }
  70%  { opacity: .45; }
  100% { opacity: 0;   transform: translateY(-22px) scaleX(1.2); }
}

/* --- Window light beams --- */
.heroart .ha-beam-a { animation: ha-beam 6s ease-in-out infinite; }
.heroart .ha-beam-b { animation: ha-beam 7.5s ease-in-out infinite; }
@keyframes ha-beam { 0%, 100% { opacity: .12; } 50% { opacity: .26; } }

/* --- Robot eyes: look left, blink, look right --- */
.heroart .ha-robot-eyes {
  transform-box: fill-box;
  transform-origin: center;
  animation: ha-eye-idle 7s ease-in-out infinite;
}
@keyframes ha-eye-idle {
  0%, 30%, 50%, 100% { transform: translateX(0) scaleY(1); opacity: 1; }
  35%, 42%          { transform: translateX(-1.5px) scaleY(1); }
  46%               { transform: translateX(0) scaleY(.12); opacity: .7; }
  48%               { transform: translateX(0) scaleY(1); opacity: 1; }
  70%, 78%          { transform: translateX(1.5px) scaleY(1); }
}

/* --- Respect reduced motion --- */
@media (prefers-reduced-motion: reduce) {
  .heroart *, .heroart *::before, .heroart *::after {
    animation: none !important;
    transition: none !important;
  }
}
`

export default function HeroScene() {
  // Keyboard perspective geometry (recentered under the monitor pair)
  const kbTopY = 396
  const kbBotY = 438
  const kbTopL = 790
  const kbTopR = 960
  const kbBotL = 764
  const kbBotR = 980
  const kbLeftAt = y => kbTopL + (kbBotL - kbTopL) * ((y - kbTopY) / (kbBotY - kbTopY))
  const kbRightAt = y => kbTopR + (kbBotR - kbTopR) * ((y - kbTopY) / (kbBotY - kbTopY))

  // Feature-detect offset-path so packets are not shown misplaced on unsupported browsers.
  const canOffsetPath =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('offset-path: path("M 0 0 L 1 1")')

  const kbRows = [
    { y: 402, h: 7, count: 13 },
    { y: 411, h: 7, count: 13 },
    { y: 420, h: 7, count: 12 },
  ]

  const bottomSegs = [0.14, 0.16, 0.4, 0.16, 0.14]
  const bottomY = 429
  const bottomH = 8
  const bottomGap = 2
  const bottomL = kbLeftAt(bottomY) + 6
  const bottomR = kbRightAt(bottomY) - 6
  const bottomAvail = bottomR - bottomL - bottomGap * (bottomSegs.length - 1)
  const bottomKeys = (() => {
    let cursor = bottomL
    return bottomSegs.map(f => {
      const w = bottomAvail * f
      const key = { x: cursor, y: bottomY, w, h: bottomH }
      cursor += w + bottomGap
      return key
    })
  })()

  return (
    <svg
      className="heroart"
      viewBox="0 0 1150 500"
      role="img"
      aria-label="Animated anime-style workspace: data flows from the monitor beside the window to a glowing server rack on the left and then up to a cloud in the window, while vapor rises from a mug labeled Where's my coffee"
      preserveAspectRatio="xMaxYMax meet"
    >
      <style>{STYLE}</style>

      <defs>
        <linearGradient id="ha-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9C2" />
          <stop offset=".5" stopColor="#F9C99A" />
          <stop offset="1" stopColor="#B9E4F8" />
        </linearGradient>
        <linearGradient id="ha-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E90FF" />
          <stop offset=".5" stopColor="#67CEFF" />
          <stop offset=".8" stopColor="#FFE8A3" />
          <stop offset="1" stopColor="#FFC56B" />
        </linearGradient>
        <linearGradient id="ha-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FE0FF" />
          <stop offset="1" stopColor="#2E9FC9" />
        </linearGradient>
        <linearGradient id="ha-mountain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6FA8B8" />
          <stop offset="1" stopColor="#2E6170" />
        </linearGradient>
        <linearGradient id="ha-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3A05C" />
          <stop offset=".45" stopColor="#B85C2E" />
          <stop offset="1" stopColor="#7A351B" />
        </linearGradient>
        <linearGradient id="ha-wood-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFD08A" />
          <stop offset=".5" stopColor="#EAA45E" />
          <stop offset="1" stopColor="#C46F32" />
        </linearGradient>
        <linearGradient id="ha-machine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3E5A73" />
          <stop offset=".45" stopColor="#162235" />
          <stop offset="1" stopColor="#050A14" />
        </linearGradient>
        <linearGradient id="ha-machine-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5A7A94" />
          <stop offset="1" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="ha-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06404F" />
          <stop offset="1" stopColor="#03101C" />
        </linearGradient>
        <linearGradient id="ha-screen-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34D399" stopOpacity=".55" />
          <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ha-mouse" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6FF7E0" />
          <stop offset=".45" stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="ha-keycap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2E8F0" />
          <stop offset="1" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="ha-kbd-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B4B61" />
          <stop offset="1" stopColor="#0B1220" />
        </linearGradient>
        <linearGradient id="ha-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF6C7" stopOpacity=".5" />
          <stop offset="1" stopColor="#FFF6C7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ha-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".28" />
          <stop offset=".4" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ha-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFFCE0" />
          <stop offset=".5" stopColor="#FFE066" stopOpacity=".85" />
          <stop offset="1" stopColor="#FFB347" stopOpacity=".2" />
        </radialGradient>
        <pattern id="ha-dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="#7C4A2D" opacity=".16" />
        </pattern>
        <filter id="ha-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="ha-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <filter id="ha-flow-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="ha-window">
          <rect x="392" y="70" width="360" height="244" rx="18" />
        </clipPath>
        <clipPath id="ha-screen-l">
          <rect x="708" y="232" width="152" height="114" rx="6" />
        </clipPath>
        <clipPath id="ha-screen-r">
          <rect x="883" y="213" width="158" height="132" rx="7" />
        </clipPath>
      </defs>

      {/* ===== Warm room wall ===== */}
      <rect width="1150" height="500" fill="url(#ha-wall)" />
      <circle cx="620" cy="120" r="250" fill="#FFD98A" opacity=".26" filter="url(#ha-blur)" />
      <circle cx="120" cy="100" r="170" fill="#F472B6" opacity=".10" filter="url(#ha-blur)" />
      <circle cx="1030" cy="90" r="190" fill="#FFD98A" opacity=".16" filter="url(#ha-blur)" />
      <rect width="1150" height="500" fill="url(#ha-dots)" />

      {/* ===== Left shelves + hanging plant ===== */}
      <g opacity=".95">
        <rect x="0" y="40" width="130" height="10" rx="4" fill="#8A4B2E" />
        <rect x="0" y="120" width="110" height="9" rx="4" fill="#8A4B2E" />
        {[0, 1, 2, 3, 4].map(i => (
          <rect
            key={i}
            x={10 + i * 20}
            y={14 + (i % 2) * 4}
            width="12"
            height="26"
            rx="2"
            fill={i % 2 ? '#F97316' : '#A16207'}
          />
        ))}
        {[0, 1, 2, 3].map(i => (
          <rect
            key={`b-${i}`}
            x={8 + i * 22}
            y={94}
            width="14"
            height="26"
            rx="2"
            fill={i % 2 ? '#16A34A' : '#CA8A04'}
          />
        ))}
        <path d="M 76 54 C 60 80 92 96 72 126 C 62 144 84 158 70 176" fill="none" stroke="#22C55E" strokeWidth="3" />
        <path d="M 88 54 C 100 78 78 98 98 122" fill="none" stroke="#16A34A" strokeWidth="2.5" />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <ellipse
            key={`leaf-${i}`}
            cx={64 + (i % 3) * 16}
            cy={74 + i * 16}
            rx="11"
            ry="6"
            fill={i % 2 ? '#84CC16' : '#22C55E'}
            transform={`rotate(${i % 2 ? 28 : -28} ${64 + (i % 3) * 16} ${74 + i * 16})`}
            opacity=".95"
          />
        ))}
      </g>

      {/* ===== Right shelves + plant (decor, may crop on narrow containers) ===== */}
      <g opacity=".92">
        <rect x="1020" y="38" width="130" height="10" rx="4" fill="#8A4B2E" />
        <rect x="1040" y="118" width="110" height="9" rx="4" fill="#8A4B2E" />
        {[0, 1, 2, 3, 4].map(i => (
          <rect
            key={`rb-${i}`}
            x={1032 + i * 20}
            y={12 + (i % 2) * 4}
            width="12"
            height="26"
            rx="2"
            fill={i % 2 ? '#16A34A' : '#CA8A04'}
          />
        ))}
        <ellipse cx="1076" cy="64" rx="18" ry="12" fill="#84CC16" opacity=".9" />
        <ellipse cx="1094" cy="76" rx="14" ry="9" fill="#22C55E" opacity=".85" />
      </g>

      {/* ===== Pendant lamp ===== */}
      <g>
        <line x1="150" y1="0" x2="150" y2="46" stroke="#334155" strokeWidth="4" />
        <path d="M 120 68 C 124 46 176 46 180 68 Z" fill="#1E293B" />
        <ellipse cx="150" cy="68" rx="30" ry="8" fill="#334155" />
        <circle cx="150" cy="66" r="8" fill="#FDE68A" />
        <circle cx="150" cy="66" r="26" fill="#FDE68A" opacity=".35" filter="url(#ha-blur)" />
      </g>

      {/* ===== Wide window with sunlit vista ===== */}
      <g>
        <rect x="378" y="54" width="388" height="274" rx="26" fill="#FFFFFF" opacity=".86" />
        <rect x="392" y="70" width="360" height="244" rx="18" fill="url(#ha-sky)" />
        <g clipPath="url(#ha-window)">
          {/* Drifting clouds */}
          <g className="ha-skycloud c1">
            <ellipse cx="500" cy="120" rx="52" ry="24" fill="#FFFFFF" opacity=".95" />
            <ellipse cx="538" cy="102" rx="44" ry="29" fill="#FFFFFF" opacity=".98" />
            <ellipse cx="574" cy="118" rx="50" ry="25" fill="#FFFFFF" opacity=".94" />
            <ellipse cx="530" cy="134" rx="72" ry="22" fill="#FFFFFF" opacity=".98" />
          </g>
          <g className="ha-skycloud c2">
            <ellipse cx="428" cy="170" rx="38" ry="15" fill="#FFFFFF" opacity=".8" />
            <ellipse cx="452" cy="160" rx="25" ry="18" fill="#FFFFFF" opacity=".88" />
          </g>

          {/* Sun */}
          <g className="ha-sun-glow">
            <circle cx="700" cy="114" r="68" fill="url(#ha-sun)" />
            <g stroke="#FFF4C2" strokeWidth="3" strokeLinecap="round" opacity=".95">
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => (
                <line key={a} x1="700" y1="82" x2="700" y2="66" transform={`rotate(${a} 700 114)`} />
              ))}
            </g>
            <circle cx="700" cy="114" r="24" fill="#FFF7CC" />
            <circle cx="700" cy="114" r="14" fill="#FFFFFF" opacity=".95" />
          </g>

          {/* Birds */}
          <g
            className="ha-birds"
            stroke="#0F172A"
            strokeWidth="1.6"
            fill="none"
            opacity=".55"
            strokeLinecap="round"
          >
            <path d="M 430 150 q 5 -5 10 0 q 5 -5 10 0" />
            <path d="M 470 134 q 4 -4 8 0 q 4 -4 8 0" />
            <path d="M 452 168 q 3 -3 6 0 q 3 -3 6 0" />
          </g>

          {/* Mountains + lake */}
          <path
            d="M 392 244 L 470 214 L 530 236 L 600 206 L 680 236 L 752 222 V 314 H 392 Z"
            fill="url(#ha-mountain)"
            opacity=".75"
          />
          <path d="M 392 264 L 480 244 L 560 260 L 640 240 L 752 258 V 314 H 392 Z" fill="#2E6170" opacity=".72" />
          <rect x="392" y="274" width="360" height="40" fill="url(#ha-lake)" opacity=".9" />

          {/* Target cloud with signal rings */}
          <g className="ha-target-cloud">
            <circle cx="554" cy="188" r="38" fill="#7DD3FC" opacity=".45" filter="url(#ha-blur)" />
            <g className="ha-ring" stroke="#38BDF8" strokeWidth="1.6" fill="none">
              <circle cx="554" cy="188" r="44" />
            </g>
            <g className="ha-ring" stroke="#38BDF8" strokeWidth="1.4" fill="none" style={{ animationDelay: '1.7s' }}>
              <circle cx="554" cy="188" r="44" />
            </g>
            <path
              d="M 500 180 a 24 24 0 0 1 24 -25 a 29 29 0 0 1 55 -7 a 27 27 0 0 1 28 33 a 23 23 0 0 1 -7 43 h -74 a 25 25 0 0 1 -26 -44 z"
              fill="#FFFFFF"
              stroke="#38BDF8"
              strokeWidth="2.4"
            />
          </g>
        </g>

        {/* Glass sheen */}
        <rect x="392" y="70" width="360" height="244" rx="18" fill="url(#ha-glass)" />

        {/* Frame */}
        <rect x="392" y="70" width="360" height="244" rx="18" fill="none" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M 378 330 H 768" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
      </g>

      {/* ===== Server rack on the left ===== */}
      <g className="ha-machine-glow">
        <rect x="58" y="136" width="226" height="268" rx="22" fill="#22D3EE" opacity=".22" filter="url(#ha-blur)" />
        <rect x="74" y="150" width="150" height="236" rx="14" fill="url(#ha-machine)" stroke="#0F172A" strokeWidth="3" />
        <rect x="224" y="150" width="44" height="236" rx="10" fill="url(#ha-machine-side)" stroke="#0F172A" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
          <line
            key={`vent-${i}`}
            x1="232"
            y1={170 + i * 22}
            x2="260"
            y2={170 + i * 22}
            stroke="#0F172A"
            strokeWidth="3"
            opacity=".7"
          />
        ))}
        <rect x="88" y="164" width="124" height="206" rx="10" fill="#020617" opacity=".55" />

        {/* Status strip */}
        <rect x="96" y="170" width="108" height="14" rx="3" fill="#04121C" stroke="#155E75" strokeWidth="1" />
        <circle cx="103" cy="177" r="2.4" fill="#34D399" />
        <text x="110" y="180" fontSize="7.5" fontFamily={MONO} fill="#5EEAD4">
          99.99% uptime
        </text>

        {/* Rack units */}
        {[0, 1, 2, 3, 4].map(i => (
          <g key={i} transform={`translate(0 ${i * 36})`}>
            <rect x="96" y="190" width="108" height="30" rx="6" fill="#111827" stroke="#1E293B" />
            <circle cx="110" cy="205" r="10" fill="#22D3EE" opacity=".22" filter="url(#ha-soft)" />
            <circle className="ha-led" cx="110" cy="205" r="4.5" style={{ animationDelay: `${i * 0.32}s` }} />
            <circle cx="122" cy="205" r="2.8" fill="#4ADE80" opacity=".9" />
            <rect x="134" y="200" width="56" height="4" rx="2" fill="#38BDF8" opacity=".6" />
            <rect x="134" y="208" width="38" height="3" rx="1.5" fill="#38BDF8" opacity=".35" />
          </g>
        ))}

        <path d="M 92 386 V 398 M 210 386 V 398" stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* ===== Wooden desk ===== */}
      <path d="M 38 386 H 1112 L 1140 500 H 0 Z" fill="url(#ha-wood)" />
      <path d="M 38 386 H 1112 L 1104 405 H 46 Z" fill="url(#ha-wood-top)" />
      <path
        d="M 88 430 C 260 418 460 460 680 438 S 1010 422 1120 450"
        fill="none"
        stroke="#6B3E2E"
        strokeWidth="2"
        opacity=".4"
      />
      <path
        d="M 120 470 C 330 455 520 486 760 466 S 1030 468 1130 480"
        fill="none"
        stroke="#6B3E2E"
        strokeWidth="2"
        opacity=".25"
      />
      <rect x="64" y="414" width="130" height="70" rx="6" fill="#A85D36" stroke="#6B3E2E" strokeWidth="2" opacity=".85" />
      <rect x="956" y="414" width="130" height="70" rx="6" fill="#A85D36" stroke="#6B3E2E" strokeWidth="2" opacity=".85" />
      <rect x="118" y="444" width="22" height="4" rx="2" fill="#3B2418" />
      <rect x="1010" y="444" width="22" height="4" rx="2" fill="#3B2418" />

      {/* ===== Animated sunbeams from the window across the desk ===== */}
      <g fill="url(#ha-beam)">
        <polygon className="ha-beam-a" points="470,330 610,330 980,500 560,500" />
        <polygon className="ha-beam-b" points="560,330 660,330 1080,500 820,500" />
      </g>

{/* ===== Tiny desk robot companion ===== */}
<g className="ha-float">
  {/* Hover glow */}
  <ellipse cx="530" cy="452" rx="22" ry="4" fill="#22D3EE" opacity=".35" filter="url(#ha-blur)" />

  {/* Antenna */}
  <line x1="530" y1="404" x2="530" y2="414" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
  <circle className="ha-blink" cx="530" cy="401" r="2.5" fill="#FBBF24" />

  {/* Body */}
  <rect x="510" y="414" width="40" height="32" rx="9" fill="#1E293B" stroke="#0B1220" strokeWidth="2" />
  <rect x="510" y="414" width="40" height="10" rx="9" fill="#334155" />
  <rect x="510" y="420" width="40" height="4" fill="#334155" />

  {/* Screen face */}
  <rect x="514" y="420" width="32" height="18" rx="4" fill="#04121C" stroke="#22D3EE" strokeWidth="1.2" />

  {/* Eyes (blink + look around) */}
  <g className="ha-robot-eyes">
    <rect x="521" y="424" width="4" height="8" rx="2" fill="#5EEAD4" />
    <rect x="535" y="424" width="4" height="8" rx="2" fill="#5EEAD4" />
  </g>

  {/* Status mouth */}
  <rect x="524" y="435" width="12" height="2" rx="1" fill="#22D3EE" opacity=".7" />

  {/* Side bolts */}
  <circle cx="509" cy="432" r="2.5" fill="#475569" />
  <circle cx="551" cy="432" r="2.5" fill="#475569" />

  {/* Little feet */}
  <rect x="516" y="444" width="6" height="4" rx="1.5" fill="#0F172A" />
  <rect x="538" y="444" width="6" height="4" rx="1.5" fill="#0F172A" />
</g>

      {/* ===== Dual monitor setup ===== */}
      <g>
        {/* Wall light spill */}
        <rect x="690" y="214" width="190" height="150" rx="16" fill="#22D3EE" opacity=".10" filter="url(#ha-blur)" />
        <rect x="864" y="194" width="196" height="170" rx="16" fill="#34D399" opacity=".10" filter="url(#ha-blur)" />

        {/* Shared desk shadow + screen glow */}
        <ellipse cx="875" cy="394" rx="190" ry="9" fill="#000000" opacity=".14" />
        <ellipse cx="875" cy="396" rx="176" ry="12" fill="#38BDF8" opacity=".18" filter="url(#ha-blur)" />
        <ellipse cx="784" cy="392" rx="84" ry="10" fill="#22D3EE" opacity=".16" filter="url(#ha-blur)" />
        <ellipse cx="962" cy="392" rx="90" ry="10" fill="#34D399" opacity=".15" filter="url(#ha-blur)" />

        {/* --- Left monitor stand --- */}
        <path d="M 776 354 L 792 354 L 796 384 L 772 384 Z" fill="#263348" stroke="#0B1220" strokeWidth="2" strokeLinejoin="round" />
        <rect x="746" y="384" width="76" height="9" rx="4.5" fill="#1E293B" stroke="#0B1220" strokeWidth="2" />
        <line x1="752" y1="386.5" x2="816" y2="386.5" stroke="#94A3B8" strokeWidth="1.2" opacity=".65" />

        {/* ===== Left / window-side monitor ===== */}
        <g>
          <rect x="700" y="224" width="168" height="130" rx="11" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
          <rect x="708" y="232" width="152" height="114" rx="6" fill="url(#ha-screen)" stroke="#22D3EE" strokeWidth="1.8" />

          <g clipPath="url(#ha-screen-l)">
            <rect x="708" y="232" width="152" height="114" fill="url(#ha-screen-glow)" />
            <rect className="ha-scan" x="708" y="232" width="152" height="34" fill="#7DD3FC" opacity=".14" />

            {/* Subtle grid */}
            <g stroke="#155E75" strokeWidth=".6" opacity=".3">
              {[0, 1, 2, 3, 4, 5].map(i => (
                <line key={`gx-${i}`} x1={716 + i * 24} y1="252" x2={716 + i * 24} y2="336" />
              ))}
              {[0, 1, 2, 3].map(i => (
                <line key={`gy-${i}`} x1="714" y1={256 + i * 22} x2="858" y2={256 + i * 22} />
              ))}
            </g>

            {/* Window dots + divider */}
            <circle cx="718" cy="242" r="2.6" fill="#F472B6" />
            <circle cx="728" cy="242" r="2.6" fill="#FBBF24" />
            <circle cx="738" cy="242" r="2.6" fill="#34D399" />
            <line x1="714" y1="250" x2="854" y2="250" stroke="#155E75" strokeWidth="1.2" opacity=".9" />

            {/* Topology graph */}
            <g stroke="#38BDF8" strokeWidth="1.6" opacity=".65">
              <line x1="744" y1="276" x2="776" y2="260" />
              <line x1="744" y1="276" x2="778" y2="304" />
              <line x1="744" y1="276" x2="750" y2="320" />
              <line x1="776" y1="260" x2="812" y2="282" />
              <line x1="778" y1="304" x2="812" y2="282" />
            </g>
            <g>
              <circle cx="744" cy="276" r="10" fill="#38BDF8" opacity=".18" />
              <circle cx="744" cy="276" r="4.8" fill="#38BDF8" />
              <circle cx="743" cy="275" r="1.5" fill="#ECFEFF" />

              <circle cx="776" cy="260" r="10" fill="#34D399" opacity=".18" />
              <circle cx="776" cy="260" r="4.8" fill="#34D399" />
              <circle cx="775" cy="259" r="1.5" fill="#ECFEFF" />

              <circle cx="778" cy="304" r="10" fill="#FBBF24" opacity=".18" />
              <circle cx="778" cy="304" r="4.8" fill="#FBBF24" />
              <circle cx="777" cy="303" r="1.5" fill="#FFFBEB" />

              <circle cx="812" cy="282" r="11" fill="#22D3EE" opacity=".18" />
              <circle cx="812" cy="282" r="5.4" fill="#22D3EE" />
              <circle cx="811" cy="281" r="1.6" fill="#ECFEFF" />

              <circle cx="750" cy="320" r="9" fill="#5EEAD4" opacity=".18" />
              <circle cx="750" cy="320" r="4.2" fill="#5EEAD4" />
              <circle cx="749" cy="319" r="1.3" fill="#ECFEFF" />
            </g>

            {/* Sparkline panel */}
            <rect x="822" y="256" width="34" height="32" rx="3" fill="#07131C" stroke="#22D3EE" strokeWidth="1.3" />
            <polyline
              points="826,280 832,270 838,275 844,265 852,270"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="852" cy="270" r="2.2" fill="#FBBF24" />

            {/* Status pills */}
            <rect x="822" y="294" width="34" height="5" rx="2.5" fill="#5EEAD4" opacity=".65" />
            <rect x="822" y="303" width="28" height="5" rx="2.5" fill="#38BDF8" opacity=".6" />
            <rect x="822" y="312" width="30" height="5" rx="2.5" fill="#FBBF24" opacity=".6" />

            {/* Bottom pills */}
            <rect x="716" y="330" width="52" height="4" rx="2" fill="#38BDF8" opacity=".55" />
            <rect x="776" y="330" width="32" height="4" rx="2" fill="#34D399" opacity=".5" />
          </g>
        </g>

        {/* --- Right monitor stand --- */}
        <path d="M 954 354 L 970 354 L 974 384 L 950 384 Z" fill="#263348" stroke="#0B1220" strokeWidth="2" strokeLinejoin="round" />
        <rect x="922" y="384" width="80" height="9" rx="4.5" fill="#1E293B" stroke="#0B1220" strokeWidth="2" />
        <line x1="928" y1="386.5" x2="996" y2="386.5" stroke="#94A3B8" strokeWidth="1.2" opacity=".65" />

        {/* ===== Right / larger monitor ===== */}
        <g>
          <rect x="874" y="204" width="176" height="150" rx="11" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
          <rect x="883" y="213" width="158" height="132" rx="7" fill="url(#ha-screen)" stroke="#34D399" strokeWidth="1.8" />

          <g clipPath="url(#ha-screen-r)">
            <rect x="883" y="213" width="158" height="132" fill="url(#ha-screen-glow)" />
            <rect
              className="ha-scan"
              x="883"
              y="213"
              width="158"
              height="40"
              fill="#7DD3FC"
              opacity=".12"
              style={{ animationDelay: '2.2s' }}
            />

            {/* Window dots + divider */}
            <circle cx="893" cy="223" r="2.8" fill="#FBBF24" />
            <circle cx="903" cy="223" r="2.8" fill="#38BDF8" />
            <circle cx="913" cy="223" r="2.8" fill="#34D399" />
            <circle className="ha-blink" cx="1034" cy="223" r="3" style={{ animationDelay: '.8s' }} />
            <line x1="889" y1="230" x2="1037" y2="230" stroke="#155E75" strokeWidth="1.2" opacity=".9" />

            {/* Sidebar */}
            <rect x="888" y="235" width="34" height="10" rx="2" fill="#38BDF8" opacity=".16" />
            {[0, 1, 2, 3, 4, 5].map(i => (
              <g key={i}>
                <circle
                  cx="893.5"
                  cy={252 + i * 13}
                  r="2"
                  fill={i % 3 === 0 ? '#34D399' : i % 3 === 1 ? '#38BDF8' : '#FBBF24'}
                />
                <rect
                  x="899"
                  y={250 + i * 13}
                  width="16"
                  height="4"
                  rx="2"
                  fill="#5EEAD4"
                  opacity={0.42 + i * 0.07}
                />
              </g>
            ))}

            {/* Chart label */}
            <text x="1034" y="238" textAnchor="end" fontSize="6" fontFamily={MONO} fill="#5EEAD4" opacity=".7">
              requests/s
            </text>

            {/* Area + line chart */}
            <g stroke="#155E75" strokeWidth="1" opacity=".8">
              <line x1="926" y1="248" x2="1036" y2="248" />
              <line x1="926" y1="262" x2="1036" y2="262" />
              <line x1="926" y1="276" x2="1036" y2="276" />
            </g>
            <path
              d="M 928 276 L 942 262 L 956 268 L 970 248 L 984 256 L 998 240 L 1012 250 L 1030 238 L 1030 280 L 928 280 Z"
              fill="#34D399"
              opacity=".2"
            />
            <polyline
              points="928,276 942,262 956,268 970,248 984,256 998,240 1012,250 1030,238"
              fill="none"
              stroke="#5EEAD4"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="928,270 946,264 964,270 982,254 1000,260 1018,246 1034,252"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity=".8"
            />
            <circle cx="998" cy="240" r="2.6" fill="#FBBF24" />

            {/* Bars */}
            {[
              { h: 16, c: '#34D399' },
              { h: 26, c: '#38BDF8' },
              { h: 12, c: '#FBBF24' },
              { h: 22, c: '#5EEAD4' },
              { h: 15, c: '#38BDF8' },
              { h: 18, c: '#34D399' },
            ].map((b, i) => (
              <rect
                key={i}
                x={928 + i * 9}
                y={332 - b.h}
                width="6"
                height={b.h}
                rx="1.5"
                fill={b.c}
                opacity=".85"
              />
            ))}

            {/* Donut */}
            <g>
              <circle cx="1008" cy="318" r="11" fill="none" stroke="#1E293B" strokeWidth="5" />
              <circle
                cx="1008"
                cy="318"
                r="11"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="5"
                strokeDasharray="30 39"
                strokeLinecap="round"
                transform="rotate(-90 1008 318)"
              />
              <circle
                cx="1008"
                cy="318"
                r="11"
                fill="none"
                stroke="#34D399"
                strokeWidth="5"
                strokeDasharray="14 55"
                strokeDashoffset="-34"
                strokeLinecap="round"
                transform="rotate(-90 1008 318)"
              />
              <circle cx="1008" cy="318" r="3.4" fill="#07131C" />
            </g>
          </g>
        </g>
      </g>

      {/* ===== Keyboard ===== */}
      <g>
        <ellipse cx="872" cy="446" rx="112" ry="9" fill="#000000" opacity=".18" />
        <ellipse cx="872" cy="444" rx="118" ry="12" fill="#22D3EE" opacity=".10" filter="url(#ha-blur)" />

        <polygon
          points="790,396 960,396 980,438 764,438"
          fill="url(#ha-kbd-base)"
          stroke="#0B1220"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon points="790,396 960,396 962,401 788,401" fill="#94A3B8" opacity=".65" />
        <polygon points="795,400 955,400 973,435 771,435" fill="#0B1220" opacity=".4" />

        {kbRows.map((row, ri) => {
          const left = kbLeftAt(row.y) + 6
          const right = kbRightAt(row.y) - 6
          const gap = 2
          const w = (right - left - gap * (row.count - 1)) / row.count
          return (
            <g key={ri}>
              {Array.from({ length: row.count }).map((_, i) => (
                <rect
                  key={i}
                  x={left + i * (w + gap)}
                  y={row.y}
                  width={w}
                  height={row.h}
                  rx="1.8"
                  fill="url(#ha-keycap)"
                  opacity=".95"
                />
              ))}
            </g>
          )
        })}

        {bottomKeys.map((k, i) => (
          <rect
            key={`bk-${i}`}
            x={k.x}
            y={k.y}
            width={k.w}
            height={k.h}
            rx="2"
            fill={i === 2 ? '#F1F5F9' : 'url(#ha-keycap)'}
            opacity={i === 2 ? '.85' : '.93'}
          />
        ))}
      </g>

      {/* ===== Ergonomic mouse ===== */}
      <g transform="translate(-18 0)">
        <ellipse cx="1042" cy="449" rx="26" ry="7" fill="#000000" opacity=".2" />
        <path
          d="M 1042 398 C 1058 398 1068 410 1068 425 C 1068 440 1057 450 1042 450 C 1027 450 1016 440 1016 425 C 1016 410 1026 398 1042 398 Z"
          fill="url(#ha-mouse)"
          stroke="#0B1220"
          strokeWidth="3"
        />
        <path d="M 1042 399 V 420" stroke="#0B1220" strokeWidth="2" opacity=".6" />
        <rect x="1037.5" y="405" width="9" height="16" rx="4.5" fill="#0F172A" opacity=".8" />
        <rect x="1040" y="408" width="4" height="10" rx="2" fill="#F8FAFC" />
        <path
          d="M 1024 406 C 1019 412 1017 419 1018 425"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".55"
        />
        <path
          d="M 1056 412 C 1060 418 1060 424 1058 429"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity=".35"
        />
      </g>

      {/* ===== Coffee mug ===== */}
      <g>
        <ellipse cx="679" cy="443" rx="56" ry="11" fill="#6B3E2E" opacity=".3" />
        <path d="M 711 360 h 14 a 20 20 0 0 1 0 40 h -8" fill="none" stroke="#F8FAFC" strokeWidth="9" />
        <path
          d="M 641 356 h 76 l -8 74 a 16 16 0 0 1 -16 15 h -28 a 16 16 0 0 1 -16 -15 z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="3"
        />
        <path d="M 647 362 h 64 l -3 22 h -58 z" fill="#E2E8F0" opacity=".55" />
        <ellipse cx="679" cy="356" rx="38" ry="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
        <ellipse cx="679" cy="358" rx="30" ry="6" fill="#7C4A2D" />
        <text x="679" y="390" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">
          Where&apos;s my
        </text>
        <text x="679" y="407" textAnchor="middle" fontSize="14" fontWeight="800" fill="#9A3412">
          coffee
        </text>
        <path d="M 653 424 q 26 10 52 0" fill="none" stroke="#9A3412" strokeWidth="2" opacity=".25" />
      </g>
      <g className="ha-vapor">
        {WISPS.map(w => (
          <path
            key={w.cls}
            className={`ha-wisp ${w.cls}`}
            d={w.d}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity=".6"
            style={{ animationDelay: w.delay }}
          />
        ))}
      </g>

      {/* ===== Flowing paths ===== */}
      <g fill="none" strokeLinecap="round">
        {FLOWS.map(f => (
          <path key={f.id} d={f.d} stroke="#0EA5E9" strokeWidth="6" opacity=".22" />
        ))}
        {FLOWS.map(f => (
          <path
            key={`flow-${f.id}`}
            className="ha-flow"
            d={f.d}
            stroke="#67E8F9"
            strokeWidth="3.4"
            strokeDasharray="6 14"
            filter="url(#ha-flow-glow)"
            style={{ animationDelay: f.delay }}
          />
        ))}
      </g>
      {canOffsetPath && FLOWS.map(f => (
        <g
          key={`packet-${f.id}`}
          className="ha-packet"
          style={{
            offsetPath: `path("${f.d}")`,
            WebkitOffsetPath: `path("${f.d}")`,
            animationDelay: f.delay,
            animationDuration: f.dur,
          }}
        >
          <circle r="12" fill="#38BDF8" opacity=".4" filter="url(#ha-soft)" />
          <circle r="8.5" fill="#A5F3FC" />
          <circle r="4" fill="#FFFFFF" />
        </g>
      ))}
  {/* Cloud overlay so the incoming flow terminates behind the cloud */}
  <g pointerEvents="none">
    <path
      d="M 500 180 a 24 24 0 0 1 24 -25 a 29 29 0 0 1 55 -7 a 27 27 0 0 1 28 33 a 23 23 0 0 1 -7 43 h -74 a 25 25 0 0 1 -26 -44 z"
      fill="#FFFFFF"
      stroke="#38BDF8"
      strokeWidth="2.4"
    />
  </g>
    </svg>
  )
}