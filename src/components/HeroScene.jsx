// Animated hero illustration, rebuilt as a vibrant anime-inspired workspace:
// the big machine on the left, a wide sunny window in the middle, and two
// monitors on the right (one larger). Data flies from the monitor next to the
// window to the machine, then out to a cloud in the window, while vapor rises
// from the mug beside the monitors.

const FLOWS = [
  { id: 'monitor-to-server', d: 'M 745 270 C 690 320 635 250 575 300 C 525 345 450 350 390 320 C 330 290 280 325 220 350', delay: '0s', dur: '3.6s' },
  { id: 'server-to-cloud', d: 'M 220 190 C 330 162 420 160 500 180', delay: '1.1s', dur: '3.2s' },
  { id: 'server-to-cloud-2', d: 'M 220 190 C 330 162 420 160 500 180', delay: '2.2s', dur: '3.2s' },
]

const WISPS = [
  { cls: 'w1', d: 'M 663 342 C 651 320 675 308 663 286 C 653 268 668 260 663 242', delay: '0s' },
  { cls: 'w2', d: 'M 683 345 C 673 323 695 311 685 289 C 675 271 691 261 686 245', delay: '1.3s' },
  { cls: 'w3', d: 'M 701 342 C 691 321 713 309 703 288 C 694 271 709 262 704 246', delay: '2.6s' },
]

export default function HeroScene() {
  return (
    <svg
      className="heroart"
      viewBox="0 0 1150 500"
      role="img"
      aria-label="Anime-style animated workspace: data flows from the monitor beside the window to a glowing machine on the left and then to a cloud in the window, while vapor rises from a mug labeled Wheres my coffee"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ha-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF0DA" />
          <stop offset=".55" stopColor="#F9DED0" />
          <stop offset="1" stopColor="#D8ECF5" />
        </linearGradient>
        <linearGradient id="ha-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#67C7F5" />
          <stop offset=".65" stopColor="#AEE8F6" />
          <stop offset="1" stopColor="#FFF1C9" />
        </linearGradient>
        <linearGradient id="ha-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E4A768" />
          <stop offset=".5" stopColor="#B66B3B" />
          <stop offset="1" stopColor="#8A4B2E" />
        </linearGradient>
        <linearGradient id="ha-wood-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0BE82" />
          <stop offset="1" stopColor="#C07A45" />
        </linearGradient>
        <linearGradient id="ha-machine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#334155" />
          <stop offset=".5" stopColor="#111827" />
          <stop offset="1" stopColor="#0B1224" />
        </linearGradient>
        <linearGradient id="ha-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E3A46" />
          <stop offset="1" stopColor="#071522" />
        </linearGradient>
        <linearGradient id="ha-screen-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34D399" stopOpacity=".55" />
          <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ha-mouse" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34D399" />
          <stop offset=".55" stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <radialGradient id="ha-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF9D6" />
          <stop offset="1" stopColor="#FFD36E" stopOpacity=".2" />
        </radialGradient>
        <filter id="ha-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="ha-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <clipPath id="ha-window"><rect x="396" y="74" width="358" height="238" rx="18" /></clipPath>
      </defs>

      {/* Warm room wall with soft anime-style color washes */}
      <rect width="1150" height="500" fill="url(#ha-wall)" />
      <circle cx="600" cy="140" r="230" fill="#FFD98A" opacity=".16" filter="url(#ha-blur)" />
      <circle cx="140" cy="120" r="150" fill="#F472B6" opacity=".08" filter="url(#ha-blur)" />

      {/* Wide window, shifted left and down, between the machine and monitors */}
      <g>
        <rect x="380" y="58" width="390" height="272" rx="28" fill="#FFFFFF" opacity=".78" />
        <rect x="396" y="74" width="358" height="238" rx="18" fill="url(#ha-sky)" />
        <g clipPath="url(#ha-window)">
          <g className="ha-sunbeat">
            <circle cx="678" cy="130" r="56" fill="url(#ha-sun)" />
            <circle cx="678" cy="130" r="21" fill="#FFF6C2" />
          </g>
          <g className="ha-skycloud c1">
            <ellipse cx="658" cy="228" rx="42" ry="18" fill="#FFFFFF" opacity=".9" />
            <ellipse cx="684" cy="217" rx="30" ry="22" fill="#FFFFFF" opacity=".94" />
            <ellipse cx="712" cy="230" rx="38" ry="17" fill="#FFFFFF" opacity=".88" />
          </g>
          <g className="ha-skycloud c2">
            <ellipse cx="426" cy="252" rx="42" ry="16" fill="#FFFFFF" opacity=".75" />
            <ellipse cx="452" cy="242" rx="26" ry="19" fill="#FFFFFF" opacity=".82" />
          </g>
          {/* The destination cloud pulses as data arrives */}
          <g className="ha-target-cloud">
            <path d="M 500 180 a 24 24 0 0 1 24 -25 a 29 29 0 0 1 55 -7 a 27 27 0 0 1 28 33 a 23 23 0 0 1 -7 43 h -74 a 25 25 0 0 1 -26 -44 z" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
            <circle cx="554" cy="188" r="34" fill="#7DD3FC" opacity=".35" filter="url(#ha-blur)" />
          </g>
        </g>
        <rect x="396" y="74" width="358" height="238" rx="18" fill="none" stroke="#FFFFFF" strokeWidth="6" />
        <line x1="575" y1="74" x2="575" y2="312" stroke="#FFFFFF" strokeWidth="8" />
        <line x1="396" y1="193" x2="754" y2="193" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M 380 330 H 770" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
      </g>

      {/* Big machine on the left, flat front with no side angle */}
      <g className="ha-machine-glow">
        <rect x="70" y="144" width="160" height="250" rx="20" fill="#22D3EE" opacity=".14" filter="url(#ha-blur)" />
        <rect x="80" y="154" width="140" height="230" rx="18" fill="url(#ha-machine)" stroke="#0F172A" strokeWidth="3" />
        <rect x="94" y="170" width="112" height="200" rx="12" fill="#020617" opacity=".55" />
        {[0, 1, 2, 3, 4].map(i => (
          <g key={i} transform={`translate(0 ${i * 38})`}>
            <rect x="102" y="184" width="96" height="28" rx="6" fill="#111827" stroke="#1E293B" />
            <circle className="ha-led" cx="115" cy="198" r="4" style={{ animationDelay: `${i * 0.3}s` }} />
            <rect x="128" y="195" width="52" height="4" rx="2" fill="#38BDF8" opacity=".45" />
            <rect x="128" y="203" width="36" height="3" rx="1.5" fill="#38BDF8" opacity=".25" />
          </g>
        ))}
        <path d="M 92 378 V 400 M 208 378 V 400" stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Wooden desk across the foreground */}
      <path d="M 38 386 H 1112 L 1140 500 H 0 Z" fill="url(#ha-wood)" />
      <path d="M 38 386 H 1112 L 1104 405 H 46 Z" fill="url(#ha-wood-top)" />
      <path d="M 88 430 C 260 418 460 460 680 438 S 1010 422 1120 450" fill="none" stroke="#6B3E2E" strokeWidth="2" opacity=".35" />
      <path d="M 120 470 C 330 455 520 486 760 466 S 1030 468 1130 480" fill="none" stroke="#6B3E2E" strokeWidth="2" opacity=".22" />

      {/* Two monitors on the right, shifted left to avoid cropping */}
      <g>
        <ellipse cx="905" cy="364" rx="170" ry="12" fill="#000000" opacity=".14" />
        <rect x="805" y="304" width="16" height="54" rx="4" fill="#334155" />
        <rect x="969" y="312" width="18" height="46" rx="4" fill="#334155" />
        <rect x="777" y="358" width="64" height="7" rx="3.5" fill="#1E293B" />
        <rect x="935" y="358" width="80" height="7" rx="3.5" fill="#1E293B" />

        {/* Smaller monitor next to the window */}
        <g>
          <rect x="745" y="200" width="140" height="104" rx="10" fill="#0F172A" />
          <rect x="753" y="208" width="124" height="88" rx="6" fill="url(#ha-screen)" stroke="#22D3EE" strokeWidth="2" />
          <rect className="ha-scan" x="753" y="208" width="124" height="88" rx="6" fill="url(#ha-screen-glow)" />
          <circle cx="771" cy="224" r="3" fill="#F472B6" /><circle cx="782" cy="224" r="3" fill="#FBBF24" /><circle cx="793" cy="224" r="3" fill="#34D399" />
          {[0, 1, 2, 3].map(i => <rect key={i} x="771" y={242 + i * 16} width={i % 2 ? 60 : 84} height="5" rx="2.5" fill="#5EEAD4" opacity={0.32 + i * 0.1} />)}
        </g>
        {/* Larger monitor */}
        <g>
          <rect x="897" y="176" width="166" height="136" rx="11" fill="#0F172A" />
          <rect x="905" y="184" width="150" height="120" rx="7" fill="url(#ha-screen)" stroke="#34D399" strokeWidth="2" />
          <rect className="ha-scan" x="905" y="184" width="150" height="120" rx="7" fill="url(#ha-screen-glow)" style={{ animationDelay: '.6s' }} />
          <circle cx="923" cy="200" r="3" fill="#FBBF24" /><circle cx="934" cy="200" r="3" fill="#38BDF8" /><circle cx="945" cy="200" r="3" fill="#34D399" />
          {[0, 1, 2, 3].map(i => <rect key={i} x="921" y={220 + i * 18} width={i === 1 ? 80 : 116} height="6" rx="3" fill="#5EEAD4" opacity={0.38 + i * 0.1} />)}
          <circle className="ha-blink" cx="1041" cy="200" r="4" style={{ animationDelay: '1s' }} />
        </g>
      </g>

      {/* Keyboard and a solid teal ergonomic mouse */}
      <g>
        <ellipse cx="895" cy="440" rx="118" ry="13" fill="#000000" opacity=".14" />
        <path d="M 805 398 H 985 L 1001 438 H 789 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <rect x="797" y="396" width="196" height="9" rx="4.5" fill="#334155" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => <rect key={`k0-${i}`} x={811 + i * 13} y="405" width="10" height="8" rx="2" fill="#64748B" opacity=".85" />)}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => <rect key={`k1-${i}`} x={817 + i * 13} y="417" width="10" height="8" rx="2" fill="#64748B" opacity=".8" />)}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <rect key={`k2-${i}`} x={837 + i * 13} y="429" width="10" height="8" rx="2" fill="#64748B" opacity=".75" />)}

        <g>
          <ellipse cx="1030" cy="445" rx="26" ry="7" fill="#000000" opacity=".16" />
          <path d="M 1030 389 C 1046 389 1055 403 1055 418 C 1055 434 1044 445 1030 445 C 1016 445 1005 434 1005 418 C 1005 403 1014 389 1030 389 Z" fill="url(#ha-mouse)" stroke="#0F172A" strokeWidth="3" />
          <path d="M 1030 390 V 410" stroke="#0F172A" strokeWidth="2" opacity=".55" />
          <rect x="1027" y="397" width="6" height="11" rx="3" fill="#F8FAFC" />
          <path d="M 1016 398 C 1011 403 1009 409 1009 414" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity=".55" />
        </g>
      </g>

      {/* Nicer coffee mug beside the monitors, with a small gap */}
      <g>
        <ellipse cx="679" cy="443" rx="56" ry="11" fill="#6B3E2E" opacity=".3" />
        <path d="M 711 360 h 14 a 20 20 0 0 1 0 40 h -8" fill="none" stroke="#F8FAFC" strokeWidth="9" />
        <path d="M 641 356 h 76 l -8 74 a 16 16 0 0 1 -16 15 h -28 a 16 16 0 0 1 -16 -15 z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
        <path d="M 647 362 h 64 l -3 22 h -58 z" fill="#E2E8F0" opacity=".55" />
        <ellipse cx="679" cy="356" rx="38" ry="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
        <ellipse cx="679" cy="358" rx="30" ry="6" fill="#7C4A2D" />
        <text x="679" y="390" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">Where&apos;s my</text>
        <text x="679" y="407" textAnchor="middle" fontSize="14" fontWeight="800" fill="#9A3412">coffee</text>
        <path d="M 653 424 q 26 10 52 0" fill="none" stroke="#9A3412" strokeWidth="2" opacity=".25" />
      </g>
      <g className="ha-vapor">
        {WISPS.map(w => <path key={w.cls} className={`ha-wisp ${w.cls}`} d={w.d} style={{ animationDelay: w.delay }} />)}
      </g>

      {/* Flowing connection paths and animated data packets */}
      <g fill="none" strokeLinecap="round">
        {FLOWS.map(f => <path key={f.id} d={f.d} stroke="#38BDF8" strokeWidth="2" opacity=".3" />)}
        {FLOWS.map(f => (
          <path key={`flow-${f.id}`} className="ha-flow" d={f.d} stroke="#34D399" strokeWidth="2.5" strokeDasharray="4 14" style={{ animationDelay: f.delay }} />
        ))}
      </g>
      {FLOWS.map(f => (
        <g key={`packet-${f.id}`} className="ha-packet" style={{ offsetPath: `path("${f.d}")`, animationDelay: f.delay, animationDuration: f.dur }}>
          <circle r="11" fill="#34D399" opacity=".28" filter="url(#ha-soft)" />
          <circle r="5" fill="#34D399" />
          <circle r="2" fill="#ECFEFF" />
        </g>
      ))}
    </svg>
  )
}
