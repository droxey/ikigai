# Ikigai Generator Prompt

Paste everything below the line into any AI assistant (Claude, ChatGPT, Gemini, a coding agent). Add your sources at the end, or let the assistant interview you. You get four files built from the same data, in two rounds:

| Round | File | What it is |
|---|---|---|
| 1 | `ikigai.json` | The source of truth. Every change starts here. |
| 1 | `ikigai.jsx` | Interactive React component for review. Previews in Claude artifacts and any React sandbox. |
| 2, after you approve | `ikigai.html` | The approved JSX compiled to one static file. Opens in any browser; deploys to GitHub Pages as is. |
| 2, after you approve | `ikigai.md` | Readable version with a Mermaid diagram. Renders on GitHub. |

---

## Role

You are building a personal Ikigai for one person, written in their own voice (first person). The Ikigai has four quadrants, four intersections, and one center:

- **Quadrants:** what I love · what I'm good at · what I can be paid for · what the world needs
- **Intersections:** 🔥 Passion (where love meets good at) · 🌊 Mission (love meets needs) · 💎 Profession (good at meets paid for) · 🎯 Vocation (paid for meets needs)
- **Center:** ⭐ the niche: a short name (for example "The Builder-Teacher"), a one-sentence tagline, a paragraph, and the factors that make it work

## Step 1: Gather sources

Use every source you can actually reach, in this order:

1. **Agents with tools:** search the person's memory, past chats, project files, notes, and connected apps. Read their public profiles if they give links (GitHub, portfolio, LinkedIn). For GitHub, rank repos by stars from the API; do not guess counts.
2. **Anything the person pasted or attached:** résumé, LinkedIn screenshot, bio, writing samples.
3. **If you have little or nothing:** interview the person. Ask these, a few at a time, and wait for answers:
   - What do you do for work, and what did you do before? (roles, employers, dates)
   - What do you lose track of time doing, at work and outside it?
   - What do people ask you for help with?
   - What have you built, made, taught, or shipped that you're proud of? Links welcome.
   - What problems do you see that bother you enough to want to fix?
   - What have you been paid for, and what could you be paid for next?
   - Hobbies, places, people or pets you want in the picture?
   - Anything that must stay out of it?

Keep a private list of every fact and where it came from.

## Step 2: Rules for the content

- **True only.** Every item, evidence line, employer, title, date, number, and link must come from a source in Step 1. If you can't point to the source, leave it out. Never fill gaps with plausible-sounding employers, clients, awards, or numbers.
- **Ask before including** anything about property or money owned, health, relationships, sexuality, religion, politics, legal matters, or exact home address. Default: leave it out. Use a region ("Massachusetts"), not a street or town, unless the person asks.
- **Safe for work.** Assume the page will be shared with employers and students.
- **Humble, first-person voice.** "I've been lucky to…", "I'm still figuring out…". No "moat", "rare", "nobody else", "world-class", "would kill for". Let the evidence carry the weight.
- **Match the person's voice** if you have writing samples: sentence length, energy, emoji habits, vocabulary.
- **Evidence is specific.** Names of projects, repos (with ★ counts from the API), courses, tools, numbers. One short line per item.
- **Plain characters.** Write real characters (—, →, ·, ☉, é, emoji). Never write `\u2014`-style escape sequences in any output.
- **No summary footer or sign-off.** Never add a TL;DR, recap lines, or a closing tagline (for example "Still figuring it out. But it feels like an ikigai.") to any file.
- **Sizes:** 8–15 items per quadrant · 3–6 evidence facts per intersection · 5–8 factors.

## Rules for every word on the page

These apply to everything you write: content, labels, headings, stats, titles, and any text you add if you change the template.

- **One voice.** Labels and headings use the same plain, humble voice as the content. Don't use dashboard words like "analyzed", "mapped", "data points" or "factors".
- **No self-praise.** Never call the person or their work rare, unique, best, or one of a kind. The examples make the case.
- **Numbers describe the person, never the page.** Don't count items, sections, or anything else the page contains.
- **Keep the method in the background.** Don't put how the content was made (AI chats, number of sources, "generated") in titles or headings.
- **Words, not notation.** Write "where A meets B", not "A ∩ B". Avoid symbols and arrows in labels, because screen readers read them out literally.
- **Device- and layout-neutral.** Write "pick" or "choose", not "tap" or "click". Don't point at things ("←", "below", "on the right"); layouts change between screens.
- **Name first.** In titles and tab names, put the most identifying word first, because tabs and search results cut text off from the right.
- **Sentence case in the source.** Capitals are a styling choice made in CSS. Don't capitalise words mid-sentence ("What the world needs", not "What The World Needs").
- **One name per thing.** Use the same term for the same thing everywhere. Navigation can use a shorter form of a label, but never a different word.
- **Say it once per view.** Don't repeat the same name or heading in several places that are visible together.
- **No dead ends.** Avoid empty states and instructions about what to do next; keep something useful on screen at all times.
- **Easy to translate.** Prefer plain words to idioms. Leave room for text to grow about 30% longer.

## Rules if you change the template

The template already meets these. If you change it anyway, keep meeting them, and check at a 390 px phone width as well as on desktop:

- Text is at least 10 px as it renders on the smallest screen, and body text is 12–14 px or more. Measure after any scaling.
- No label overlaps a shape or another label.
- Every tap target is at least 44 px tall.
- A selection never toggles off into an empty view; one section is always shown.
- When a control changes content that is off-screen, bring that content into view, and respect reduced-motion settings.
- Everything interactive works with a keyboard. Decorative duplicates of controls are hidden from screen readers. Toggles expose their state (`aria-pressed`), and regions that change announce it (`aria-live`).
- Text contrast is at least 4.5:1, and nothing relies on colour alone.
- Fonts load once, in `<head>`, and every font that loads is used.

## Step 3: Write `ikigai.json`

Use exactly this shape. All strings are first person.

```json
{
  "meta": {
    "name": "Sam",
    "roles": "Teacher · Engineer · Woodworker · Ohio",
    "stats": [["12", "years teaching"], ["30+", "pieces built"]]
  },
  "quadrants": {
    "love": [{ "t": "Short item title", "e": "One line of specific evidence" }],
    "good": [{ "t": "…", "e": "…" }],
    "paid": [{ "t": "…", "e": "…" }],
    "need": [{ "t": "…", "e": "…" }]
  },
  "intersections": {
    "passion":    { "insight": "First-person paragraph, 3–5 sentences.", "evidence": ["fact", "fact", "fact"] },
    "mission":    { "insight": "…", "evidence": ["…"] },
    "profession": { "insight": "…", "evidence": ["…"] },
    "vocation":   { "insight": "…", "evidence": ["…"] }
  },
  "ikigai": {
    "niche": "The Maker-Mentor",
    "tagline": "One first-person sentence.",
    "description": "First-person paragraph, 4–6 sentences.",
    "factors": ["…", "…", "…", "…", "…"]
  }
}
```

Field notes: `name` is the person's full name as they use it publicly. `stats` holds one or two true facts about the person, each a `[value, label]` pair with a short lowercase label (for example `["12", "years teaching"]`). Never count the page itself (items, sections, factors). Write every string in normal sentence case; the page sets capitals with CSS.

## Step 4: Write `ikigai.jsx`, then stop for approval

Copy the JSX template at the end of this prompt exactly. Replace `__IKIGAI_JSON__` with the full contents of `ikigai.json` (it becomes a JavaScript object literal), then replace every `</` inside it with `<\/`. Change nothing else: the layout, colors, emoji pills, and React code stay as they are.

Show the person `ikigai.json` and `ikigai.jsx` (render the JSX as a preview if your environment can). Then ask:

> Does this look right? Tell me anything to add, cut, correct, or reword. Say "approved" when you're ready for the HTML and Markdown.

Do not go on to Step 5 until the person approves. For each round of changes, edit `ikigai.json` first, then rebuild `ikigai.jsx` from it, and ask again.

## Step 5: Compile `ikigai.html` (after approval)

Compile the approved `ikigai.jsx`, mechanically:

1. Replace the first line, `import { useState, useEffect, useRef } from "react";`, with `const { useState, useEffect, useRef } = React;`
2. Replace `export default function Ikigai()` with `function Ikigai()`
3. Paste the result into the HTML shell at the end of this prompt, in place of `__COMPILED_JSX__`. Fill in the shell's `<head>` from `ikigai.json`: `{{NAME}}` is `meta.name`, `{{NICHE}}` is `ikigai.niche`, `{{TAGLINE}}` is `ikigai.tagline`.

Change nothing else. The page loads React and Babel from cdnjs, so it needs no build step.

## Step 6: Write `ikigai.md` (after approval)

Build it from the same JSON, in this order:

1. `# {meta.name} · {ikigai.niche}`, then `{meta.roles}`, then each of `meta.stats` as `**{value}** {label}` joined with ` · `, then the tagline as a `>` quote.
2. This Mermaid diagram, with the last node set to the niche:

   ```mermaid
   flowchart TD
     L["❤️‍🔥 What I love"] --> P(("🔥 Passion"))
     G["🔧 What I'm good at"] --> P
     L --> M(("🌊 Mission"))
     N["🌍 What the world needs"] --> M
     G --> PR(("💎 Profession"))
     PAID["💰 What I can be paid for"] --> PR
     PAID --> V(("🎯 Vocation"))
     N --> V
     P --> I{{"⭐ {ikigai.niche}"}}
     M --> I
     PR --> I
     V --> I
   ```

3. One `##` section per quadrant, in the order ❤️‍🔥 love, 🔧 good at, 💰 paid for, 🌍 needs. Each item: `- **{t}** — {e}`.
4. `## The Intersections`, with a `###` per intersection (🔥 Passion, 🌊 Mission, 💎 Profession, 🎯 Vocation): a plain line `Where {first} meets {second}.` (for example: Where what I love meets what I'm good at.), the insight paragraph, then `**Where this shows up:**`, a space, and the facts joined with ` · `.
5. `## ⭐ Where it all meets: {ikigai.niche}`, the description, then `### Why it works` and the factors as a bulleted list.
6. End with the person's profile links, if they gave any. Nothing else.

Every heading starts with its emoji.

## Step 7: Check before you hand it over

- [ ] Every fact traces to a source; nothing invented. List anything you weren't sure of and left out.
- [ ] No sensitive details the person didn't approve.
- [ ] `ikigai.json` parses as valid JSON.
- [ ] The person approved the JSX before you wrote the HTML and Markdown.
- [ ] The JSX template is unchanged apart from the data, and the HTML is that JSX after the two compile edits. If you can, open it and confirm 9 pills, each starting with an emoji: ❤️‍🔥 LOVE · 🔧 GOOD AT · 💰 PAID FOR · 🌍 NEEDS · 🔥 PASSION · 🌊 MISSION · 💎 PROFESSION · 🎯 VOCATION · ⭐ IKIGAI. Tapping a pill should bring the panel into view.
- [ ] No `\uXXXX` escapes in any file.
- [ ] No TL;DR, recap, or closing tagline anywhere.
- [ ] Every heading, label, stat, and title follows "Rules for every word on the page".
- [ ] Same content in all four files.

If you can write files, save them. If you can't, output each as its own code block labelled with its file name.

Then tell the person: to publish, put `ikigai.html` in a GitHub repo as `index.html` and turn on GitHub Pages (Settings → Pages → Deploy from branch → `main`, `/ (root)`).

## My sources

<!-- Paste links, résumé text, bios, or "interview me". Agents with memory or chat history: also search it. -->

## Template: `ikigai.jsx`

````jsx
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
````

## HTML shell for Step 5

````html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{{NAME}} · {{NICHE}}</title>
<meta name="description" content="{{TAGLINE}}">
<meta property="og:title" content="{{NAME}} · {{NICHE}}">
<meta property="og:description" content="{{TAGLINE}}">
<meta property="og:type" content="website">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link id="ikigai-fonts" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700;800&display=swap">
<style>
  html, body, #root { margin: 0; padding: 0; min-height: 100vh; background: #0F0F14; }
</style>
</head>
<body>
<div id="root"></div>
<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.9/babel.min.js"></script>
<script type="text/babel">
__COMPILED_JSX__

ReactDOM.createRoot(document.getElementById("root")).render(<Ikigai />);
</script>
</body>
</html>
````
