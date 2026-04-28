
import React, { useEffect, useMemo, useState } from "react";

const eras = [
  {
    label: "기원전 3000년",
    subtitle: "초기 해안 마을",
    description:
      "사람들은 바다 가까이에 움막을 짓고 물고기와 조개를 얻으며 살았습니다. 배는 작고 단순하고, 도시는 자연과 거의 구분되지 않습니다.",
    population: "약 300명",
    tech: 8,
    scale: "작은 마을",
    trade: 6,
    env: 94,
    highlights: ["채집", "고기잡이", "움막"],
    color1: "#fbbf24",
    color2: "#92400e",
    icon: "🌊",
  },
  {
    label: "기원전 1000년",
    subtitle: "고대 항구 마을",
    description:
      "목재 부두와 시장이 생기고 작은 돛단배가 가까운 지역과 물건을 주고받습니다. 해안 마을은 항구 도시의 모습을 갖추기 시작합니다.",
    population: "약 8천 명",
    tech: 22,
    scale: "항구 마을",
    trade: 28,
    env: 86,
    highlights: ["돛단배", "시장", "방어벽"],
    color1: "#fde68a",
    color2: "#78716c",
    icon: "⛵",
  },
  {
    label: "기원후 1년",
    subtitle: "고전 시대 무역 항구",
    description:
      "도로와 항만이 정비되고 창고, 광장, 신전이 세워집니다. 해변 도시는 무역과 문화가 모이는 도시가 됩니다.",
    population: "약 7만 명",
    tech: 35,
    scale: "고대 도시",
    trade: 50,
    env: 75,
    highlights: ["광장", "창고", "무역"],
    color1: "#bae6fd",
    color2: "#a8a29e",
    icon: "🏛️",
  },
  {
    label: "기원후 1000년",
    subtitle: "중세 성곽 도시",
    description:
      "도시는 성벽과 탑으로 보호됩니다. 항구에는 상선이 오가고, 좁은 골목과 붉은 지붕의 집들이 언덕을 채웁니다.",
    population: "약 18만 명",
    tech: 46,
    scale: "성곽 도시",
    trade: 62,
    env: 66,
    highlights: ["성벽", "상선", "길드"],
    color1: "#fdba74",
    color2: "#b91c1c",
    icon: "🏰",
  },
  {
    label: "기원후 1800년",
    subtitle: "산업혁명 항만 도시",
    description:
      "공장, 철도, 등대, 증기선이 등장합니다. 항구의 생산력은 커지지만 매연과 오염도 함께 늘어납니다.",
    population: "약 95만 명",
    tech: 63,
    scale: "산업 항만",
    trade: 79,
    env: 38,
    highlights: ["증기선", "철도", "공장"],
    color1: "#d4d4d8",
    color2: "#92400e",
    icon: "🏭",
  },
  {
    label: "기원후 2000년",
    subtitle: "현대 글로벌 해안 도시",
    description:
      "고층 빌딩과 컨테이너 항만, 고속도로, 해변 관광지가 함께 발달합니다. 세계화와 교통망은 도시를 빠르게 키웁니다.",
    population: "약 1,250만 명",
    tech: 85,
    scale: "대도시",
    trade: 88,
    env: 56,
    highlights: ["세계화", "대중교통", "환경 이슈"],
    color1: "#67e8f9",
    color2: "#2563eb",
    icon: "🌐",
  },
  {
    label: "기원후 2300년",
    subtitle: "친환경 해상 도시",
    description:
      "도시는 바다 위와 해안선을 함께 사용합니다. 풍력, 태양광, 해상 주거지, 자율 교통이 자연과 도시를 연결합니다.",
    population: "약 2,400만 명",
    tech: 94,
    scale: "스마트 해양 도시",
    trade: 92,
    env: 82,
    highlights: ["해상 주거", "재생에너지", "자율 교통"],
    color1: "#6ee7b7",
    color2: "#06b6d4",
    icon: "🍃",
  },
  {
    label: "기원후 3000년",
    subtitle: "초미래 해상 메가시티",
    description:
      "해양 건축, 공중 이동, 수직 정원, 투명 돔 도시가 하나의 생태계처럼 작동합니다. 도시는 바다와 공존하는 거대한 플랫폼이 됩니다.",
    population: "약 5,800만 명",
    tech: 100,
    scale: "해상 메가시티",
    trade: 100,
    env: 91,
    highlights: ["공중 이동", "해양 돔", "수직 정원"],
    color1: "#a5b4fc",
    color2: "#22d3ee",
    icon: "🚀",
  },
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function getBlend(value) {
  const left = Math.floor(value);
  const right = Math.min(eras.length - 1, Math.ceil(value));
  const t = value - left;
  return { left, right, t };
}

function StatBar({ icon, label, value, text }) {
  return (
    <div className="stat-row">
      <div className="stat-label">
        <span>{icon}</span>
        <span>{label}</span>
        <b>{text || `${value} / 100`}</b>
      </div>
      <div className="bar-bg">
        <div className="bar-fill" style={{ width: `${clamp(value, 0, 100)}%` }} />
      </div>
    </div>
  );
}

function Building({ x, y, w, h, fill, rounded, glow }) {
  const rows = Math.max(2, Math.floor(h / 20));
  const cols = Math.max(1, Math.floor(w / 13));
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} rx={rounded ? w * 0.35 : 4} fill={fill} opacity="0.94" />
      {Array.from({ length: rows }).map((_, row) =>
        Array.from({ length: cols }).map((__, col) => (
          <rect
            key={`${row}-${col}`}
            x={x + 5 + col * 12}
            y={y - h + 9 + row * 16}
            width="5"
            height="4"
            rx="1"
            fill={glow ? "#99f6e4" : "#1e3a8a"}
            opacity={glow ? 0.8 : 0.34}
          />
        ))
      )}
    </g>
  );
}

function Hut({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-24 0 L0 -32 L24 0Z" fill="#8b5e34" />
      <rect x="-18" y="0" width="36" height="25" fill="#5f3b1f" />
      <rect x="-5" y="9" width="10" height="16" fill="#1c1917" />
    </g>
  );
}

function Boat({ x, y, s, modern, future }) {
  if (future) {
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx="0" cy="0" rx="30" ry="9" fill="#dffaff" opacity="0.88" />
        <ellipse cx="3" cy="-4" rx="15" ry="5" fill="#67e8f9" opacity="0.78" />
        <path d="M-25 2 Q0 18 25 2" fill="none" stroke="#7dd3fc" strokeWidth="2" opacity="0.75" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 4 Q0 17 32 4 L21 13 L-19 13Z" fill={modern ? "#f8fafc" : "#7c4a20"} />
      <line x1="0" y1="4" x2="0" y2="-29" stroke={modern ? "#e2e8f0" : "#5b3414"} strokeWidth="2" />
      <path d="M2 -26 L2 1 L23 1Z" fill={modern ? "#ffffff" : "#f5deb3"} opacity="0.86" />
    </g>
  );
}

function Tree({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2" y="-18" width="4" height="18" fill="#7c3f14" />
      <path d="M0 -37 C-19 -28 -19 -12 0 -18 C19 -12 19 -28 0 -37Z" fill="#16a34a" />
    </g>
  );
}

function Smoke({ x, y, amount }) {
  return (
    <g opacity={amount}>
      <circle cx={x} cy={y} r="12" fill="#1f2937" opacity="0.35" />
      <circle cx={x + 13} cy={y - 18} r="16" fill="#111827" opacity="0.28" />
      <circle cx={x + 28} cy={y - 38} r="21" fill="#111827" opacity="0.2" />
    </g>
  );
}

function CoastScene({ value, zoom }) {
  const { left, right, t } = getBlend(value);
  const a = eras[left];
  const b = eras[right];
  const tech = lerp(a.tech, b.tech, t);
  const future = tech > 88;
  const modern = tech > 72;
  const industrial = tech > 55 && tech < 82;
  const medieval = tech > 38 && tech < 56;
  const ancient = tech > 18 && tech < 45;
  const primitive = tech < 18;
  const buildingCount = Math.round(lerp(left * 3 + 4, right * 3 + 4, t));
  const towerCount = Math.max(0, Math.round((tech - 55) / 6));
  const shipCount = Math.max(3, Math.round(4 + value));
  const skyTop = future ? "#0ea5e9" : industrial ? "#94a3b8" : "#7dd3fc";
  const landEnd = future ? "#86efac" : "#4d7c0f";

  return (
    <div className="scene-card">
      <svg viewBox="0 0 1200 650" className="scene-svg" style={{ transform: `scale(${zoom / 100})` }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="56%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="55%" stopColor={future ? "#22d3ee" : "#0ea5e9"} />
            <stop offset="100%" stopColor="#164e63" />
          </linearGradient>
          <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={primitive ? "#b08947" : "#d6b17a"} />
            <stop offset="100%" stopColor={landEnd} />
          </linearGradient>
          <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="1200" height="650" fill="url(#sky)" />
        <circle cx="980" cy="90" r="44" fill="#fff7ed" opacity="0.8" />
        <path d="M0 225 C130 150 260 165 385 235 C530 130 665 150 810 230 C930 170 1060 168 1200 230 L1200 0 L0 0Z" fill="#334155" opacity="0.42" />
        <path d="M0 265 C160 190 290 205 440 275 C575 200 740 210 900 285 C1010 228 1110 228 1200 276 L1200 650 L0 650Z" fill="url(#land)" opacity="0.9" />
        <path d="M0 340 C130 330 235 270 350 284 C455 296 510 375 645 370 C790 365 880 280 1020 270 C1110 262 1160 286 1200 304 L1200 650 L0 650Z" fill="url(#sea)" />
        <path d="M0 340 C130 330 235 270 350 284 C455 296 510 375 645 370 C790 365 880 280 1020 270 C1110 262 1160 286 1200 304" fill="none" stroke="#fef3c7" strokeWidth="18" opacity="0.75" />
        <path d="M0 362 C130 352 242 292 350 306 C455 318 510 397 645 392 C790 387 880 302 1020 292 C1110 284 1160 308 1200 326" fill="none" stroke="#bae6fd" strokeWidth="4" opacity="0.6" />

        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M${i * 86 - 20} ${430 + (i % 4) * 18} q38 -12 76 0`} fill="none" stroke="#cffafe" strokeWidth="2" opacity="0.32" />
        ))}

        {Array.from({ length: Math.round(primitive ? 9 : 8 + (future ? 8 : 0)) }).map((_, i) => (
          <Tree key={i} x={80 + i * 84 + (i % 3) * 18} y={300 + (i % 4) * 42} s={0.55 + (i % 3) * 0.12} />
        ))}

        {primitive &&
          Array.from({ length: 12 }).map((_, i) => <Hut key={i} x={120 + i * 54} y={330 + (i % 5) * 38} s={0.75 + (i % 3) * 0.08} />)}

        {!primitive && (
          <g>
            <path d="M135 330 C280 315 420 335 530 380" fill="none" stroke={modern || future ? "#e5e7eb" : "#6b7280"} strokeWidth={modern || future ? 22 : 9} opacity="0.85" />
            <path d="M190 295 C340 300 510 285 675 245" fill="none" stroke={modern || future ? "#f1f5f9" : "#78716c"} strokeWidth={modern || future ? 14 : 6} opacity="0.75" />
            {(modern || future) && <path d="M135 330 C280 315 420 335 530 380" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="18 16" opacity="0.8" />}
          </g>
        )}

        {Array.from({ length: buildingCount }).map((_, i) => {
          const baseX = 210 + (i % 12) * 58 + Math.floor(i / 12) * 20;
          const baseY = 320 - (i % 4) * 18 + Math.floor(i / 12) * 44;
          const h = primitive ? 20 : ancient ? 38 + (i % 3) * 16 : medieval ? 55 + (i % 4) * 18 : industrial ? 62 + (i % 4) * 28 : 75 + (i % 5) * 32;
          const w = primitive ? 28 : future ? 28 + (i % 3) * 10 : modern ? 34 + (i % 4) * 8 : 42;
          const colors = future
            ? ["#dffaff", "#a5f3fc", "#ccfbf1", "#e0e7ff"]
            : modern
              ? ["#e2e8f0", "#cbd5e1", "#bae6fd", "#f8fafc"]
              : industrial
                ? ["#8b5e3c", "#92400e", "#78716c", "#a16207"]
                : medieval
                  ? ["#c08457", "#a16207", "#d6d3d1", "#b45309"]
                  : ["#e7d8b1", "#f5deb3", "#d6b17a", "#faf3dd"];
          return <Building key={i} x={baseX} y={baseY} w={w} h={h} fill={colors[i % colors.length]} rounded={future && i % 2 === 0} glow={future || modern} />;
        })}

        {medieval && (
          <g>
            <path d="M170 335 L540 362" fill="none" stroke="#78716c" strokeWidth="24" opacity="0.95" />
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={i}>
                <rect x={180 + i * 70} y={275 + i * 5} width="34" height="70" fill="#8a8178" />
                <path d={`M${174 + i * 70} ${275 + i * 5} L${197 + i * 70} ${246 + i * 5} L${220 + i * 70} ${275 + i * 5}Z`} fill="#a8551f" />
              </g>
            ))}
          </g>
        )}

        {industrial && (
          <g>
            {Array.from({ length: 5 }).map((_, i) => (
              <g key={i}>
                <rect x={500 + i * 45} y={250 - i * 12} width="22" height="115" fill="#3f3f46" />
                <Smoke x={514 + i * 45} y={232 - i * 12} amount={0.45 + i * 0.05} />
              </g>
            ))}
            <path d="M65 420 C210 405 390 420 590 460" fill="none" stroke="#27272a" strokeWidth="8" />
            <rect x="260" y="402" width="86" height="22" rx="4" fill="#991b1b" />
            <rect x="346" y="407" width="48" height="17" rx="3" fill="#334155" />
          </g>
        )}

        {(modern || future) && (
          <g>
            {Array.from({ length: towerCount }).map((_, i) => {
              const x = 610 + i * 48;
              const h = 145 + (i % 5) * 48 + (future ? 75 : 0);
              return (
                <g key={i} filter={future ? "url(#glow)" : undefined}>
                  <Building x={x} y={315} w={28 + (i % 3) * 10} h={h} fill={future ? "#dffaff" : "#dbeafe"} rounded={future} glow />
                  {future && <path d={`M${x + 14} ${315 - h - 90} L${x + 34} ${315 - h} L${x - 6} ${315 - h}Z`} fill="#bae6fd" opacity="0.8" />}
                </g>
              );
            })}
            <path d="M120 300 C360 265 620 290 1060 210" fill="none" stroke={future ? "#a7f3d0" : "#e5e7eb"} strokeWidth={future ? 12 : 10} opacity="0.8" />
            <path d="M120 300 C360 265 620 290 1060 210" fill="none" stroke="#0f172a" strokeWidth="2" strokeDasharray="10 18" opacity="0.7" />
            {modern && (
              <g>
                <rect x="705" y="365" width="160" height="48" rx="3" fill="#475569" />
                <rect x="720" y="342" width="28" height="70" fill="#ef4444" />
                <rect x="760" y="340" width="28" height="72" fill="#f59e0b" />
                <rect x="800" y="342" width="28" height="70" fill="#2563eb" />
                <path d="M700 335 h180" stroke="#f97316" strokeWidth="7" />
              </g>
            )}
          </g>
        )}

        {future && (
          <g>
            {Array.from({ length: 7 }).map((_, i) => (
              <g key={i} transform={`translate(${585 + i * 75} ${440 + (i % 2) * 28})`} filter="url(#glow)">
                <ellipse cx="0" cy="0" rx="42" ry="18" fill="#e0f2fe" opacity="0.72" />
                <ellipse cx="0" cy="-5" rx="23" ry="10" fill="#67e8f9" opacity="0.65" />
                <path d="M-34 0 Q0 46 35 0" fill="none" stroke="#99f6e4" strokeWidth="4" opacity="0.55" />
              </g>
            ))}
            {Array.from({ length: 4 }).map((_, i) => (
              <g key={`wind-${i}`} transform={`translate(${90 + i * 75} ${170 + (i % 2) * 25})`}>
                <line x1="0" y1="0" x2="0" y2="85" stroke="#f8fafc" strokeWidth="4" />
                <circle cx="0" cy="0" r="5" fill="#e0f2fe" />
                <path d="M0 0 L0 -42 M0 0 L38 20 M0 0 L-38 20" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
              </g>
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <g key={`fly-${i}`} transform={`translate(${540 + i * 75} ${82 + (i % 4) * 32}) scale(${0.7 + (i % 3) * 0.15})`}>
                <ellipse cx="0" cy="0" rx="25" ry="7" fill="#e0f2fe" opacity="0.85" />
                <circle cx="16" cy="0" r="4" fill="#67e8f9" />
              </g>
            ))}
          </g>
        )}

        {Array.from({ length: shipCount }).map((_, i) => (
          <Boat key={i} x={100 + i * 115 + (i % 3) * 22} y={420 + (i % 4) * 37} s={primitive ? 0.55 : modern ? 0.75 : 0.65} modern={modern || industrial} future={future && i % 2 === 0} />
        ))}

        {(ancient || medieval) && (
          <g>
            <rect x="398" y="235" width="92" height="72" fill="#f8fafc" opacity="0.94" />
            {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={408 + i * 15} y="258" width="7" height="49" fill="#d6d3d1" />)}
            <path d="M388 235 L444 190 L500 235Z" fill="#e7d8b1" />
          </g>
        )}

        <g opacity="0.78">
          {Array.from({ length: primitive ? 18 : 26 }).map((_, i) => (
            <g key={i} transform={`translate(${80 + (i * 43) % 480} ${356 + (i * 31) % 110})`}>
              <circle cx="0" cy="-5" r="3" fill="#111827" />
              <line x1="0" y1="-2" x2="0" y2="9" stroke="#111827" strokeWidth="2" />
              <line x1="0" y1="3" x2="-5" y2="10" stroke="#111827" strokeWidth="1.5" />
              <line x1="0" y1="3" x2="5" y2="10" stroke="#111827" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      </svg>
      <div className="drag-tip">◀ 타임라인을 좌우로 드래그하거나 마우스 휠로 시대를 이동하세요 ▶</div>
    </div>
  );
}

function MiniScene({ era, active }) {
  return (
    <div className={`mini-scene ${active ? "active" : ""}`} style={{ background: `linear-gradient(135deg, ${era.color1}, ${era.color2})` }}>
      <span className="mini-icon">{era.icon}</span>
      <span className="mini-wave">〜〜</span>
      <b>{era.label}</b>
    </div>
  );
}

export default function App() {
  const [value, setValue] = useState(5);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [zoom, setZoom] = useState(100);
  const activeIndex = Math.round(value);
  const activeEra = eras[activeIndex];

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setValue((prev) => (prev >= eras.length - 1 ? 0 : clamp(prev + 0.018 * speed, 0, eras.length - 1)));
    }, 30);
    return () => window.clearInterval(id);
  }, [playing, speed]);

  const stats = useMemo(() => {
    const { left, right, t } = getBlend(value);
    return {
      tech: Math.round(lerp(eras[left].tech, eras[right].tech, t)),
      trade: Math.round(lerp(eras[left].trade, eras[right].trade, t)),
      env: Math.round(lerp(eras[left].env, eras[right].env, t)),
    };
  }, [value]);

  function move(delta) {
    setValue((prev) => clamp(prev + delta, 0, eras.length - 1));
  }

  function goTo(index) {
    setValue(index);
  }

  function onWheelTimeline(event) {
    event.preventDefault();
    const delta = event.deltaY > 0 || event.deltaX > 0 ? 0.16 : -0.16;
    move(delta);
  }

  return (
    <div className="app">
      <div className="shell">
        <header className="topbar">
          <div className="brand">
            <div className="logo">🌊</div>
            <div>
              <h1>해안 도시의 시간 여행</h1>
              <p>타임바를 움직이면 역사를 따라 도시가 변하는 시뮬레이션</p>
            </div>
          </div>
          <div className="top-actions">
            <button>📖 도움말</button>
            <button>⚙️ 설정</button>
          </div>
        </header>

        <main className="main-grid">
          <aside className="panel left-panel">
            <div className="era-title-block">
              <h2>{activeEra.label}</h2>
              <h3>{activeEra.subtitle}</h3>
              <p>{activeEra.description}</p>
            </div>

            <div className="stats-card">
              <StatBar icon="👥" label="인구" value={(activeIndex + 1) * 12} text={activeEra.population} />
              <StatBar icon="💻" label="기술 수준" value={stats.tech} />
              <StatBar icon="🏙️" label="도시 규모" value={(activeIndex + 1) * 12} text={activeEra.scale} />
              <StatBar icon="🚢" label="무역 활발도" value={stats.trade} text={stats.trade > 80 ? "매우 높음" : stats.trade > 55 ? "높음" : stats.trade > 25 ? "보통" : "낮음"} />
              <StatBar icon="🌱" label="환경 상태" value={stats.env} text={stats.env > 80 ? "좋음" : stats.env > 55 ? "보통" : "나쁨"} />
            </div>

            <div className="highlight-card">
              <h3>시대 하이라이트</h3>
              <div className="highlight-grid">
                {activeEra.highlights.map((item, index) => (
                  <div key={item} className="highlight-item">
                    <span>{["🌐", "🚍", "🍃"][index]}</span>
                    <b>{item}</b>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <section className="center-area">
            <CoastScene value={value} zoom={zoom} />

            <div className="timeline-card" onWheel={onWheelTimeline}>
              <div className="thumbnail-row">
                {eras.map((era, index) => (
                  <button key={era.label} onClick={() => goTo(index)}>
                    <MiniScene era={era} active={index === activeIndex} />
                  </button>
                ))}
              </div>

              <div className="slider-box">
                <input
                  aria-label="시간 이동 타임라인"
                  type="range"
                  min="0"
                  max={eras.length - 1}
                  step="0.01"
                  value={value}
                  onChange={(event) => setValue(Number(event.target.value))}
                />
                <div className="track" />
                <div className="progress" style={{ width: `${(value / (eras.length - 1)) * 100}%` }} />
                <div className="knob" style={{ left: `${(value / (eras.length - 1)) * 100}%` }} />
                <div className="year-labels">
                  {eras.map((era, index) => (
                    <button key={era.label} onClick={() => goTo(index)} className={index === activeIndex ? "selected" : ""}>
                      <span />
                      {era.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <aside className="panel right-panel">
            <h2>‹ 시대 미리보기</h2>
            <div className="preview-list">
              {eras.map((era, index) => (
                <button key={era.label} onClick={() => goTo(index)} className={index === activeIndex ? "active" : ""}>
                  <div className="preview-thumb" style={{ background: `linear-gradient(135deg, ${era.color1}, ${era.color2})` }}>
                    <span>{era.icon}</span>
                  </div>
                  <div>
                    <b>{era.label}</b>
                    <p>{era.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        </main>

        <footer className="controls">
          <div className="control-group playback">
            <button onClick={() => goTo(0)}>⏮<span>처음으로</span></button>
            <button onClick={() => move(-1)}>◀<span>이전 시대</span></button>
            <button className="primary" onClick={() => setPlaying((p) => !p)}>{playing ? "⏸" : "▶"}<span>재생/일시정지</span></button>
            <button onClick={() => move(1)}>▶<span>다음 시대</span></button>
            <button onClick={() => goTo(eras.length - 1)}>⏭<span>마지막으로</span></button>
          </div>

          <div className="speed-box">
            <p>재생 속도</p>
            <div>
              {[0.5, 1, 2, 4].map((item) => (
                <button key={item} onClick={() => setSpeed(item)} className={speed === item ? "active" : ""}>{item}x</button>
              ))}
            </div>
          </div>

          <div className="control-group utilities">
            <button onClick={() => { setValue(5); setZoom(100); setPlaying(false); }}>↻<span>초기화</span></button>
            <button>★<span>현재 시대 저장</span></button>
            <div className="zoom-box">
              <button onClick={() => setZoom((z) => clamp(z - 10, 70, 150))}>−</button>
              <b>{zoom}%</b>
              <button onClick={() => setZoom((z) => clamp(z + 10, 70, 150))}>＋</button>
            </div>
            <button>⛶<span>전체 화면</span></button>
          </div>
        </footer>
      </div>
    </div>
  );
}
