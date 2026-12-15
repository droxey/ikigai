import { useState, useEffect, useRef } from "react";

// RAW is the contents of ikigai.json. Do not edit anything else in this file.
const RAW = __IKIGAI_JSON__;
const META = RAW.meta;
const C = {
  love: "#E85D75", good: "#F2A93B", paid: "#3B82F6", need: "#10B981",
  passion: "#F28C50", mission: "#5EEAD4", profession: "#A78BFA", vocation: "#60A5FA",
  ikigai: "#FBBF24", bg: "#0F0F14", text: "#E8E6E1", muted: "#8A8780", card: "#1A1A22",
};
const MONO = "'JetBrains Mono', ui-monospace, monospace";
const DISPLAY = "'Space Grotesk', 'Inter', sans-serif";
const FONTS_HREF = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700;800&display=swap";
const CAPS = { textTransform: "uppercase" };

// [panel label, emoji, pill label, phrase used in "Where … meets …"]
const QUADS = {
  love: ["What I love", "❤️‍🔥", "Love", "what I love"],
  good: ["What I'm good at", "🔧", "Good at", "what I'm good at"],
  paid: ["What I can be paid for", "💰", "Paid for", "what I can be paid for"],
  need: ["What the world needs", "🌍", "Needs", "what the world needs"],
};
const DATA = Object.fromEntries(Object.entries(QUADS).map(([k, [label, emoji, short, phrase]]) =>
  [k, { label, emoji, short, phrase, color: C[k], items: RAW.quadrants[k] }]));
const INTER = [
  ["passion", "Passion", "🔥", ["love", "good"]], ["mission", "Mission", "🌊", ["love", "need"]],
  ["profession", "Profession", "💎", ["good", "paid"]], ["vocation", "Vocation", "🎯", ["paid", "need"]],
];
const INTERSECTIONS = INTER.map(([key, label, emoji, between]) => ({
  key, label, emoji, between, color: C[key],
  insight: RAW.intersections[key].insight,
  evidence: RAW.intersections[key].evidence.join(" • "),
}));
const IKIGAI = RAW.ikigai;

// ==================== COMPONENTS ====================

// Decorative mirror of the pills (which carry keyboard and screen-reader access).
function Diagram({ active, select }) {
  const S = 420, cx = S / 2, r = 110, disc = 28;
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const measure = () => setScale(el.getBoundingClientRect().width / S || 1);
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const fs = base => Math.max(base, 10.2 / scale); // never below 10px on screen

  const off = { love: { x: -52, y: -52 }, good: { x: 52, y: -52 }, paid: { x: 52, y: 52 }, need: { x: -52, y: 52 } };
  // Intersection labels sit in their own lens, clear of the center disc.
  const lens = {
    passion: { x: cx, y: cx - 52, anchor: "middle" },
    vocation: { x: cx, y: cx + 52, anchor: "middle" },
    mission: { x: cx - disc - 8, y: cx, anchor: "end" },
    profession: { x: cx + disc + 8, y: cx, anchor: "start" },
  };

  return (
    <svg ref={ref} viewBox={`0 0 ${S} ${S}`} aria-hidden="true" focusable="false"
      style={{ width: "100%", maxWidth: S, margin: "0 auto", display: "block" }}>
      <defs>
        {Object.entries(DATA).map(([k, d]) => (
          <radialGradient key={k} id={`g-${k}`}>
            <stop offset="0%" stopColor={d.color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={d.color} stopOpacity="0.08" />
          </radialGradient>
        ))}
        <radialGradient id="g-ctr"><stop offset="0%" stopColor={C.ikigai} stopOpacity="0.9" /><stop offset="100%" stopColor={C.ikigai} stopOpacity="0.2" /></radialGradient>
        <filter id="gl"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {Object.entries(DATA).map(([k, d]) => {
        const o = off[k], a = active === k;
        return (<g key={k} onClick={() => select(k)} style={{ cursor: "pointer" }}>
          <circle cx={cx + o.x} cy={cx + o.y} r={r} fill={`url(#g-${k})`} stroke={d.color} strokeWidth={a ? 2.5 : 1} strokeOpacity={a ? 1 : 0.4} filter={a ? "url(#gl)" : undefined} />
          <text x={cx + o.x * 2.2} y={cx + o.y * 2.2} fill={d.color} fontSize={fs(11)} fontWeight="700" textAnchor="middle" dominantBaseline="middle" style={{ fontFamily: MONO, letterSpacing: "0.05em", ...CAPS }}>{d.emoji} {d.short}</text>
        </g>);
      })}
      {INTERSECTIONS.map(i => {
        const L = lens[i.key], a = active === i.key;
        return (<g key={i.key} onClick={() => select(i.key)} style={{ cursor: "pointer" }}>
          <text x={L.x} y={L.y} fill={i.color} fontSize={fs(10.5)} fontWeight="700" textAnchor={L.anchor} dominantBaseline="middle" style={{ fontFamily: MONO, letterSpacing: "0.06em", ...CAPS }} opacity={a ? 1 : 0.8}>{i.label}</text>
        </g>);
      })}
      <g onClick={() => select("ikigai")} style={{ cursor: "pointer" }}>
        <circle cx={cx} cy={cx} r={disc} fill="url(#g-ctr)" filter="url(#gl)" />
        <text x={cx} y={cx} fill="#0F0F14" fontSize={fs(10)} fontWeight="800" textAnchor="middle" dominantBaseline="middle" style={{ fontFamily: MONO, ...CAPS }}>Ikigai</text>
      </g>
    </svg>
  );
}

const eyebrow = color => ({ fontSize: 11, fontWeight: 700, color, fontFamily: MONO, letterSpacing: "0.12em", marginBottom: 4, ...CAPS });
const subhead = { fontSize: 12, color: C.muted, marginBottom: 16, lineHeight: 1.5 };
const sectionHead = { fontSize: 11, fontWeight: 700, color: C.muted, fontFamily: MONO, letterSpacing: "0.1em", marginBottom: 10, ...CAPS };

function Panel({ section }) {
  if (section === "ikigai") {
    return (<div style={{ padding: "24px", animation: "fi 0.3s ease" }}>
      <div style={eyebrow(C.ikigai)}>Where it all meets</div>
      <h2 style={{ fontSize: 26, fontWeight: 700, fontFamily: DISPLAY, color: C.text, marginBottom: 8, lineHeight: 1.1 }}>{IKIGAI.niche}</h2>
      <p style={{ fontSize: 15, color: C.ikigai, fontWeight: 600, marginBottom: 16, fontStyle: "italic", lineHeight: 1.5 }}>"{IKIGAI.tagline}"</p>
      <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7, marginBottom: 20, opacity: 0.9 }}>{IKIGAI.description}</p>
      <h3 style={sectionHead}>Why it works</h3>
      {IKIGAI.factors.map((f, i) => (
        <div key={i} style={{ fontSize: 13, color: C.text, opacity: 0.85, padding: "8px 12px", marginBottom: 6, background: "rgba(251,191,36,0.06)", borderLeft: `2px solid ${C.ikigai}`, borderRadius: "0 6px 6px 0", lineHeight: 1.5 }}>{f}</div>
      ))}
    </div>);
  }

  const inter = INTERSECTIONS.find(i => i.key === section);
  if (inter) {
    const [a, b] = inter.between.map(k => DATA[k].phrase);
    return (<div style={{ padding: "24px", animation: "fi 0.3s ease" }}>
      <h2 style={eyebrow(inter.color)}>{inter.emoji} {inter.label}</h2>
      <div style={subhead}>Where {a} meets {b}</div>
      <p style={{ fontSize: 14, color: C.text, lineHeight: 1.8, padding: "16px", background: `${inter.color}14`, borderRadius: 8, borderLeft: `3px solid ${inter.color}`, marginBottom: 16 }}>{inter.insight}</p>
      <h3 style={sectionHead}>Where this shows up</h3>
      <div style={{ fontSize: 12, color: C.text, opacity: 0.8, lineHeight: 1.6, padding: "12px", background: `${inter.color}0A`, borderRadius: 6 }}>{inter.evidence}</div>
    </div>);
  }

  const d = DATA[section];
  return (<div style={{ padding: "24px", animation: "fi 0.3s ease" }}>
    <h2 style={eyebrow(d.color)}>{d.emoji} {d.label}</h2>
    <div style={subhead}>{d.items.length} things, each with a real example</div>
    {d.items.map((item, i) => (
      <div key={i} style={{ marginBottom: 10, padding: "10px 14px", background: `${d.color}0D`, borderRadius: 6, borderLeft: `2px solid ${d.color}40` }}>
        <div style={{ fontSize: 14, color: C.text, lineHeight: 1.5, marginBottom: 4 }}>
          <span style={{ color: d.color, fontWeight: 600, marginRight: 8, fontFamily: MONO, fontSize: 11 }}>{String(i + 1).padStart(2, "0")}</span>{item.t}
        </div>
        <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5, paddingLeft: 28 }}>{item.e}</div>
      </div>
    ))}
  </div>);
}

function Pill({ id, emoji, label, color, active, select }) {
  const on = active === id;
  return (
    <button type="button" aria-pressed={on} onClick={() => select(id)}
      style={{ background: on ? color + "22" : "transparent", border: `1px solid ${on ? color : "#3a3a44"}`, color: on ? color : C.muted, padding: "12px 16px", minHeight: 44, borderRadius: 22, fontSize: 12, fontWeight: 700, fontFamily: MONO, cursor: "pointer", transition: "all 0.2s", letterSpacing: "0.05em", ...CAPS }}>
      {emoji} {label}
    </button>
  );
}

export default function Ikigai() {
  const [active, setActive] = useState("ikigai");
  const panelRef = useRef(null);
  const userPicked = useRef(false);

  // Fonts load from <head> once (the compiled HTML ships the same <link>).
  useEffect(() => {
    document.title = `${META.name} · ${IKIGAI.niche}`;
    if (document.getElementById("ikigai-fonts")) return;
    const l = document.createElement("link");
    l.id = "ikigai-fonts"; l.rel = "stylesheet"; l.href = FONTS_HREF;
    document.head.appendChild(l);
  }, []);

  // Bring the panel into view when a selection would otherwise change it off-screen.
  useEffect(() => {
    if (!userPicked.current || !panelRef.current) return;
    const top = panelRef.current.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.5) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      panelRef.current.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, [active]);

  const select = id => { userPicked.current = true; setActive(id); }; // never toggles off

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Inter', -apple-system, sans-serif", overflow: "auto" }}>
      <style>{`
        @keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
        *{box-sizing:border-box;margin:0;padding:0}
        button:focus-visible{outline:2px solid ${C.ikigai};outline-offset:2px}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#333;border-radius:3px}
      `}</style>

      <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px 48px" }}>
        <header style={{ textAlign: "center", marginBottom: 8 }}>
          <div data-eyebrow style={{ fontSize: 11, fontWeight: 700, color: C.muted, fontFamily: MONO, letterSpacing: "0.2em", marginBottom: 8, ...CAPS }}>{META.name} · My ikigai</div>
          <h1 style={{ fontSize: 36, fontWeight: 700, fontFamily: DISPLAY, letterSpacing: "-0.01em", background: `linear-gradient(135deg,${C.love},${C.good},${C.need},${C.paid})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 8, lineHeight: 1.1 }}>
            {IKIGAI.niche}
          </h1>
          <div style={{ fontSize: 14, color: C.muted, maxWidth: 560, margin: "0 auto", lineHeight: 1.5 }}>{META.roles}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 14, flexWrap: "wrap" }}>
            {META.stats.map(([n, l], i) => (
              <div key={i} data-stat style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ikigai, fontFamily: MONO }}>{n}</div>
                <div style={{ fontSize: 11, color: C.muted, fontFamily: MONO, letterSpacing: "0.05em" }}>{l}</div>
              </div>
            ))}
          </div>
        </header>

        <div style={{ margin: "16px auto", maxWidth: 420 }}>
          <Diagram active={active} select={select} />
        </div>

        <nav aria-label="Ikigai sections" style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 16 }}>
          {Object.entries(DATA).map(([k, d]) => <Pill key={k} id={k} emoji={d.emoji} label={d.short} color={d.color} active={active} select={select} />)}
          {INTERSECTIONS.map(i => <Pill key={i.key} id={i.key} emoji={i.emoji} label={i.label} color={i.color} active={active} select={select} />)}
          <Pill id="ikigai" emoji="⭐" label="Ikigai" color={C.ikigai} active={active} select={select} />
        </nav>

        <section ref={panelRef} aria-live="polite" style={{ background: C.card, borderRadius: 12, border: "1px solid #2a2a35", minHeight: 200, overflow: "hidden", scrollMarginTop: 16 }}>
          <Panel section={active} />
        </section>
      </main>
    </div>
  );
}
