import { useState, useEffect, useRef } from "react";

// RAW is the contents of ikigai.json. Do not edit anything else in this file.
const RAW = {
  "meta": {
    "name": "Dani Roxberry",
    "roles": "Professor · CTO · Patent Holder · Hardware Hacker · AI Whisperer · Educator · Dog Parent · Massachusetts",
    "stats": [
      [
        "22+",
        "years shipping"
      ],
      [
        "7",
        "years teaching"
      ]
    ]
  },
  "quadrants": {
    "love": [
      {
        "t": "Teaching & mentoring students hands-on",
        "e": "7 years at Dominican, 90 NPS at Make School, open-source curriculum at @Tech-at-DU, reveal-md lesson plans with emoji-prefixed agendas"
      },
      {
        "t": "Building distributed infrastructure from scratch",
        "e": "4-node Docker Swarm across Chicago/Seattle/LA/NY + France watchdog, CapRover portal, Prometheus/Grafana/Loki observability, Cloudflare tunnels, restic→Backblaze B2 backups, Uptime Kuma + Gatus external monitoring"
      },
      {
        "t": "Hardware tinkering — ESP32, XIAO nRF52, ZimaBoard, Ender 3",
        "e": "BumpBand firmware prototyping (BLE+NFC hybrid), droxeybot 3D printer, Arduino experiments, physical hardware lab at Make School"
      },
      {
        "t": "AI agent systems — deploying, securing, orchestrating",
        "e": "OpenClaw security-maximal deployment (Squid egress proxy, Docker sandboxing, capability dropping, DM pairing codes), Ansible monitoring roles (875 lines), AgentAdventure skill (AI agents as WorkAdventure avatars)"
      },
      {
        "t": "Prompt engineering & shaping LLM behavior",
        "e": "Created PRISM v2.2 methodology (24K char system prompt), token optimization research (38% reduction), progressive autonomy strategies from Anthropic research"
      },
      {
        "t": "Organizing hackathons & building virtual worlds",
        "e": "Week-long hackathons via Tech at DU, WorkAdventure + LiveKit for 50 concurrent users (migrated from Jitsi — 3 deployment versions, each more hardened), custom pixel-art icons, CapRover one-click apps"
      },
      {
        "t": "Open source tooling & DevOps automation",
        "e": "Personal repos: awesome-teachcode (17★), droxeybot (10★), muteme (5★), goslackit (5★), captools (4★), litebrite (4★), docsify-course (4★), spacepretzel (3★). Teaching repos at @Tech-at-DU: ACS-4220-AI-Engineering, ACS-3230-Capture-the-Flag, ACS-3320-Web-Design, ACS-2330-Responsive-Web-Design, d3-tutorial, React-Express-Tutorial, js-practice"
      },
      {
        "t": "Tarot, astrology & spiritual practice",
        "e": "Daily draws with natal chart integration (Sag↑ Cancer☉ Scorpio☽), past/present/future spreads, deep 1st house stellium analysis"
      },
      {
        "t": "Craft cocktails & home cooking",
        "e": "Dark espresso martini reverse-engineered from a favorite local restaurant, Licor 43 Chocolate variant optimization, Ninja Combi kitchen experiments"
      },
      {
        "t": "Dreaming about the Caribbean",
        "e": "Exploring what it takes to work remotely from the islands — Starlink, travel routers, residency programs, and honest conversations about whether it's realistic"
      },
      {
        "t": "Gaming, puzzles & playful tech",
        "e": "Pokémon GO daily player (built a complete 2026 search filter cheat sheet), Word Jumble solver, WorkAdventure 16-bit virtual spaces for gamified student engagement"
      },
      {
        "t": "Lifestyle exploration & human connection",
        "e": "BumpBand born from 'tech that works at the pool — no phone required', a belief that technology should connect people face-to-face, not isolate them behind screens"
      },
      {
        "t": "macOS power-user automation",
        "e": "Hazel developer — binary plist predicate debugging, complex file organization rule systems"
      },
      {
        "t": "Dog parent & settling into a new home in Massachusetts",
        "e": "Moved from the Bay Area to Massachusetts with my pup, and still making the new place feel like home"
      },
      {
        "t": "Optimizing tools to their absolute limit",
        "e": "Claude Code: 5-layer CLAUDE.md architecture, modular rules/skills/hooks, progressive autonomy tiers, allowedTools config. Hazel: binary plist debugging. Grain: built a Go CLI exporter. reveal-md + Docsify for teaching. Warp terminal themes."
      }
    ],
    "good": [
      {
        "t": "22+ years full-stack engineering across 10+ languages",
        "e": "Python, Go, C#, PHP, Django, .NET, React, Node, Bash — UC Berkeley grad, CTO at FrameBuzz, Lead Technology Officer at Make School, Lecturer at Dominican University"
      },
      {
        "t": "Docker Swarm architecture & container orchestration",
        "e": "4×8GB nodes with placement constraints, overlay networking, CapRover app deployments, volume management, service health checks"
      },
      {
        "t": "Security auditing & defense-in-depth hardening",
        "e": "25-finding Go audit (grain-exporter: 54 test functions, 1240 lines of test code), OpenClaw hardening (capability dropping, Squid egress proxy, sandbox isolation), WorkAdventure security scan"
      },
      {
        "t": "Full-stack observability engineering",
        "e": "Prometheus + Grafana + Loki deployment, Promtail per node, node_exporter + cAdvisor, 7 alert rules, firewall-restricted endpoints, restic→B2 backups, Uptime Kuma from France as external canary, Gatus public status page"
      },
      {
        "t": "Hardware prototyping — firmware to product design",
        "e": "BumpBand: XIAO nRF52840 + BLE 5.0 + NFC hybrid, accelerometer bump detection, magnetic pogo-pin charging, 3 SKU tiers ($49/$79/$89), resort partnership channel strategy"
      },
      {
        "t": "Translating complex tech into teachable curriculum",
        "e": "Docker/DevOps (Bash→containers→compose→swarm), Go (types→templates→files→MakeUtility), Web Security (social eng→server vulns→crypto→CTF), Advanced Web Patterns (WebSockets, payment gateways, serverless), Python data structures (linked lists, merge sort, prefix trees, AVL trees) — all with reveal-md slides and Docsify course sites"
      },
      {
        "t": "Patent-holder & product inventor",
        "e": "Live streaming patent via FrameBuzz — predicted interaction patterns that became standard on Facebook Live, Twitch, and YouTube"
      },
      {
        "t": "AI toolchain mastery — from prompts to agents",
        "e": "PRISM methodology (example-driven > adjective-driven), Claude Code 5-layer config architecture, progressive autonomy tiers, OpenClaw skill development, AI avatar pipeline design"
      },
      {
        "t": "Curriculum-as-product design",
        "e": "FieldOps Django job simulator (8 tickets, PR-based grading, Skool platform), backlog modeled after how real engineering teams work, $997 cohort pricing model"
      },
      {
        "t": "Resume writing & interview system design",
        "e": "Created 12-question scored interview rubrics with make-or-break analysis, rewrote resumes that reposition careers for new roles, candidate strength/risk assessment frameworks"
      },
      {
        "t": "Resourceful with money and tools",
        "e": "Budget-conscious RackNerd VPS hosting (waits for sales), eBay selling (iPad Air M2 bundle with custom listing graphics), Apple ecosystem power user (MacBook Pro M5, tracks AAPL stock), .coach domain research for personal brand"
      },
      {
        "t": "Writing voice that actually engages",
        "e": "'Ship all the things!' energy, coach-like directness, emoji headers, active verbs, curiosity-driven vibe — consistently across 7 years of course materials and GitHub READMEs"
      }
    ],
    "paid": [
      {
        "t": "CS Professor — Dominican University of California",
        "e": "Applied Computer Science bachelor's program (being closed), 7 years of accumulated content: lectures, live coding demos, transcripts, GitHub repos, Google Slides"
      },
      {
        "t": "CTO — technical leadership & architecture",
        "e": "22+ years shipping production systems, distributed infrastructure design, team technical direction, patent portfolio"
      },
      {
        "t": "Online courses from 7 years of teaching content",
        "e": "AI avatar pipeline (ElevenLabs voice + HeyGen/MuseTalk video), RAG over transcripts for interactive tutoring, Teachable/Podia distribution, $130-270/mo tooling → break-even at 5-10 sales"
      },
      {
        "t": "SaaS: Team Vault (developer knowledge management)",
        "e": "5-capability bundle: web capture + markdown conversion + GitHub integration + prompt injection firewall + MCP gateway. Market at intersection of $6.4B dev tools + $13.7B knowledge mgmt + $7B AI agent infra"
      },
      {
        "t": "Hardware: BumpBand (waterproof contact exchange)",
        "e": "~$25 BOM, 3 SKU tiers, resort/event partnership channel, NFC fallback for non-owners, companion app for contact management — 'people I've met' timeline"
      },
      {
        "t": "FieldOps job simulator cohorts on Skool",
        "e": "Django + HTMX curriculum, PR-based grading, $997-1,497/cohort × 8-15 students = $48K-$132K/yr. Hybrid model: cohort fee + $99/mo alumni access"
      },
      {
        "t": "Infrastructure consulting (Docker/DevOps/monitoring)",
        "e": "CapRover deployment expertise, full observability stack design, security hardening, backup orchestration — tools and patterns I use daily in my own infrastructure"
      },
      {
        "t": "AI agent deployment & security services",
        "e": "OpenClaw defense-in-depth patterns, security audit methodology (25-finding audits), sandbox isolation, egress filtering, DM pairing code systems"
      },
      {
        "t": "Patent licensing — live streaming technology",
        "e": "Predicted live streaming interaction patterns in 2014 before Facebook Live, Twitch interactive, and YouTube existed in current form"
      },
      {
        "t": "Prompt engineering consulting",
        "e": "PRISM methodology, token optimization (38% reduction with maintained accuracy), Claude Code configuration architecture, progressive autonomy design"
      },
      {
        "t": "Reselling & side income",
        "e": "eBay listings with custom product photography and graphics (iPad Air M2 bundle), Apple ecosystem buy/sell/trade, budget-optimized infrastructure ($3/mo B2 backups, $25/yr VPS nodes)"
      },
      {
        "t": "Technical interview design & hiring consultation",
        "e": "Scored rubrics with make-or-break analysis, LinkedIn/resume deep-dive methodology, candidate risk assessment, role-specific question banks"
      }
    ],
    "need": [
      {
        "t": "Practical CS education that ships real products",
        "e": "My courses end with deployed apps, not toy projects. Docker course capstone: 'Dockerize a codebase and deploy on your own server.' CTF challenges, not multiple choice."
      },
      {
        "t": "Safe, self-hosted AI agent infrastructure patterns",
        "e": "OpenClaw's security posture is terrible by default. My defense-in-depth deployment guide fills a gap nobody else is documenting — and the open-source world needs it."
      },
      {
        "t": "Developer knowledge management for AI-native teams",
        "e": "No product bundles capture + conversion + security + MCP gateway. Teams are duct-taping Karakeep + Firecrawl + custom scripts. Team Vault solves this."
      },
      {
        "t": "Hardware that creates human connection without screens",
        "e": "BumpBand: two people at a pool, no phones, bump wrists, contacts exchanged. Technology that facilitates face-to-face connection instead of replacing it."
      },
      {
        "t": "Accessible DevOps education beyond Big Tech gatekeeping",
        "e": "My Docker course teaches students to deploy on $25/yr VPS instances, not $500/mo AWS setups. RackNerd + CapRover = production infrastructure any student can afford."
      },
      {
        "t": "Secure-by-default deployment templates for open source",
        "e": "My CapRover one-click apps include security hardening, credential rotation, firewall rules, health checks. Most community templates ship with default passwords and open ports."
      },
      {
        "t": "Educators monetizing content without platform dependency",
        "e": "University closing my program? My 7 years of content becomes MY asset via AI avatars + online courses. A model other professors need but don't know exists."
      },
      {
        "t": "Bridging tutorials and production systems",
        "e": "The gap between 'Hello World Docker' and 'distributed Swarm with observability' is enormous. My curriculum walks students across that gap with real infrastructure."
      },
      {
        "t": "AI tool optimization that's actually documented",
        "e": "My PRISM methodology, Claude Code config architecture, token efficiency research — this is knowledge most power users develop privately but never share."
      },
      {
        "t": "Hiring processes that assess real capability",
        "e": "My rubrics measure real work, not keyword bingo. FieldOps grades junior engineers on real pull requests (authorization, operational readiness, PR hygiene), and my Web Security course ends with CTF challenges and a reflection interview, not a multiple-choice exam."
      }
    ]
  },
  "intersections": {
    "passion": {
      "insight": "I genuinely enjoy building things and then figuring out how to teach others to build them too. Whether it's deploying infrastructure, tinkering with hardware, or dialing in a cocktail recipe — I tend to approach everything with the same curiosity and care. I just like understanding how things work, and I get a lot of satisfaction from sharing what I learn.",
      "evidence": [
        "WorkAdventure LiveKit migration (Jitsi→LiveKit, 3 versions, each more hardened)",
        "PRISM v2.2 evolved through 5+ iterations",
        "BumpBand architecture refined from ESP32 to XIAO nRF52840",
        "Espresso martini: 3 recipe iterations",
        "grain-exporter: 54 test functions across 2 security audits",
        "Hazel rules: debugged binary plist predicates to fix file sorting logic"
      ]
    },
    "mission": {
      "insight": "I care a lot about making technology feel human and approachable. My hackathons put students in a video game world to code together. BumpBand tries to replace phone fumbling with a simple wrist bump. My courses anchor every topic to a destination project so students can see where they're headed. I think the best technology brings people together rather than isolating them.",
      "evidence": [
        "'Ship all the things!' teaching philosophy",
        "WorkAdventure: '16-bit virtual space to hold student interest longer'",
        "BumpBand: 'tech that works at the pool — no phone required'",
        "Course design: 'every topic links to the final project so you can see where you're headed'"
      ]
    },
    "profession": {
      "insight": "I've been lucky enough to work across a lot of domains — architecting infrastructure, auditing codebases, prototyping hardware, writing curriculum, building interview systems. Most people specialize, and I respect that. I just happened to go wide and deep, and I'm grateful the dots connected. I try to bring that breadth to everything I build and teach.",
      "evidence": [
        "UC Berkeley → FrameBuzz (CTO) → Make School (Lead Technology Officer) → Dominican (7 years)",
        "Top personal repos: awesome-teachcode (17★), droxeybot (10★), muteme, goslackit, captools",
        "Tech-at-DU curriculum: ACS-4220-AI-Engineering, ACS-3230-Capture-the-Flag, ACS-3320-Web-Design, ACS-2330-Responsive-Web-Design, d3-tutorial"
      ]
    },
    "vocation": {
      "insight": "The projects I'm most excited about come from problems I've actually experienced. Team Vault started because I kept struggling to save web content for my repos. BumpBand came from wanting a simpler way to exchange contacts in person. FieldOps grew out of watching students struggle with the gap between tutorials and real work. I'm not sure any of these will be huge — but they're honest attempts to solve real problems I care about.",
      "evidence": [
        "Team Vault: 'I have trouble saving all the interesting stuff I find for my project repositories'",
        "BumpBand: born from wanting simpler contact exchange in person",
        "FieldOps: 'Students will burn Week 0-1 on boilerplate'",
        "Online courses: 'My university is closing my program. I have 7 years of content.'",
        "grain-exporter: needed to bulk-download meeting recordings, so I built the tool"
      ]
    }
  },
  "ikigai": {
    "niche": "The Builder-Teacher",
    "tagline": "I build production systems, harden them, teach others to ship their own — and maybe someday do it from somewhere warm.",
    "description": "I've spent 22+ years building things and 7 of those years teaching others to build things too. Somewhere along the way, I picked up hardware prototyping, infrastructure, AI tooling, and a deep love for making complex topics approachable. I try to build real things, teach from experience, and share what I learn openly. I'm still figuring a lot of it out — but I think the combination of making and teaching is where I'm happiest and most useful.",
    "factors": [
      "I've been fortunate to work across hardware, software, infrastructure, education, AI, and prompt engineering",
      "22 years of shipping code and 7 years of teaching it gave me a library of content I'm still learning how to share effectively",
      "I prototype at the edges (BumpBand, OpenClaw agents, AI avatars) and teach from the center (Docker, Go, Security, Django)",
      "I spend a lot of time thinking about how to get the most out of AI tools — PRISM, Claude Code configs, token optimization",
      "Distributed infrastructure + remote curriculum + Caribbean daydreams = slowly building toward location independence",
      "Every product I'm exploring comes from a problem I've actually experienced firsthand",
      "I try to write the way I talk — direct, encouraging, and focused on getting things shipped",
      "I enjoy wearing a lot of hats — building starter apps, deploying infrastructure, designing curriculum, and helping people prepare for interviews"
    ]
  }
};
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
