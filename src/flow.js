  /* Try Along flow: topic -> module cards -> lesson cards (no side panel) */
  const TA_COVERS = (function () {
    const P = (x, y, sh, k, sk, hr) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')"><path d="M-17 40v-10a17 17 0 0 1 17-17a17 17 0 0 1 17 17v10z" fill="' + (sh || "#ffd166") + '"/><circle cy="-2" r="10" fill="' + (sk || "#f4c9a1") + '"/><path d="M-10 -4a10 10 0 0 1 20 0q-10-7-20 0z" fill="' + (hr || "#2b2140") + '"/></g>';
    const L = (x, y, k) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')"><rect x="-26" y="-34" width="52" height="34" rx="4" fill="#fff"/><rect x="-22" y="-30" width="44" height="26" rx="2" fill="#141a33" opacity=".85"/><path d="M-32 0h64l-5 6h-54z" fill="#fff" opacity=".85"/></g>';
    const B = (x, y, w, h, ls) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff"/>' + ls.map((l, i) => '<rect x="' + (x + 12) + '" y="' + (y + 12 + i * 12) + '" width="' + l + '" height="5" rx="2.5" fill="#141a33" opacity=".35"/>').join("");
    const R = (x, y, k) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M0 -34v-8" stroke="#fff" stroke-width="3"/><circle cy="-45" r="4" fill="#ffd166"/><rect x="-22" y="-34" width="44" height="34" rx="10" fill="#fff"/><circle cx="-9" cy="-18" r="5" fill="#141a33"/><circle cx="9" cy="-18" r="5" fill="#141a33"/><rect x="-10" y="-8" width="20" height="4" rx="2" fill="#141a33" opacity=".5"/><rect x="-18" y="4" width="36" height="26" rx="8" fill="#fff" opacity=".85"/></g>';
    const D = (a, b, y) => '<rect x="' + a + '" y="' + y + '" width="' + (b - a) + '" height="5" rx="2.5" fill="#fff" opacity=".7"/>';
    const S = (x, y, r, c) => '<path d="M' + x + " " + (y - r) + "q0 " + r + " " + r + " " + r + "q-" + r + " 0 -" + r + " " + r + "q0-" + r + "-" + r + "-" + r + "q" + r + " 0 " + r + "-" + r + 'z" fill="' + (c || "#ffd166") + '"/>';
    const task = (x, y) => '<rect x="' + x + '" y="' + y + '" width="64" height="26" rx="8" fill="#fff"/><path d="M' + (x + 10) + " " + (y + 13) + 'l6 6 10-12" fill="none" stroke="#0c6b49" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="' + (x + 34) + '" y="' + (y + 10) + '" width="22" height="5" rx="2.5" fill="#141a33" opacity=".35"/><path d="M' + x + " " + (y + 13) + 'H290" stroke="#fff" stroke-opacity=".5" stroke-width="2.5"/>';
    const sc = [
      D(190, 390, 118) + P(250, 76) + L(300, 118) + '<circle cx="338" cy="44" r="16" fill="#ffd166"/><rect x="331" y="58" width="14" height="8" rx="2" fill="#fff"/><path d="M338 20v-6M318 28l-5-4M358 28l5-4" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>',
      R(330, 100, 1.1) + B(206, 26, 100, 50, [70, 56, 40]) + '<path d="M232 76l-8 12 18-8z" fill="#fff"/>' + P(236, 116, "#7df9ff", 0.8) + S(372, 36, 10),
      D(190, 390, 118) + P(238, 76, "#ff9ab8") + L(288, 118) + B(312, 22, 76, 44, [52, 40]) + S(346, 84, 9) + S(374, 96, 6, "#7df9ff"),
      R(250, 98, 1) + task(316, 24) + task(316, 62) + task(316, 100) + P(176, 112, "#ffd166", 0.8),
      D(186, 396, 118) + P(222, 80, "#ffd166", 0.85) + P(272, 80, "#7df9ff", 0.85, "#c68642", "#1b1b1b") + P(322, 80, "#ff9ab8", 0.85, "#e0ac69") + P(372, 80, "#c9b6ff", 0.85, "#8d5524", "#111") + '<path d="M206 36h184" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>' + [222, 272, 322, 372].map(x => '<circle cx="' + x + '" cy="36" r="5" fill="#ffd166"/>').join(""),
      D(186, 396, 120) + P(236, 80) + L(292, 120, 1.15) + '<rect x="330" y="26" width="58" height="40" rx="10" fill="#fff"/>' + S(359, 46, 11, "#d97757") + '<rect x="340" y="80" width="48" height="30" rx="8" fill="#fff" opacity=".85"/><rect x="348" y="90" width="30" height="5" rx="2.5" fill="#141a33" opacity=".35"/><rect x="348" y="100" width="20" height="5" rx="2.5" fill="#141a33" opacity=".35"/>',
      '<path d="M300 20l50 18v34c0 30-22 46-50 54-28-8-50-24-50-54V38z" fill="#fff"/><path d="M278 70l16 16 32-34" fill="none" stroke="#344060" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' + P(212, 110, "#7df9ff", 0.8) + '<rect x="364" y="86" width="26" height="22" rx="5" fill="#fff"/><path d="M369 86v-8a8 8 0 0 1 16 0v8" fill="none" stroke="#fff" stroke-width="4"/><circle cx="377" cy="97" r="3.5" fill="#344060"/>'
    ];
    const ink = ["#3a28b8", "#0b6fa3", "#8a5200", "#0c6b49", "#a01f58", "#2a3fb0", "#344060"];
    const ico = ["M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5", "M4 6h16M4 12h10M4 18h14", "M4 5h16v11H9l-5 4z", "M12 3v4M12 17v4M3 12h4M17 12h4M9 9h6v6H9z", "M4 12h4l2-6 4 12 2-6h4", "M12 3v18M3 12h18M6 6l12 12M18 6L6 18", "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"];
    return sc.map((s, i) => '<svg viewBox="0 0 400 156" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="156" fill="' + ink[i] + '"/><circle cx="340" cy="40" r="120" fill="#fff" opacity=".07"/><circle cx="60" cy="170" r="90" fill="#fff" opacity=".07"/><circle cx="300" cy="78" r="62" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5" stroke-dasharray="3 7"/><svg x="26" y="34" width="92" height="92" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + ico[i] + '"/></svg>' + s + '<circle cx="372" cy="20" r="5" fill="#ffd166"/><circle cx="214" cy="134" r="4" fill="#7df9ff" opacity=".8"/></svg>');
  })();
  { const st = document.createElement("style"); st.textContent = `
.dash .dsec,.dash .kgrid,.dash #kmods{display:none}
.tam{display:flex;flex-direction:column;gap:22px}
.tacrumb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;font-weight:600;color:var(--muted)}
.tacrumb button{background:none;border:0;padding:4px 2px;color:var(--violet);font:inherit;font-weight:700;cursor:pointer}
.tacrumb button:hover{text-decoration:underline}
.tah h1{font-size:clamp(30px,4vw,44px);line-height:1.1;margin:6px 0 8px}
.tah .lead{margin:0;max-width:640px;color:var(--muted)}
.tamg{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
.tamc{display:flex;flex-direction:column;text-align:left;padding:0;border:1px solid var(--shline);border-radius:20px;background:linear-gradient(180deg,var(--sh1),var(--sh2));overflow:hidden;color:inherit;cursor:pointer;transition:transform .15s,border-color .15s}
html[data-theme="light"] .tamc{box-shadow:0 1px 2px rgba(20,26,51,.05),0 8px 24px rgba(20,26,51,.06)}
.tamc:hover{transform:translateY(-3px);border-color:var(--violet)}
.tamc .cv{display:block;height:156px;position:relative;overflow:hidden}
.tamc .cv>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.tamc .bd{display:flex;flex-direction:column;gap:6px;padding:18px 20px 20px}
.tamc .bd b{font:700 19px/1.25 "Space Grotesk",sans-serif}
.tamc .bd .tx{font-size:14px;line-height:1.5;color:var(--muted)}
.tamc .ft{display:flex;align-items:center;gap:10px;margin-top:8px;font-size:13px;color:var(--muted);font-weight:600}
.tamc .ft .dchip{margin-left:auto}
.tamc.lk .cv{filter:saturate(.35) brightness(.85)}
.tabar{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
.tabar .dbar{flex:1;min-width:200px}
.tasec{border:1px solid var(--shline);border-radius:20px;background:linear-gradient(180deg,var(--sh1),var(--sh2));padding:6px 22px}
.tasec>summary{list-style:none;display:flex;align-items:center;gap:12px;cursor:pointer;padding:16px 0;font:700 19px "Space Grotesk",sans-serif}
.tasec>summary::-webkit-details-marker{display:none}
.tasec>summary .n{margin-left:auto;font:600 13px Inter,sans-serif;color:var(--muted)}
.tasec>summary::before{content:"";width:9px;height:9px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(-45deg);transition:transform .15s}
.tasec[open]>summary::before{transform:rotate(45deg)}
.talg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;padding:0 0 20px}
.talc{display:flex;align-items:flex-start;gap:12px;text-align:left;padding:14px;border:1px solid var(--shline);border-radius:14px;background:var(--panel);color:inherit;cursor:pointer;font:inherit}
.talc:hover{border-color:var(--violet)}
.talc .ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--panel2);color:var(--violet)}
.talc .ic svg{width:16px;height:16px}
.talc.ok .ic{background:rgba(52,200,140,.18);color:var(--green)}
.talc.nx{border-color:var(--violet);box-shadow:0 0 0 3px rgba(91,61,245,.14)}
.talc.cs{opacity:.6;cursor:default}
.talc b{display:block;font-size:15px;line-height:1.3}
.talc small{display:block;margin-top:4px;font-size:12px;font-weight:600;color:var(--muted)}
`; document.head.appendChild(st); }
  const TA_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const TA_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
  const TA_CLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>';
  function taShell(html) {
    const main = document.getElementById("main"); if (!main) return null;
    const app = document.getElementById("app"); if (app) app.classList.add("home");
    topbar(); main.innerHTML = html; window.scrollTo(0, 0); return main;
  }
  function taModules(cur) {
    const mods = MODULES.slice().sort((a, b) => a.n - b.n);
    const cards = mods.map((m, i) => {
      const st = modStats(m), open = modOpen(m), chip = chipFor(open, st.avail, st.md, REQS[m.n] === "pending");
      return '<button class="tamc' + (open ? "" : " lk") + '" data-n="' + m.n + '"><span class="cv">' + TA_COVERS[i % TA_COVERS.length] + (open ? "" : '<em class="tlock">' + LOCK + '</em>') + '</span><span class="bd"><b>' + esc(m.title) + '</b><span class="tx">' + esc(m.sum || "") + '</span><span class="ft"><span>' + (open ? st.avail : st.real) + ' lessons</span><span class="dchip c-' + chip[1] + '">' + chip[0] + '</span></span></span></button>';
    }).join("");
    const main = taShell('<div class="tam"><div class="tacrumb"><button data-a="home">All topics</button><span>›</span><span>' + esc(TOPIC[cur] || "Topic") + '</span></div><div class="tah"><div class="kicker">Learning path</div><h1>' + esc(TOPIC[cur] || "Topic") + '</h1><p class="lead">' + esc(TAG[cur] || "") + '</p></div><div class="tamg">' + cards + '</div></div>');
    if (!main) return;
    main.querySelector('[data-a="home"]').onclick = () => home();
    main.querySelectorAll(".tamc").forEach(b => b.onclick = () => taModule(cur, +b.dataset.n));
  }
  function taModule(cur, n) {
    const m = modByN(n); if (!m) return;
    if (!unlocked(m.n)) return lockedView(m.n);
    const secs = []; let curSec = null;
    m.lessons.forEach(([id, t, o]) => { if (o.intro) return; if (!curSec || o.g) { curSec = { name: o.g || (curSec ? curSec.name : "Lessons"), items: [] }; secs.push(curSec); } curSec.items.push([id, t]); });
    const st = modStats(m), pct = st.avail ? Math.round(st.md / st.avail * 100) : 0;
    const nx = m.lessons.find(([id, , o]) => VIDEOS[id] && !o.intro && !done[id]);
    const lc = ([id, t]) => { const ok = !!done[id], has = !!VIDEOS[id], isNx = nx && nx[0] === id; return '<button class="talc' + (ok ? " ok" : "") + (isNx ? " nx" : "") + (has ? "" : " cs") + '" data-id="' + esc(id) + '"><span class="ic">' + (ok ? TA_CHECK : has ? TA_PLAY : TA_CLOCK) + '</span><span><b>' + esc(t) + '</b><small>' + (ok ? "Completed" : isNx ? "Up next" : has ? "Watch" : "Coming soon") + '</small></span></button>'; };
    const secHtml = secs.map((s, i) => '<details class="tasec"' + (i === 0 || s.items.some(x => nx && nx[0] === x[0]) ? " open" : "") + '><summary>' + esc(s.name) + '<span class="n">' + s.items.length + ' lessons</span></summary><div class="talg">' + s.items.map(lc).join("") + '</div></details>').join("");
    const main = taShell('<div class="tam"><div class="tacrumb"><button data-a="home">All topics</button><span>›</span><button data-a="mods">' + esc(TOPIC[cur] || "Topic") + '</button><span>›</span><span>' + esc(m.title) + '</span></div><div class="tah"><div class="kicker">' + esc(TOPIC[cur] || "") + '</div><h1>' + esc(m.title) + '</h1><p class="lead">' + esc(m.sum || "") + '</p></div><div class="tabar"><div class="dbar"><i style="width:' + pct + '%"></i></div><span class="dsub" style="margin:0">' + st.md + ' of ' + st.avail + ' complete</span>' + (nx ? '<button class="btn" id="taGo">' + (st.md ? "Continue" : "Start learning") + ' →</button>' : "") + '</div>' + secHtml + '</div>');
    if (!main) return;
    main.querySelector('[data-a="home"]').onclick = () => home();
    main.querySelector('[data-a="mods"]').onclick = () => taModules(cur);
    const go_ = document.getElementById("taGo"); if (go_) go_.onclick = () => go(nx[0]);
    main.querySelectorAll(".talc").forEach(b => b.onclick = () => { if (b.classList.contains("cs")) return toast("This lesson is coming soon"); go(b.dataset.id); });
  }
