// Soft isometric 3D hero illustration: sleek miniature server rack on the left,
// recessed twilight vista window with target cloud in the center-back, higher
// wooden desk with side-by-side dual dashboards, desk robot companion,
// ergonomic office chair, and two slow microservices data streams.
//
// Self-contained: drop-in replacement for HeroScene with zero external assets.
// Respects prefers-reduced-motion.

const OX = 575
const OY = 345
const IX = 0.94
const IY = 0.34

// Isometric 3D -> 2D projection helper
const iso = (x, y, z = 0) => [
  +(OX + (x - y) * IX).toFixed(1),
  +(OY + (x + y) * IY - z).toFixed(1),
]

const pts = list => list.map(([x, y]) => `${x},${y}`).join(' ')

const quad = (p1, p2, p3, p4) => pts([iso(...p1), iso(...p2), iso(...p3), iso(...p4)])

// Reusable 3D isometric prism (top, front-right +x, front-left +y)
function IsoBox({
  x0,
  x1,
  y0,
  y1,
  z0,
  z1,
  top,
  right,
  left,
  stroke = 'none',
  strokeWidth = 1,
  opacity = 1,
}) {
  return (
    <g opacity={opacity} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} fill={top} />
      <polygon points={quad([x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0])} fill={right} />
      <polygon points={quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0])} fill={left} />
    </g>
  )
}

const STYLE = `
.isohero { shape-rendering: geometricPrecision; }

/* --- Server LEDs --- */
.isohero .ih-led { fill: #22D3EE; animation: ih-pulse 3.6s ease-in-out infinite; }
@keyframes ih-pulse { 0%, 100% { opacity: .28; } 50% { opacity: .95; } }

/* --- Calm status indicator --- */
.isohero .ih-blink { animation: ih-blink 3.2s ease-in-out infinite; }
@keyframes ih-blink { 0%, 100% { opacity: .95; } 50% { opacity: .25; } }

/* --- Slow dashed guide rails --- */
.isohero .ih-flow { animation: ih-dash 3.2s linear infinite; }
@keyframes ih-dash { to { stroke-dashoffset: -24; } }

/* --- Slow glowing data packets --- */
.isohero .ih-packet {
  transform-box: fill-box;
  transform-origin: center;
  offset-rotate: 0deg;
  animation-name: ih-packet;
  animation-timing-function: cubic-bezier(.45, .05, .55, .95);
  animation-iteration-count: infinite;
}
@keyframes ih-packet {
  0%   { offset-distance: 0%;   opacity: 0; transform: scale(.55); }
  12%  {                        opacity: 1; transform: scale(1); }
  84%  {                        opacity: 1; transform: scale(1); }
  100% { offset-distance: 100%; opacity: 0; transform: scale(.55); }
}

/* --- Drifting sky clouds --- */
.isohero .ih-cloud-a { animation: ih-drift 42s ease-in-out infinite alternate; }
.isohero .ih-cloud-b { animation: ih-drift 54s ease-in-out infinite alternate-reverse; }
@keyframes ih-drift { from { transform: translateX(-8px); } to { transform: translateX(10px); } }

/* --- Target cloud gentle bob --- */
.isohero .ih-target-cloud {
  transform-box: fill-box;
  transform-origin: center;
  animation: ih-bob 7s ease-in-out infinite;
}
@keyframes ih-bob { 0%, 100% { transform: translateY(-2.5px); } 50% { transform: translateY(2.5px); } }

/* --- Soft cloud signal ring --- */
.isohero .ih-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: ih-ring 4.8s ease-out infinite;
}
@keyframes ih-ring {
  0%   { transform: scale(.82); opacity: .55; }
  100% { transform: scale(1.42); opacity: 0; }
}

/* --- Coffee vapor --- */
.isohero .ih-wisp {
  transform-box: fill-box;
  transform-origin: center bottom;
  animation: ih-wisp 5.2s ease-in-out infinite;
}
@keyframes ih-wisp {
  0%   { opacity: 0;   transform: translateY(5px); }
  30%  { opacity: .55; }
  75%  { opacity: .3; }
  100% { opacity: 0;   transform: translateY(-14px); }
}

/* --- Subtle evening glow breathe --- */
.isohero .ih-beam { animation: ih-beam 8s ease-in-out infinite; }
@keyframes ih-beam { 0%, 100% { opacity: .09; } 50% { opacity: .16; } }

/* --- Robot eyes: glance left, blink, glance right --- */
.isohero .ih-robot-eyes {
  transform-box: fill-box;
  transform-origin: center;
  animation: ih-eyes 8s ease-in-out infinite;
}
@keyframes ih-eyes {
  0%, 34%, 52%, 100% { transform: translateX(0) scaleY(1); opacity: 1; }
  38%, 44%           { transform: translateX(-1.2px) scaleY(1); }
  48%                { transform: translateX(0) scaleY(.12); opacity: .65; }
  50%                { transform: translateX(0) scaleY(1); opacity: 1; }
  72%, 80%           { transform: translateX(1.2px) scaleY(1); }
}

/* --- Respect reduced motion --- */
@media (prefers-reduced-motion: reduce) {
  .isohero *, .isohero *::before, .isohero *::after {
    animation: none !important;
    transition: none !important;
  }
}
`

export default function HeroScene() {
  const canOffsetPath =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('offset-path: path("M 0 0 L 1 1")')

  // Desk surface height
  const DESK_Z = 72

  // Normalized 2D -> 3D helpers for flat planes
  const winPt = (u, v) => iso(-194.5, 18 - u * 146, 184 - v * 118)
  const monLPt = (u, v) => iso(-48 + u * 78, -129.5, DESK_Z + 74 - v * 54)
  const monRPt = (u, v) => iso(56 + u * 88, -129.5, DESK_Z + 80 - v * 60)
  const srvPt = (u, v) => iso(-119.5, 114 - u * 54, 148 - v * 143)
  // Robot pushed further back on the desk (y = -98..-74)
  const botPt = (u, v) => iso(-74 + u * 28, -73.6, DESK_Z + 25 - v * 22)

  // Dynamic endpoints for the two calm microservices data streams
  const pMon = monLPt(0.0, 0.5)
  const pSrvIn = srvPt(0.5, 0.38)
  const pSrvTop = iso(-146, 87, 149)
  const cloudCx = 432
  const cloudCy = 130

  const flows = [
    {
      id: 'monitor-to-server',
      // Gentle squiggle routing above/behind the robot and desk into the server rack
      d: `M ${pMon[0]} ${pMon[1]} C 618 150 582 162 544 184 C 508 205 478 192 444 214 C 420 229 402 238 ${pSrvIn[0]} ${pSrvIn[1]}`,
      delay: '0s',
      dur: '6.8s',
    },
    {
      id: 'server-to-cloud',
      d: `M ${pSrvTop[0]} ${pSrvTop[1]} C 350 132 386 112 ${cloudCx - 2} ${cloudCy - 1}`,
      delay: '2.6s',
      dur: '6.2s',
    },
  ]

  // Left monitor topology nodes
  const topoNodes = [
    { u: 0.19, v: 0.44, r: 3.1, c: '#38BDF8' },
    { u: 0.42, v: 0.28, r: 3.1, c: '#34D399' },
    { u: 0.44, v: 0.68, r: 3.1, c: '#FBBF24' },
    { u: 0.67, v: 0.48, r: 3.4, c: '#22D3EE' },
    { u: 0.23, v: 0.78, r: 2.6, c: '#5EEAD4' },
  ]
  const topoEdges = [
    [0, 1],
    [0, 2],
    [0, 4],
    [1, 3],
    [2, 3],
  ]

  // Right monitor line chart points
  const chartLine = [
    [0.24, 0.66],
    [0.36, 0.5],
    [0.48, 0.56],
    [0.6, 0.36],
    [0.72, 0.44],
    [0.83, 0.28],
    [0.93, 0.34],
  ]

  const barData = [
    { h: 0.14, c: '#34D399' },
    { h: 0.21, c: '#38BDF8' },
    { h: 0.11, c: '#FBBF24' },
    { h: 0.18, c: '#5EEAD4' },
    { h: 0.13, c: '#38BDF8' },
  ]

  // Coffee mug on the right side of the desk
  const mugBase = iso(158, -78, DESK_Z)
  const mugTop = iso(158, -78, DESK_Z + 16)
  const wisps = [
    {
      d: `M ${mugTop[0] - 3} ${mugTop[1] - 4} C ${mugTop[0] - 8} ${mugTop[1] - 15} ${mugTop[0] + 2} ${mugTop[1] - 22} ${mugTop[0] - 3} ${mugTop[1] - 34}`,
      delay: '0s',
    },
    {
      d: `M ${mugTop[0] + 4} ${mugTop[1] - 2} C ${mugTop[0] - 1} ${mugTop[1] - 13} ${mugTop[0] + 9} ${mugTop[1] - 21} ${mugTop[0] + 4} ${mugTop[1] - 33}`,
      delay: '2.4s',
    },
  ]

  // 5-star chair base geometry centered under the chair at (54, -6)
  const chairCenter = [54, -6]
  const chairLegs = [0, 72, 144, 216, 288].map(deg => {
    const rad = (deg * Math.PI) / 180
    return [chairCenter[0] + Math.cos(rad) * 23, chairCenter[1] + Math.sin(rad) * 23]
  })

  return (
    <svg
      className="isohero"
      viewBox="0 0 1150 500"
      role="img"
      aria-label="Soft isometric 3D workspace: a raised wooden desk with side-by-side dual monitors, a tiny robot companion on the desk, and an ergonomic office chair; calm glowing data streams flow to a sleek miniature server rack on the left and up to a floating cloud outside a recessed evening window"
      preserveAspectRatio="xMidYMid meet"
    >
      <style>{STYLE}</style>

      <defs>
        <linearGradient id="ih-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF5E4" />
          <stop offset=".55" stopColor="#FDE7CC" />
          <stop offset="1" stopColor="#E4F4FD" />
        </linearGradient>

        <linearGradient id="ih-wall-l" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF7EB" />
          <stop offset="1" stopColor="#F5DEC2" />
        </linearGradient>
        <linearGradient id="ih-wall-r" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBEBD6" />
          <stop offset="1" stopColor="#EED1B1" />
        </linearGradient>
        <linearGradient id="ih-floor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FCE9D2" />
          <stop offset="1" stopColor="#EBCAA5" />
        </linearGradient>

        {/* Evening / twilight sky gradient for strong contrast with cyan stream */}
        <linearGradient id="ih-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B254B" />
          <stop offset=".38" stopColor="#3B356B" />
          <stop offset=".68" stopColor="#A6586C" />
          <stop offset=".88" stopColor="#EB966B" />
          <stop offset="1" stopColor="#F7C27D" />
        </linearGradient>
        <radialGradient id="ih-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF5D6" />
          <stop offset=".45" stopColor="#FBBF77" stopOpacity=".8" />
          <stop offset="1" stopColor="#EA8568" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="ih-desk-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4C089" />
          <stop offset="1" stopColor="#D99457" />
        </linearGradient>
        <linearGradient id="ih-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A3A4A" />
          <stop offset="1" stopColor="#071726" />
        </linearGradient>
        <linearGradient id="ih-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDBA74" stopOpacity=".42" />
          <stop offset="1" stopColor="#FDBA74" stopOpacity="0" />
        </linearGradient>

        <filter id="ih-blur-lg" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="ih-blur-sm" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id="ih-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <clipPath id="ih-win-clip">
          <polygon points={pts([winPt(0, 0), winPt(1, 0), winPt(1, 1), winPt(0, 1)])} />
        </clipPath>
      </defs>

      {/* ===== Clean warm hero backdrop with generous negative space ===== */}
      <rect width="1150" height="500" fill="url(#ih-bg)" />
      <circle cx="575" cy="210" r="290" fill="#FFFDF8" opacity=".48" filter="url(#ih-blur-lg)" />
      <circle cx="835" cy="180" r="170" fill="#BAE6FD" opacity=".28" filter="url(#ih-blur-lg)" />

      {/* ===== Soft diorama floating shadow ===== */}
      <polygon
        points={quad([-185, -165, -24], [195, -165, -24], [195, 155, -24], [-185, 155, -24])}
        fill="#A4724B"
        opacity=".22"
        filter="url(#ih-blur-lg)"
      />

      {/* ===== Isometric Stage Floor Slab ===== */}
      <IsoBox
        x0={-185}
        x1={195}
        y0={-165}
        y1={155}
        z0={-18}
        z1={0}
        top="url(#ih-floor)"
        right="#D2A980"
        left="#DFBA93"
      />

      {/* ===== Back Cutaway Walls (soft architectural shell) ===== */}
      <IsoBox
        x0={-197}
        x1={-185}
        y0={-177}
        y1={155}
        z0={-18}
        z1={204}
        top="#FFF9F0"
        right="url(#ih-wall-l)"
        left="#E6C8A8"
      />
      <IsoBox
        x0={-185}
        x1={195}
        y0={-177}
        y1={-165}
        z0={-18}
        z1={204}
        top="#F7E5CE"
        right="#DEC0A0"
        left="url(#ih-wall-r)"
      />

      {/* Minimal baseboard trim */}
      <polygon
        points={quad([-184.8, -165, 8], [-184.8, 155, 8], [-184.8, 155, 0], [-184.8, -165, 0])}
        fill="#E4C29E"
        opacity=".6"
      />
      <polygon
        points={quad([-185, -164.8, 8], [195, -164.8, 8], [195, -164.8, 0], [-185, -164.8, 0])}
        fill="#D8B38E"
        opacity=".6"
      />

      {/* ===== Recessed Evening Vista Window on Back-Left Wall (No Bars) ===== */}
      <g>
        {/* Crisp outer wall trim around opening */}
        <polygon
          points={quad([-184.8, 22, 189], [-184.8, -132, 189], [-184.8, -132, 62], [-184.8, 22, 62])}
          fill="#FFFDF9"
          opacity=".95"
        />

        {/* Window evening sky + level horizon scenery inside recessed glass */}
        <g clipPath="url(#ih-win-clip)">
          <rect x="370" y="45" width="150" height="180" fill="url(#ih-sky)" />

          {/* Faint twilight stars in upper sky */}
          {[
            [402, 92, 1.1, 0.75],
            [438, 76, 1.0, 0.65],
            [474, 70, 1.2, 0.8],
            [498, 84, 0.9, 0.6],
            [456, 94, 0.85, 0.5],
          ].map(([sx, sy, sr, op], i) => (
            <circle key={i} cx={sx} cy={sy} r={sr} fill="#FFFDF5" opacity={op} />
          ))}

          {/* Low setting sun near the horizon */}
          <circle cx="484" cy="148" r="32" fill="url(#ih-sun)" />
          <circle cx="484" cy="148" r="8.5" fill="#FFF3C4" />

          {/* Soft dusk drifting clouds */}
          <g className="ih-cloud-a" opacity=".32">
            <ellipse cx="406" cy="112" rx="17" ry="6" fill="#FDE2C4" />
            <ellipse cx="418" cy="108" rx="12" ry="6.5" fill="#FDE2C4" />
          </g>
          <g className="ih-cloud-b" opacity=".28">
            <ellipse cx="482" cy="110" rx="16" ry="5" fill="#FBC8A5" />
            <ellipse cx="493" cy="107" rx="11" ry="5.5" fill="#FBC8A5" />
          </g>

          {/* Level distant dusk mountain ranges */}
          <path
            d="M 370 166 L 392 152 L 414 160 L 438 144 L 464 156 L 488 142 L 520 156 L 520 225 L 370 225 Z"
            fill="#433A63"
            opacity=".72"
          />
          <path
            d="M 370 174 L 402 162 L 432 170 L 462 158 L 494 167 L 520 162 L 520 225 L 370 225 Z"
            fill="#2B284B"
            opacity=".85"
          />

          {/* Level twilight lake with warm sunset shimmer */}
          <rect x="370" y="172" width="150" height="55" fill="#293556" opacity=".92" />
          <line x1="468" y1="178" x2="500" y2="178" stroke="#FBBF77" strokeWidth="1.6" strokeLinecap="round" opacity=".75" />
          <line x1="474" y1="184" x2="494" y2="184" stroke="#FDE68A" strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
          <line x1="398" y1="188" x2="424" y2="188" stroke="#93C5FD" strokeWidth="1.1" strokeLinecap="round" opacity=".35" />

          {/* Subtle diagonal glass sheen */}
          <polygon points="390,45 416,45 370,146 370,114" fill="#FFFFFF" opacity=".08" />

          {/* Target cloud (clean white, no blue underline) */}
          <g className="ih-target-cloud">
            <circle cx={cloudCx} cy={cloudCy} r="23" fill="#38BDF8" opacity=".24" filter="url(#ih-blur-sm)" />
            <circle className="ih-ring" cx={cloudCx} cy={cloudCy} r="20" fill="none" stroke="#67E8F9" strokeWidth="1.4" />
            <path
              d={`M ${cloudCx - 21} ${cloudCy + 3} a 10 10 0 0 1 10 -10 a 13 13 0 0 1 24 -2 a 11 11 0 0 1 11 13 a 9 9 0 0 1 -3 17 h -32 a 10 10 0 0 1 -10 -18 z`}
              fill="#FFFFFF"
            />
          </g>
        </g>

        {/* 3D recessed window reveals (shows actual wall thickness) */}
        <polygon
          points={quad([-195, 18, 184], [-185, 18, 184], [-185, -128, 184], [-195, -128, 184])}
          fill="#E5CBB0"
        />
        <polygon
          points={quad([-195, -128, 184], [-185, -128, 184], [-185, -128, 66], [-195, -128, 66])}
          fill="#F2E1CE"
        />

        {/* Deep 3D window sill */}
        <IsoBox
          x0={-195}
          x1={-178}
          y0={-133}
          y1={23}
          z0={60}
          z1={66}
          top="#FFFDF9"
          right="#E6D9CB"
          left="#F3EAE0"
        />
      </g>

      {/* Subtle warm sunset beam onto floor */}
      <polygon
        className="ih-beam"
        points={pts([iso(-185, 18, 66), iso(-185, -128, 66), iso(-24, -22, 0), iso(-74, 96, 0)])}
        fill="url(#ih-beam)"
      />

      {/* Minimal accent shelf on Back-Right Wall */}
      <g>
        <IsoBox
          x0={-22}
          x1={76}
          y0={-165}
          y1={-144}
          z0={170}
          z1={176}
          top="#DFB287"
          right="#B78459"
          left="#C89669"
        />
        <IsoBox x0={-8} x1={6} y0={-160} y1={-148} z0={176} z1={188} top="#C96F4B" right="#9C4D30" left="#B35D3C" />
        <circle cx={iso(-1, -154, 193)[0]} cy={iso(-1, -154, 193)[1]} r="6.5" fill="#4ADE80" />
        <circle cx={iso(4, -154, 192)[0]} cy={iso(4, -154, 192)[1]} r="5" fill="#22C55E" />
        <IsoBox x0={32} x1={40} y0={-160} y1={-148} z0={176} z1={196} top="#60A5FA" right="#2563EB" left="#3B82F6" />
        <IsoBox x0={42} x1={50} y0={-160} y1={-148} z0={176} z1={192} top="#FBBF24" right="#D97706" left="#F59E0B" />
      </g>

      {/* ===== Sleek Miniature Server Rack on the Left ===== */}
      <g>
        <polygon
          points={quad([-178, 54, 0.5], [-112, 54, 0.5], [-112, 120, 0.5], [-178, 120, 0.5])}
          fill="#22D3EE"
          opacity=".14"
          filter="url(#ih-blur-sm)"
        />
        <polygon
          points={quad([-174, 58, 0.5], [-116, 58, 0.5], [-116, 118, 0.5], [-174, 118, 0.5])}
          fill="#0F172A"
          opacity=".22"
          filter="url(#ih-blur-sm)"
        />

        {/* 4 small cabinet leveling feet */}
        <IsoBox x0={-169} x1={-163} y0={63} y1={69} z0={0} z1={5} top="#1E293B" right="#0F172A" left="#1E293B" />
        <IsoBox x0={-129} x1={-123} y0={63} y1={69} z0={0} z1={5} top="#1E293B" right="#0F172A" left="#1E293B" />
        <IsoBox x0={-169} x1={-163} y0={105} y1={111} z0={0} z1={5} top="#1E293B" right="#0F172A" left="#1E293B" />
        <IsoBox x0={-129} x1={-123} y0={105} y1={111} z0={0} z1={5} top="#1E293B" right="#0F172A" left="#1E293B" />

        {/* Sleek server cabinet chassis */}
        <IsoBox
          x0={-172}
          x1={-120}
          y0={60}
          y1={114}
          z0={5}
          z1={148}
          top="#475E75"
          right="#1A283D"
          left="#263850"
        />

        {/* Top recessed cooling exhaust grille + telemetry emitter pad */}
        <polygon
          points={quad([-164, 68, 148.3], [-128, 68, 148.3], [-128, 106, 148.3], [-164, 106, 148.3])}
          fill="#1E2E42"
        />
        {[0, 1, 2, 3, 4].map(i => {
          const x = -160 + i * 7
          const p1 = iso(x, 72, 148.5)
          const p2 = iso(x, 102, 148.5)
          return <line key={i} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke="#0F172A" strokeWidth="1.8" opacity=".6" />
        })}
        <ellipse cx={pSrvTop[0]} cy={pSrvTop[1]} rx="7" ry="3.2" fill="#22D3EE" opacity=".28" />
        <ellipse className="ih-blink" cx={pSrvTop[0]} cy={pSrvTop[1]} rx="3.2" ry="1.5" fill="#67E8F9" />

        {/* Front bezel frame & deep recessed rack bay */}
        <polygon
          points={pts([srvPt(0.06, 0.04), srvPt(0.94, 0.04), srvPt(0.94, 0.96), srvPt(0.06, 0.96)])}
          fill="#0B1322"
          stroke="#334155"
          strokeWidth="1.2"
        />

        {/* Top 1U Network Switch */}
        <polygon
          points={pts([srvPt(0.11, 0.08), srvPt(0.89, 0.08), srvPt(0.89, 0.16), srvPt(0.11, 0.16)])}
          fill="#162438"
        />
        <circle className="ih-blink" cx={srvPt(0.18, 0.12)[0]} cy={srvPt(0.18, 0.12)[1]} r="1.9" fill="#34D399" />
        {[0, 1, 2, 3, 4, 5].map(p => {
          const pt = srvPt(0.32 + p * 0.09, 0.12)
          return (
            <circle
              key={p}
              cx={pt[0]}
              cy={pt[1]}
              r="1.3"
              fill={p % 3 === 0 ? '#38BDF8' : p % 2 === 0 ? '#34D399' : '#FBBF24'}
              opacity=".85"
            />
          )
        })}

        {/* 5 Crisp 2U Compute Blades */}
        {[0, 1, 2, 3, 4].map(i => {
          const vTop = 0.195 + i * 0.122
          const vMid = vTop + 0.048
          const led = srvPt(0.19, vMid)
          const b1 = srvPt(0.32, vMid - 0.012)
          const b2 = srvPt(0.66, vMid - 0.012)
          const c1 = srvPt(0.32, vMid + 0.018)
          const c2 = srvPt(0.54, vMid + 0.018)
          const bay1 = srvPt(0.75, vTop + 0.018)
          const bay2 = srvPt(0.75, vTop + 0.078)
          const bay3 = srvPt(0.83, vTop + 0.018)
          const bay4 = srvPt(0.83, vTop + 0.078)
          return (
            <g key={i}>
              <polygon
                points={pts([
                  srvPt(0.11, vTop),
                  srvPt(0.89, vTop),
                  srvPt(0.89, vTop + 0.096),
                  srvPt(0.11, vTop + 0.096),
                ])}
                fill="#142236"
                stroke="#22344D"
                strokeWidth="0.7"
              />
              <circle cx={led[0]} cy={led[1]} r="4.2" fill="#22D3EE" opacity=".16" />
              <circle className="ih-led" cx={led[0]} cy={led[1]} r="2" style={{ animationDelay: `${i * 0.45}s` }} />
              <line x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" opacity=".55" />
              <line x1={c1[0]} y1={c1[1]} x2={c2[0]} y2={c2[1]} stroke="#5EEAD4" strokeWidth="1.2" strokeLinecap="round" opacity=".35" />
              <line x1={bay1[0]} y1={bay1[1]} x2={bay2[0]} y2={bay2[1]} stroke="#0B1322" strokeWidth="1.4" />
              <line x1={bay3[0]} y1={bay3[1]} x2={bay4[0]} y2={bay4[1]} stroke="#0B1322" strokeWidth="1.4" />
            </g>
          )
        })}

        {/* Bottom 2U UPS / Power Module */}
        <polygon
          points={pts([srvPt(0.11, 0.82), srvPt(0.89, 0.82), srvPt(0.89, 0.93), srvPt(0.11, 0.93)])}
          fill="#101B2B"
          stroke="#22344D"
          strokeWidth="0.7"
        />
        <circle cx={srvPt(0.19, 0.875)[0]} cy={srvPt(0.19, 0.875)[1]} r="1.8" fill="#FBBF24" opacity=".85" />
        <line
          x1={srvPt(0.32, 0.875)[0]}
          y1={srvPt(0.32, 0.875)[1]}
          x2={srvPt(0.82, 0.875)[0]}
          y2={srvPt(0.82, 0.875)[1]}
          stroke="#334155"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Side panel recessed intake louvers */}
        <polygon
          points={quad([-166, 114.3, 134], [-126, 114.3, 134], [-126, 114.3, 20], [-166, 114.3, 20])}
          fill="#1E2E43"
          opacity=".6"
        />
        {[0, 1, 2, 3, 4].map(i => {
          const zTop = 122 - i * 8
          const zBot = 52 - i * 7
          const t1 = iso(-161, 114.5, zTop)
          const t2 = iso(-131, 114.5, zTop)
          const b1 = iso(-161, 114.5, zBot)
          const b2 = iso(-131, 114.5, zBot)
          return (
            <g key={i} stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" opacity=".55">
              <line x1={t1[0]} y1={t1[1]} x2={t2[0]} y2={t2[1]} />
              <line x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} />
            </g>
          )
        })}
      </g>

      {/* ===== Raised Warm Isometric Wooden Desk (z = 64..72) ===== */}
      <g>
        <polygon
          points={quad([-82, -154, 0.5], [176, -154, 0.5], [176, -44, 0.5], [-82, -44, 0.5])}
          fill="#9E6E46"
          opacity=".18"
          filter="url(#ih-blur-sm)"
        />

        <IsoBox x0={-78} x1={-68} y0={-152} y1={-142} z0={0} z1={DESK_Z - 8} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={-78} x1={-68} y0={-54} y1={-44} z0={0} z1={DESK_Z - 8} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={164} x1={174} y0={-152} y1={-142} z0={0} z1={DESK_Z - 8} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={164} x1={174} y0={-54} y1={-44} z0={0} z1={DESK_Z - 8} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={-68} x1={164} y0={-150} y1={-144} z0={18} z1={23} top="#334155" right="#0F172A" left="#1E293B" />

        <IsoBox
          x0={-85}
          x1={180}
          y0={-158}
          y1={-40}
          z0={DESK_Z - 8}
          z1={DESK_Z}
          top="url(#ih-desk-top)"
          right="#AE6736"
          left="#C57D48"
        />

        <polygon
          points={quad([-48, -124, DESK_Z + 0.2], [148, -124, DESK_Z + 0.2], [140, -90, DESK_Z + 0.2], [-44, -90, DESK_Z + 0.2])}
          fill="#38BDF8"
          opacity=".12"
          filter="url(#ih-blur-sm)"
        />
      </g>

      {/* ===== Dual Monitors (Side-by-Side, Isometric) ===== */}
      <g>
        {/* --- Monitor 1: Left / Window-side (Topology Graph) --- */}
        <IsoBox x0={-22} x1={4} y0={-136} y1={-118} z0={DESK_Z} z1={DESK_Z + 3} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={-13} x1={-5} y0={-135} y1={-129} z0={DESK_Z + 3} z1={DESK_Z + 16} top="#475569" right="#0F172A" left="#1E293B" />
        <IsoBox
          x0={-52}
          x1={34}
          y0={-138}
          y1={-130}
          z0={DESK_Z + 16}
          z1={DESK_Z + 78}
          top="#334155"
          right="#0F172A"
          left="#1E293B"
        />
        <polygon
          points={pts([monLPt(0, 0), monLPt(1, 0), monLPt(1, 1), monLPt(0, 1)])}
          fill="url(#ih-screen)"
          stroke="#22D3EE"
          strokeWidth="1.2"
        />
        {[
          { u: 0.08, c: '#F472B6' },
          { u: 0.14, c: '#FBBF24' },
          { u: 0.2, c: '#34D399' },
        ].map((d, i) => {
          const [cx, cy] = monLPt(d.u, 0.1)
          return <circle key={i} cx={cx} cy={cy} r="1.5" fill={d.c} />
        })}
        <line
          x1={monLPt(0.05, 0.17)[0]}
          y1={monLPt(0.05, 0.17)[1]}
          x2={monLPt(0.95, 0.17)[0]}
          y2={monLPt(0.95, 0.17)[1]}
          stroke="#155E75"
          strokeWidth="0.9"
        />
        {topoEdges.map(([a, b], i) => {
          const p1 = monLPt(topoNodes[a].u, topoNodes[a].v)
          const p2 = monLPt(topoNodes[b].u, topoNodes[b].v)
          return (
            <line
              key={i}
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke="#38BDF8"
              strokeWidth="1.1"
              opacity=".65"
            />
          )
        })}
        {topoNodes.map((n, i) => {
          const [cx, cy] = monLPt(n.u, n.v)
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={n.r * 1.9} fill={n.c} opacity=".2" />
              <circle cx={cx} cy={cy} r={n.r} fill={n.c} />
            </g>
          )
        })}
        {[0.32, 0.48, 0.64].map((v, i) => {
          const p1 = monLPt(0.77, v)
          const p2 = monLPt(0.93, v)
          return (
            <line
              key={i}
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke={i === 0 ? '#5EEAD4' : i === 1 ? '#38BDF8' : '#FBBF24'}
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity=".75"
            />
          )
        })}

        {/* --- Monitor 2: Right / Primary (Metrics & Charts) --- */}
        <IsoBox x0={86} x1={114} y0={-136} y1={-118} z0={DESK_Z} z1={DESK_Z + 3} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={96} x1={104} y0={-135} y1={-129} z0={DESK_Z + 3} z1={DESK_Z + 16} top="#475569" right="#0F172A" left="#1E293B" />
        <IsoBox
          x0={52}
          x1={148}
          y0={-138}
          y1={-130}
          z0={DESK_Z + 16}
          z1={DESK_Z + 84}
          top="#334155"
          right="#0F172A"
          left="#1E293B"
        />
        <polygon
          points={pts([monRPt(0, 0), monRPt(1, 0), monRPt(1, 1), monRPt(0, 1)])}
          fill="url(#ih-screen)"
          stroke="#34D399"
          strokeWidth="1.2"
        />
        {[
          { u: 0.08, c: '#FBBF24' },
          { u: 0.14, c: '#38BDF8' },
          { u: 0.2, c: '#34D399' },
        ].map((d, i) => {
          const [cx, cy] = monRPt(d.u, 0.09)
          return <circle key={i} cx={cx} cy={cy} r="1.6" fill={d.c} />
        })}
        <circle
          className="ih-blink"
          cx={monRPt(0.92, 0.09)[0]}
          cy={monRPt(0.92, 0.09)[1]}
          r="2"
          fill="#34D399"
        />
        <line
          x1={monRPt(0.05, 0.16)[0]}
          y1={monRPt(0.05, 0.16)[1]}
          x2={monRPt(0.95, 0.16)[0]}
          y2={monRPt(0.95, 0.16)[1]}
          stroke="#155E75"
          strokeWidth="0.9"
        />
        {[0.28, 0.42, 0.56, 0.7, 0.84].map((v, i) => {
          const p1 = monRPt(0.08, v)
          const p2 = monRPt(0.17, v)
          return (
            <line
              key={i}
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke="#5EEAD4"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={0.4 + i * 0.08}
            />
          )
        })}
        <polygon
          points={pts([
            ...chartLine.map(([u, v]) => monRPt(u, v)),
            monRPt(0.93, 0.68),
            monRPt(0.24, 0.68),
          ])}
          fill="#34D399"
          opacity=".2"
        />
        <polyline
          points={pts(chartLine.map(([u, v]) => monRPt(u, v)))}
          fill="none"
          stroke="#5EEAD4"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={monRPt(0.83, 0.28)[0]} cy={monRPt(0.83, 0.28)[1]} r="2.2" fill="#FBBF24" />
        {barData.map((b, i) => {
          const u0 = 0.25 + i * 0.09
          const u1 = u0 + 0.055
          return (
            <polygon
              key={i}
              points={pts([
                monRPt(u0, 0.92 - b.h),
                monRPt(u1, 0.92 - b.h),
                monRPt(u1, 0.92),
                monRPt(u0, 0.92),
              ])}
              fill={b.c}
              opacity=".85"
            />
          )
        })}
        <circle
          cx={monRPt(0.84, 0.82)[0]}
          cy={monRPt(0.84, 0.82)[1]}
          r="6.2"
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.6"
        />
        <circle
          cx={monRPt(0.84, 0.82)[0]}
          cy={monRPt(0.84, 0.82)[1]}
          r="6.2"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2.6"
          strokeDasharray="19 22"
          strokeLinecap="round"
        />
      </g>

      {/* ===== Keyboard, Mouse & Coffee Mug (on Desk) ===== */}
      <g>
        <IsoBox x0={6} x1={100} y0={-92} y1={-60} z0={DESK_Z} z1={DESK_Z + 4} top="#334155" right="#0F172A" left="#1E293B" />
        {[0, 1, 2].map(row => (
          <g key={row}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map(col => (
              <polygon
                key={col}
                points={quad(
                  [11 + col * 10.6, -88 + row * 9, DESK_Z + 4.4],
                  [19.5 + col * 10.6, -88 + row * 9, DESK_Z + 4.4],
                  [19.5 + col * 10.6, -81.5 + row * 9, DESK_Z + 4.4],
                  [11 + col * 10.6, -81.5 + row * 9, DESK_Z + 4.4]
                )}
                fill="#CBD5E1"
                opacity=".9"
              />
            ))}
          </g>
        ))}

        <IsoBox x0={118} x1={134} y0={-84} y1={-64} z0={DESK_Z} z1={DESK_Z + 5} top="#38BDF8" right="#0369A1" left="#0EA5E9" />

        <ellipse cx={mugBase[0]} cy={mugBase[1] + 2} rx="11" ry="5" fill="#9A5B32" opacity=".25" />
        <path
          d={`M ${mugTop[0] + 8} ${mugTop[1] + 4} c 6 0 6 10 0 10`}
          fill="none"
          stroke="#F8FAFC"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d={`M ${mugTop[0] - 8.5} ${mugTop[1]} L ${mugBase[0] - 7.5} ${mugBase[1]} A 7.5 3.8 0 0 0 ${mugBase[0] + 7.5} ${mugBase[1]} L ${mugTop[0] + 8.5} ${mugTop[1]} Z`}
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.1"
        />
        <ellipse cx={mugTop[0]} cy={mugTop[1]} rx="8.5" ry="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.1" />
        <ellipse cx={mugTop[0]} cy={mugTop[1] + 0.5} rx="6" ry="2.4" fill="#7C4A2D" />
        {wisps.map((w, i) => (
          <path
            key={i}
            className="ih-wisp"
            d={w.d}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            style={{ animationDelay: w.delay }}
          />
        ))}
      </g>

      {/* ===== Tiny Robot Companion (Pushed Back on Left Side of Desk) ===== */}
      <g>
        <ellipse cx={iso(-60, -86, DESK_Z)[0]} cy={iso(-60, -86, DESK_Z)[1] + 2} rx="18" ry="7" fill="#22D3EE" opacity=".18" filter="url(#ih-blur-sm)" />
        <ellipse cx={iso(-60, -86, DESK_Z)[0]} cy={iso(-60, -86, DESK_Z)[1] + 1} rx="14" ry="5" fill="#7C4A2D" opacity=".24" />

        {/* Little feet */}
        <IsoBox x0={-71} x1={-64} y0={-92} y1={-80} z0={DESK_Z} z1={DESK_Z + 3} top="#1E293B" right="#0F172A" left="#0F172A" />
        <IsoBox x0={-56} x1={-49} y0={-92} y1={-80} z0={DESK_Z} z1={DESK_Z + 3} top="#1E293B" right="#0F172A" left="#0F172A" />

        {/* Compact isometric robot body */}
        <IsoBox
          x0={-74}
          x1={-46}
          y0={-98}
          y1={-74}
          z0={DESK_Z + 3}
          z1={DESK_Z + 25}
          top="#475569"
          right="#1E293B"
          left="#28364A"
          stroke="#0F172A"
          strokeWidth="1"
        />

        {/* Antenna */}
        <line
          x1={iso(-60, -86, DESK_Z + 25)[0]}
          y1={iso(-60, -86, DESK_Z + 25)[1]}
          x2={iso(-60, -86, DESK_Z + 33)[0]}
          y2={iso(-60, -86, DESK_Z + 33)[1]}
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle className="ih-blink" cx={iso(-60, -86, DESK_Z + 35)[0]} cy={iso(-60, -86, DESK_Z + 35)[1]} r="2.3" fill="#FBBF24" />

        {/* Glowing visor on front-left face */}
        <polygon
          points={pts([botPt(0.12, 0.22), botPt(0.88, 0.22), botPt(0.88, 0.74), botPt(0.12, 0.74)])}
          fill="#061420"
          stroke="#22D3EE"
          strokeWidth="1"
        />
        <g className="ih-robot-eyes">
          <polygon
            points={pts([botPt(0.28, 0.34), botPt(0.39, 0.34), botPt(0.39, 0.6), botPt(0.28, 0.6)])}
            fill="#5EEAD4"
          />
          <polygon
            points={pts([botPt(0.61, 0.34), botPt(0.72, 0.34), botPt(0.72, 0.6), botPt(0.61, 0.6)])}
            fill="#5EEAD4"
          />
        </g>
        <line
          x1={botPt(0.38, 0.67)[0]}
          y1={botPt(0.38, 0.67)[1]}
          x2={botPt(0.62, 0.67)[0]}
          y2={botPt(0.62, 0.67)[1]}
          stroke="#22D3EE"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity=".65"
        />
      </g>

      {/* ===== Ergonomic Isometric Desk Chair ===== */}
      <g>
        <ellipse
          cx={iso(54, -6, 0.5)[0]}
          cy={iso(54, -6, 0.5)[1] + 2}
          rx="32"
          ry="13"
          fill="#9E6E46"
          opacity=".24"
          filter="url(#ih-blur-sm)"
        />

        {chairLegs.map(([lx, ly], i) => {
          const hub = iso(chairCenter[0], chairCenter[1], 7)
          const tip = iso(lx, ly, 4)
          const wheel = iso(lx, ly, 2)
          return (
            <g key={i}>
              <circle cx={wheel[0]} cy={wheel[1]} r="2.8" fill="#0F172A" />
              <line x1={hub[0]} y1={hub[1]} x2={tip[0]} y2={tip[1]} stroke="#334155" strokeWidth="3.6" strokeLinecap="round" />
            </g>
          )
        })}

        <IsoBox x0={50} x1={58} y0={-10} y1={-2} z0={7} z1={38} top="#475569" right="#0F172A" left="#1E293B" />

        <IsoBox
          x0={28}
          x1={80}
          y0={-30}
          y1={16}
          z0={38}
          z1={46}
          top="#47687D"
          right="#243B4B"
          left="#334E61"
        />
        <polygon
          points={quad([32, -26, 46.3], [76, -26, 46.3], [76, 12, 46.3], [32, 12, 46.3])}
          fill="#567B91"
          opacity=".55"
        />

        <IsoBox x0={24} x1={29} y0={-10} y1={-4} z0={43} z1={59} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={23} x1={30} y0={-22} y1={10} z0={59} z1={63} top="#475569" right="#0F172A" left="#1E293B" />

        <IsoBox x0={79} x1={84} y0={-10} y1={-4} z0={43} z1={59} top="#334155" right="#0F172A" left="#1E293B" />
        <IsoBox x0={78} x1={85} y0={-22} y1={10} z0={59} z1={63} top="#475569" right="#0F172A" left="#1E293B" />

        <IsoBox x0={49} x1={59} y0={15} y1={21} z0={41} z1={56} top="#334155" right="#0F172A" left="#1E293B" />

        <IsoBox
          x0={30}
          x1={78}
          y0={14}
          y1={21}
          z0={54}
          z1={98}
          top="#47687D"
          right="#243B4B"
          left="#334E61"
        />
        <polygon
          points={quad([35, 21.3, 92], [73, 21.3, 92], [73, 21.3, 60], [35, 21.3, 60])}
          fill="#243B4B"
          opacity=".6"
        />
        <line
          x1={iso(39, 21.5, 68)[0]}
          y1={iso(39, 21.5, 68)[1]}
          x2={iso(69, 21.5, 68)[0]}
          y2={iso(69, 21.5, 68)[1]}
          stroke="#5EEAD4"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".45"
        />
      </g>

      {/* ===== Two Calm Microservices Data Streams ===== */}
      <g fill="none" strokeLinecap="round">
        {flows.map(f => (
          <path key={f.id} d={f.d} stroke="#0EA5E9" strokeWidth="4.4" opacity=".24" />
        ))}
        {flows.map(f => (
          <path
            key={`rail-${f.id}`}
            className="ih-flow"
            d={f.d}
            stroke="#A5F3FC"
            strokeWidth="2.1"
            strokeDasharray="4 14"
            opacity=".78"
            style={{ animationDelay: f.delay }}
          />
        ))}
      </g>

      {canOffsetPath &&
        flows.map(f => (
          <g
            key={`pkt-${f.id}`}
            className="ih-packet"
            style={{
              offsetPath: `path("${f.d}")`,
              WebkitOffsetPath: `path("${f.d}")`,
              animationDelay: f.delay,
              animationDuration: f.dur,
            }}
          >
            <circle r="9" fill="#38BDF8" opacity=".36" filter="url(#ih-blur-sm)" />
            <circle r="5.2" fill="#A5F3FC" filter="url(#ih-glow)" />
            <circle r="2.4" fill="#FFFFFF" />
          </g>
        ))}

      {/* Front cloud cap so the server-to-cloud packet tucks cleanly behind the cloud */}
      <g className="ih-target-cloud" pointerEvents="none">
        <path
          d={`M ${cloudCx - 21} ${cloudCy + 3} a 10 10 0 0 1 10 -10 a 13 13 0 0 1 24 -2 a 11 11 0 0 1 11 13 a 9 9 0 0 1 -3 17 h -32 a 10 10 0 0 1 -10 -18 z`}
          fill="#FFFFFF"
        />
      </g>
    </svg>
  )
}