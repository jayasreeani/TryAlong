/* SkillHub cover illustrations (inline SVG scenes) used on the learner dashboard. */
(function () {
  const W = (id, a, b, body, extra) => '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="bg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient><radialGradient id="gl' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' + (extra || "") + '</defs><rect width="320" height="180" fill="url(#bg' + id + ')"/>' + body + '</svg>';
  const dots = (c) => '<g fill="' + c + '" opacity=".35">' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => [0, 1, 2, 3, 4].map(j => '<circle cx="' + (20 + i * 40) + '" cy="' + (20 + j * 36) + '" r="1.6"/>').join("")).join("") + '</g>';
  const S = {};

  S.ai = W("ai", "#6d4cff", "#2a1d8f", dots("#fff") +
    '<circle cx="160" cy="90" r="80" fill="url(#glai)"/>' +
    '<g stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round">' + [70, 90, 110, 130, 150, 170].map(y => '').join("") +
    [110, 130, 150, 170, 190, 210].map(x => '<path d="M' + x + ' 52v14M' + x + ' 114v14"/>').join("") +
    [64, 80, 96, 112].map(y => '<path d="M96 ' + y + 'h14M210 ' + y + 'h14"/>').join("") + '</g>' +
    '<rect x="110" y="66" width="100" height="48" rx="10" fill="#1b1466" stroke="#fff" stroke-opacity=".9" stroke-width="3"/>' +
    '<path d="M132 90h56M160 76v28" stroke="#7df9ff" stroke-width="3" stroke-linecap="round"/><circle cx="160" cy="90" r="9" fill="#7df9ff"/><circle cx="160" cy="90" r="4" fill="#1b1466"/>' +
    '<circle cx="48" cy="40" r="5" fill="#7df9ff"/><circle cx="276" cy="140" r="6" fill="#ffd166"/><circle cx="262" cy="36" r="3" fill="#fff"/>');

  S.foundations = W("fd", "#3a2bd0", "#0f1650", dots("#8fa2ff") +
    (() => { const L = [[[50, 90]], [[110, 45], [110, 90], [110, 135]], [[170, 30], [170, 70], [170, 110], [170, 150]], [[230, 55], [230, 125]], [[285, 90]]]; let lines = "", nodes = ""; for (let i = 0; i < L.length - 1; i++) L[i].forEach(a => L[i + 1].forEach(b => lines += '<path d="M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1] + '"/>')); L.forEach((l, i) => l.forEach(p => nodes += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === 2 ? 8 : 7) + '" fill="' + (i % 2 ? "#7df9ff" : "#ffffff") + '"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="url(#glfd)" opacity=".6"/>')); return '<g stroke="#9fb0ff" stroke-opacity=".5" stroke-width="1.4">' + lines + '</g>' + nodes; })());

  S.prompt = W("pr", "#5b3df5", "#c04bd6",
    '<circle cx="270" cy="30" r="60" fill="url(#glpr)" opacity=".5"/>' +
    '<rect x="42" y="26" width="236" height="128" rx="14" fill="#fff" opacity=".96"/><rect x="42" y="26" width="236" height="26" rx="14" fill="#ece8ff"/><rect x="42" y="40" width="236" height="12" fill="#ece8ff"/>' +
    '<circle cx="58" cy="39" r="4" fill="#ff6b6b"/><circle cx="72" cy="39" r="4" fill="#ffc94d"/><circle cx="86" cy="39" r="4" fill="#3ddc97"/>' +
    '<rect x="58" y="64" width="120" height="18" rx="9" fill="#e9e5ff"/><rect x="66" y="70" width="90" height="6" rx="3" fill="#8b7bff"/>' +
    '<rect x="116" y="90" width="146" height="30" rx="12" fill="#5b3df5"/><rect x="126" y="98" width="110" height="5" rx="2.5" fill="#fff" opacity=".9"/><rect x="126" y="108" width="80" height="5" rx="2.5" fill="#fff" opacity=".7"/>' +
    '<rect x="56" y="130" width="206" height="16" rx="8" fill="#f1f3fb" stroke="#d7dcf0"/><rect x="66" y="136" width="2.5" height="8" fill="#5b3df5"/><path d="M66 138h0" /><rect x="72" y="137" width="60" height="4" rx="2" fill="#aeb6d6"/>' +
    '<path d="M286 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#ffe27a"/>');

  S.agentic = W("ag", "#0f7bd8", "#10206b", dots("#9ad7ff") +
    '<g stroke="#9ad7ff" stroke-width="2" stroke-dasharray="4 4" opacity=".8"><path d="M160 90L60 40M160 90L262 40M160 90L60 142M160 90L262 142"/></g>' +
    [[60, 40, "#ffd166"], [262, 40, "#7df9ff"], [60, 142, "#a78bfa"], [262, 142, "#6ee7b7"]].map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="20" fill="#fff" opacity=".95"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="' + p[2] + '"/>').join("") +
    '<circle cx="160" cy="90" r="60" fill="url(#glag)" opacity=".7"/>' +
    '<rect x="128" y="62" width="64" height="52" rx="14" fill="#fff"/><rect x="138" y="74" width="44" height="22" rx="8" fill="#10206b"/><circle cx="150" cy="85" r="4.5" fill="#7df9ff"/><circle cx="170" cy="85" r="4.5" fill="#7df9ff"/><path d="M148 104h24" stroke="#10206b" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M160 62V48" stroke="#fff" stroke-width="3"/><circle cx="160" cy="44" r="5" fill="#ffd166"/><rect x="120" y="78" width="8" height="20" rx="3" fill="#fff"/><rect x="192" y="78" width="8" height="20" rx="3" fill="#fff"/>');

  S.applications = W("ap", "#0d9488", "#0b3b6b", dots("#9ff0e4") +
    '<rect x="70" y="30" width="180" height="112" rx="10" fill="#0a1f3d" stroke="#e8fffb" stroke-width="4"/><rect x="80" y="40" width="160" height="92" rx="4" fill="#12335f"/>' +
    '<rect x="92" y="96" width="16" height="26" rx="3" fill="#6ee7b7"/><rect x="116" y="82" width="16" height="40" rx="3" fill="#7df9ff"/><rect x="140" y="66" width="16" height="56" rx="3" fill="#a78bfa"/><rect x="164" y="76" width="16" height="46" rx="3" fill="#ffd166"/>' +
    '<circle cx="212" cy="76" r="20" fill="none" stroke="#7df9ff" stroke-width="8" stroke-dasharray="80 126" transform="rotate(-90 212 76)"/><rect x="92" y="50" width="60" height="6" rx="3" fill="#fff" opacity=".7"/>' +
    '<path d="M40 150h240l-14 14H54z" fill="#e8fffb"/>' +
    '<g transform="translate(272 46)" fill="none" stroke="#fff" stroke-width="3"><circle r="9"/><path d="M0-17v6M0 11v6M-17 0h6M11 0h6M-12-12l4 4M8 8l4 4M12-12l-4 4M-8 8l-4 4"/></g>');

  S.tools = W("tl", "#7c3aed", "#db2777",
    '<circle cx="60" cy="150" r="70" fill="url(#gltl)" opacity=".4"/>' +
    '<rect x="50" y="24" width="220" height="132" rx="14" fill="#fff" opacity=".97"/><rect x="50" y="24" width="220" height="24" rx="14" fill="#f3e8ff"/><rect x="50" y="38" width="220" height="10" fill="#f3e8ff"/><circle cx="66" cy="36" r="4" fill="#c4b5fd"/><circle cx="80" cy="36" r="4" fill="#c4b5fd"/>' +
    [[66, 62, "#7c3aed"], [128, 62, "#0ea5e9"], [190, 62, "#10b981"], [66, 104, "#f59e0b"], [128, 104, "#ef4444"], [190, 104, "#6366f1"]].map(p => '<rect x="' + p[0] + '" y="' + p[1] + '" width="54" height="34" rx="9" fill="' + p[2] + '" opacity=".92"/><rect x="' + (p[0] + 9) + '" y="' + (p[1] + 11) + '" width="22" height="5" rx="2.5" fill="#fff"/><rect x="' + (p[0] + 9) + '" y="' + (p[1] + 21) + '" width="34" height="4" rx="2" fill="#fff" opacity=".7"/>').join("") +
    '<path d="M246 58l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fbbf24"/><path d="M210 122l10 12 4-6 8 4z" fill="#1f2937"/>');

  S.responsible = W("rs", "#0f766e", "#14355c", dots("#9ff0e4") +
    '<circle cx="160" cy="90" r="78" fill="url(#glrs)" opacity=".5"/>' +
    '<path d="M160 22l62 24v42c0 38-26 60-62 74-36-14-62-36-62-74V46z" fill="#e8fffb"/><path d="M160 34l50 19v35c0 30-20 48-50 60-30-12-50-30-50-60V53z" fill="#0f9d8a"/>' +
    '<path d="M136 90l18 18 32-36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="40" y="110" width="30" height="24" rx="5" fill="#ffd166"/><path d="M46 110v-8a9 9 0 0 1 18 0v8" fill="none" stroke="#ffd166" stroke-width="5"/>' +
    '<g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M262 54v54M242 62h40M242 62l-10 24h20zM282 62l-10 24h20z"/></g>');

  S.python = W("py", "#1f8fd6", "#143b7a",
    '<circle cx="270" cy="150" r="80" fill="#f2c94c" opacity=".28"/><circle cx="60" cy="30" r="60" fill="url(#glpy)" opacity=".4"/>' +
    '<rect x="44" y="24" width="232" height="132" rx="12" fill="#0f1b3d"/><rect x="44" y="24" width="232" height="22" rx="12" fill="#1b2a5c"/><rect x="44" y="36" width="232" height="10" fill="#1b2a5c"/>' +
    '<circle cx="58" cy="35" r="4" fill="#ff6b6b"/><circle cx="72" cy="35" r="4" fill="#ffc94d"/><circle cx="86" cy="35" r="4" fill="#3ddc97"/>' +
    [[56, 62, 40, "#ff7ab6"], [100, 62, 64, "#7df9ff"], [172, 62, 50, "#ffd166"], [68, 82, 70, "#c4b5fd"], [146, 82, 44, "#7df9ff"], [68, 102, 36, "#ffd166"], [112, 102, 88, "#a7f3d0"], [56, 122, 54, "#ff7ab6"], [118, 122, 60, "#fff"]].map(r => '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="7" rx="3.5" fill="' + r[3] + '"/>').join(""));

  S.pybasics = W("pb", "#2563eb", "#1e1b6e",
    '<circle cx="250" cy="40" r="70" fill="url(#glpb)" opacity=".4"/>' +
    '<rect x="64" y="26" width="192" height="108" rx="10" fill="#0b1230" stroke="#dbe7ff" stroke-width="4"/>' +
    '<text x="80" y="58" font-family="monospace" font-size="14" fill="#7df9ff">&gt;&gt;&gt; print(</text><text x="80" y="80" font-family="monospace" font-size="14" fill="#ffd166">"Hello, Python"</text><text x="80" y="102" font-family="monospace" font-size="14" fill="#7df9ff">)</text><text x="80" y="124" font-family="monospace" font-size="14" fill="#a7f3d0">Hello, Python</text>' +
    '<path d="M40 144h240l-16 14H56z" fill="#dbe7ff"/><circle cx="276" cy="36" r="5" fill="#ffd166"/>');

  S.pydata = W("pd", "#0e7490", "#312e81", dots("#9bd8ff") +
    '<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M64 44H48v92h16M120 44h16v92h-16"/></g>' +
    [[68, 52, "#7df9ff"], [68, 80, "#ffd166"], [68, 108, "#a7f3d0"]].map(p => '<rect x="' + p[0] + '" y="' + p[1] + '" width="36" height="20" rx="6" fill="' + p[2] + '"/>').join("") +
    '<path d="M224 34l36 28-36 28-36-28z" fill="#fff" opacity=".95"/><text x="224" y="67" font-family="monospace" font-size="16" text-anchor="middle" fill="#312e81">if</text>' +
    '<path d="M224 90v22M224 112l-34 14M224 112l34 14" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="1 0"/><circle cx="188" cy="130" r="10" fill="#6ee7b7"/><circle cx="260" cy="130" r="10" fill="#fda4af"/>');

  S.pyoop = W("po", "#7c3aed", "#1d4ed8", dots("#c9c2ff") +
    '<g stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round">' +
    [[120, 40, "#a78bfa"], [200, 74, "#38bdf8"], [96, 104, "#f0abfc"]].map(c => '<path d="M' + c[0] + ' ' + c[1] + 'l34-18 34 18v36l-34 18-34-18z" fill="' + c[2] + '"/><path d="M' + c[0] + ' ' + c[1] + 'l34 18 34-18M' + (c[0] + 34) + ' ' + (c[1] + 18) + 'v36" />').join("") + '</g>' +
    '<g stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5" fill="none"><path d="M154 80l46 8M172 118l30-14"/></g>' +
    '<text x="262" y="48" font-family="monospace" font-size="22" font-weight="700" fill="#fff" opacity=".9">f(x)</text>');

  S.k401 = W("kf", "#0f9f8a", "#134e4a",
    '<circle cx="262" cy="34" r="46" fill="#fcd34d" opacity=".5"/><circle cx="262" cy="34" r="26" fill="#fde68a"/>' +
    '<g fill="#fff" opacity=".95">' + [[52, 110, 24], [88, 88, 46], [124, 70, 64], [160, 50, 84]].map(b => '<rect x="' + b[0] + '" y="' + (150 - b[2]) + '" width="26" height="' + b[2] + '" rx="5"/>').join("") + '</g>' +
    '<path d="M50 96L96 74l34-16 44-22" fill="none" stroke="#fcd34d" stroke-width="4" stroke-linecap="round"/><path d="M164 32l12 2-6 11z" fill="#fcd34d"/>' +
    '<ellipse cx="236" cy="136" rx="30" ry="9" fill="#d99a1e"/><ellipse cx="236" cy="128" rx="30" ry="9" fill="#f5b83a"/><ellipse cx="236" cy="120" rx="30" ry="9" fill="#fcd34d"/><ellipse cx="236" cy="112" rx="30" ry="9" fill="#fde68a"/>' +
    '<path d="M286 150v-26M286 136c0-8-6-12-14-12 0 8 5 12 14 12zM286 130c0-7 5-10 12-10 0 7-4 10-12 10z" fill="#6ee7b7" stroke="#6ee7b7" stroke-width="2"/>');

  S.salesforce = W("sf", "#18a8e8", "#0a4c9a", dots("#fff") +
    '<path d="M92 128a30 30 0 0 1-4-60 38 38 0 0 1 72-8 28 28 0 0 1 36 18 26 26 0 0 1 20 50z" fill="#fff" opacity=".96"/>' +
    '<rect x="108" y="82" width="104" height="44" rx="8" fill="#e6f4ff"/><rect x="116" y="108" width="14" height="12" rx="2" fill="#18a8e8"/><rect x="136" y="98" width="14" height="22" rx="2" fill="#0a4c9a"/><rect x="156" y="104" width="14" height="16" rx="2" fill="#18a8e8"/><rect x="176" y="90" width="14" height="30" rx="2" fill="#0a4c9a"/>' +
    '<circle cx="262" cy="52" r="16" fill="#fff" opacity=".9"/><path d="M262 44v16M254 52h16" stroke="#18a8e8" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="138" r="8" fill="#ffd166"/>');

  const BY_TRACK = { "foundations": "foundations", "prompt engineering": "prompt", "agentic ai": "agentic", "applications": "applications", "tools": "tools", "responsible ai": "responsible", "python basics": "pybasics", "data and logic": "pydata", "functions and oop": "pyoop", "account lifecycle": "k401", "salesforce at work": "salesforce" };
  window.SH_SCENE = (topic, track) => S[BY_TRACK[(track || "").toLowerCase()]] || S[topic] || S.ai;
})();
