/* Try Along preview: Figma-style theme for the whole app + the AI Detective series (series home, mission, case, progress). */
(function () {
  var DET = '';
  try { var _x = new XMLHttpRequest(); _x.open('GET', 'det.svg', false); _x.send(); DET = _x.responseText; } catch (e) { DET = ''; }
  var ST = { solved: [], notes: {}, points: 0 };
  try { var raw = JSON.parse(localStorage.getItem("ta-dx") || "null"); if (raw) ST = Object.assign(ST, raw); } catch (e) {}
  function save() { try { localStorage.setItem("ta-dx", JSON.stringify(ST)); } catch (e) {} }

  var CASES = [
    ["The briefing", "Meet the detective, read the mission and learn what counts as a repetitive task.", "Write down three things you do again and again at work.", 5],
    ["Spot your own task", "Pick the one task in your week that you would most like to hand off.", "Name your task in one sentence. Start it with a verb, like “Copy”, “Chase” or “Summarise”.", 5],
    ["Measure it", "See how often the task happens, how long it takes and who it affects.", "Write how many times a week it happens and how many minutes each time takes.", 5],
    ["Find the clues", "Look at the steps inside the task and mark which ones are the same every time.", "List the steps. Put a tick next to each step that never changes.", 6],
    ["Pick a tool and write a prompt", "Match the steps to an AI tool and write your first prompt for it.", "Paste the first prompt you plan to try.", 6],
    ["Try it on your real task", "Run your prompt on a small, real piece of your task and compare.", "Write what the AI got right and what you had to fix.", 7],
    ["Close the case", "Report the time you saved and share your small win with the team.", "Write how many minutes you saved per week and one line for the team.", 4]
  ];
  var EPS = ["How to prepare for a sprint planning meeting", "How to analyse daily stand-up updates", "How to identify sprint risks", "How to create effective user stories", "How to summarise retrospective discussions", "How to automate repetitive Scrum activities"];
  var ICON = {
    home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
    learn: '<path d="M3 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-7a3 3 0 0 0-3 3"/><path d="M21 5v13h-8"/>',
    chal: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
    ach: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8"/>',
    prof: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    set: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor"/>'
  };
  function ic(n, s, w) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 2.2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'; }
  function det(w) { return DET.replace('width="300" height="318"', 'width="' + w + '" height="' + Math.round(w * 318 / 300) + '"'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Theme: Figma look for the whole app ---------- */
  var css = '@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Manrope:wght@500;600;700;800&display=swap");' +
    'html[data-theme]{--bg:#F6F5FF;--panel:#fff;--panel2:#F1EFFF;--edge:#E4E1F7;--ink:#1B1740;--muted:#6B6896;--dim:#9A97BC;--cyan:#5B3DF5;--violet:#5B3DF5;--green:#19B38A;--amber:#B7791F}' +
    'html[data-theme] body{font-family:Manrope,Inter,system-ui,sans-serif;background:#F6F5FF;background-image:none;color:#1B1740}' +
    'html[data-theme] h1,html[data-theme] h2,html[data-theme] h3,html[data-theme] .brand b{font-family:"Bricolage Grotesque",Manrope,sans-serif;letter-spacing:-.02em}' +
    'html[data-theme] aside{background:#fff;border-right:1px solid #E4E1F7}' +
    'html[data-theme] .btn{background:#5B3DF5;color:#fff;border-radius:12px}html[data-theme] .btn.alt{background:#fff;color:#1B1740;border:1px solid #E4E1F7}' +
    'html[data-theme] .mcard,html[data-theme] .box,html[data-theme] .stat,html[data-theme] .tcard,html[data-theme] .tam{border-radius:20px}' +
    'html[data-theme] .kicker{color:#5B3DF5}' +
    '#dxBanner{display:flex;align-items:center;gap:22px;margin-top:24px;background:#15123F;color:#fff;border-radius:24px;padding:22px 28px;cursor:pointer;border:0;width:100%;text-align:left;overflow:hidden;position:relative}' +
    '#dxBanner:hover{box-shadow:0 12px 30px rgba(42,29,143,.35)}#dxBanner .t{flex:1}#dxBanner b{display:block;font:800 26px "Bricolage Grotesque",sans-serif;letter-spacing:-.02em}#dxBanner span.s{color:#D9D3FF;font-size:15px}' +
    '#dxBanner .chip{background:#FFD84D;color:#1B1740;font-weight:800;font-size:12px;border-radius:99px;padding:5px 12px}#dxBanner .go{background:#FFD84D;color:#1B1740;font-weight:800;border-radius:12px;padding:12px 20px;white-space:nowrap}' +
    '#dx{position:fixed;inset:0;z-index:60;display:flex;background:#F6F5FF;color:#1B1740;font-family:Manrope,system-ui,sans-serif}#dx.hidden{display:none}' +
    '#dx *{box-sizing:border-box}#dx button{font:inherit;color:inherit;cursor:pointer;border:0;background:none}' +
    '#dx h1,#dx h2,#dx h3{font-family:"Bricolage Grotesque",Manrope,sans-serif;letter-spacing:-.02em;margin:0}' +
    '#dx .sb{width:248px;flex:none;background:#fff;border-right:1px solid #E4E1F7;padding:20px;display:flex;flex-direction:column;gap:4px;overflow:auto}' +
    '#dx .brand{display:flex;align-items:center;gap:10px;font:800 22px "Bricolage Grotesque",sans-serif;letter-spacing:-.03em;padding:0 6px 24px;cursor:pointer}' +
    '#dx .logo{width:38px;height:38px;border-radius:11px;background:#2A1D8F;color:#fff;display:grid;place-items:center}' +
    '#dx .mi{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;font-weight:600;font-size:15px;color:#6B6896;width:100%;text-align:left}#dx .mi:hover{background:#F1EFFF}#dx .mi.on{background:#ECE8FF;color:#2A1D8F;font-weight:800}' +
    '#dx .tag{margin-top:auto;background:#15123F;border-radius:18px;padding:18px}#dx .tag small{display:block;color:#CFC8FF;font-size:13px;font-weight:500}#dx .tag b{font:800 20px "Bricolage Grotesque",sans-serif;color:#FFD84D;letter-spacing:-.02em}' +
    '#dx .mn{flex:1;min-width:0;overflow:auto;padding:32px clamp(18px,3.5vw,44px) 56px}#dx .in{max-width:1112px;margin:0 auto;display:flex;flex-direction:column;gap:26px}' +
    '#dx .top{display:flex;justify-content:space-between;align-items:center}#dx .top small{color:#6B6896;font-size:14px;font-weight:600;display:block}#dx .top h2{font-size:26px}' +
    '#dx .pts{background:#FFF1BF;color:#6B4A00;font-weight:800;font-size:14px;border-radius:99px;padding:8px 16px}#dx .av{width:42px;height:42px;border-radius:50%;background:#ECE8FF;color:#2A1D8F;display:grid;place-items:center;font:800 18px "Bricolage Grotesque",sans-serif}' +
    '#dx .hero{position:relative;overflow:hidden;border-radius:28px;background:#15123F;color:#fff;min-height:340px;padding:52px;display:flex;align-items:center}' +
    '#dx .hero svg.bg{position:absolute;inset:0;width:100%;height:100%}#dx .hero .dt{position:absolute;right:48px;bottom:0;width:300px;line-height:0}' +
    '#dx .hero .cp{position:relative;max-width:480px;display:flex;flex-direction:column;gap:14px;align-items:flex-start}' +
    '#dx .chip{background:#FFD84D;color:#1B1740;font-weight:800;font-size:13px;border-radius:99px;padding:6px 14px}#dx .hero h1{font-size:clamp(44px,6vw,68px);font-weight:800;line-height:1;letter-spacing:-.045em}' +
    '#dx .hero p{margin:0;color:#D9D3FF;font-size:18px;line-height:1.5;font-weight:500}' +
    '#dx .cta{display:inline-flex;align-items:center;gap:10px;background:#FFD84D;color:#1B1740;font-weight:800;font-size:16px;border-radius:14px;padding:15px 24px}#dx .cta.v{background:#5B3DF5;color:#fff}' +
    '#dx h3.sec{font-size:24px}#dx .g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}' +
    '#dx .card{background:#fff;border:1.5px solid #E4E1F7;border-radius:20px;padding:22px}#dx .st{display:flex;flex-direction:column;gap:12px}' +
    '#dx .tile{width:52px;height:52px;border-radius:16px;display:grid;place-items:center}#dx .st b{font:700 20px "Bricolage Grotesque",sans-serif;letter-spacing:-.02em}#dx .st p{margin:0;color:#6B6896;font-size:14px;line-height:1.5;font-weight:500}' +
    '#dx .g2{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr);gap:20px}#dx .jt{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:22px}#dx .jt span{color:#6B6896;font-size:14px;font-weight:600}' +
    '#dx .jr{position:relative;display:flex;justify-content:space-between}#dx .jr .ln{position:absolute;left:32px;right:32px;top:16px;height:4px;background:#E4E1F7;border-radius:2px}#dx .jr .ln i{display:block;height:100%;background:#19B38A;border-radius:2px}' +
    '#dx .nd{position:relative;width:64px;text-align:center;font-size:13px;font-weight:500;color:#6B6896;display:flex;flex-direction:column;align-items:center;gap:8px}#dx .nd.on{color:#1B1740;font-weight:800}#dx .nd.dn{color:#1B1740}' +
    '#dx .nd u{text-decoration:none;width:36px;height:36px;border-radius:50%;background:#E9E6FA;color:#6B6896;display:grid;place-items:center;font:700 15px "Bricolage Grotesque",sans-serif}#dx .nd.dn u{background:#19B38A;color:#fff}#dx .nd.on u{background:#5B3DF5;color:#fff;box-shadow:0 0 0 5px #D9D1FF}' +
    '#dx .up{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:24px;border:1.5px solid #E4E1F7;border-radius:16px;padding:14px 18px}#dx .up small{color:#6B6896;font-weight:600;font-size:13px;display:block}#dx .up b{font:700 18px "Bricolage Grotesque",sans-serif}' +
    '#dx .btn2{background:#5B3DF5;color:#fff;font-weight:800;border-radius:12px;padding:12px 22px;font-size:15px}#dx .btn2:hover{background:#4A2FD9}#dx .btn3{background:#fff;border:1.5px solid #E4E1F7;border-radius:12px;padding:12px 18px;font-weight:700}' +
    '#dx .num{display:flex;gap:32px;margin:16px 0 20px}#dx .num b{display:block;font:800 40px "Bricolage Grotesque",sans-serif;letter-spacing:-.04em;line-height:1}#dx .num small{color:#6B6896;font-size:13px;font-weight:600}' +
    '#dx .bd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center}#dx .bd div{font-size:12px;font-weight:700}#dx .bd i{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;margin:0 auto 6px;color:#1B1740}#dx .bd .off{opacity:.42}' +
    '#dx .crumb{display:flex;gap:8px;font-size:14px;color:#6B6896;font-weight:600;flex-wrap:wrap}#dx .crumb a{color:#5B3DF5;cursor:pointer}' +
    '#dx .mh{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:24px;align-items:center;background:#fff;border:1.5px solid #E4E1F7;border-radius:24px;padding:30px 34px}#dx .mh .pic{background:#ECE8FF;border-radius:20px;display:flex;justify-content:center;align-items:flex-end;padding-top:12px;overflow:hidden;line-height:0}' +
    '#dx .mh h1{font-size:clamp(30px,4vw,44px);margin:12px 0 8px}#dx .mh p{margin:0 0 16px;color:#6B6896;font-size:17px;line-height:1.55;font-weight:500}' +
    '#dx .bar{height:8px;background:#E4E1F7;border-radius:99px;overflow:hidden;max-width:360px}#dx .bar i{display:block;height:100%;background:#5B3DF5;border-radius:99px}' +
    '#dx .cs{display:flex;flex-direction:column;gap:12px}#dx .cr{display:flex;align-items:center;gap:16px;background:#fff;border:1.5px solid #E4E1F7;border-radius:18px;padding:16px 20px;width:100%;text-align:left}#dx .cr:hover:not(.lk){border-color:#5B3DF5}#dx .cr.nx{border-color:#5B3DF5}#dx .cr.lk{opacity:.7;cursor:default}' +
    '#dx .cc{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center}#dx .cr .tx{flex:1}#dx .cr small{display:block;font-size:13px;font-weight:700;color:#6B6896}#dx .cr b{display:block;font:700 18px "Bricolage Grotesque",sans-serif;margin:2px 0}#dx .cr span.d{font-size:14px;color:#6B6896;font-weight:500}' +
    '#dx .pill{font-size:13px;font-weight:800;border-radius:99px;padding:5px 12px}' +
    '#dx .vid{aspect-ratio:16/9;max-height:420px;width:100%;border-radius:22px;background:#15123F;display:grid;place-items:center;position:relative;overflow:hidden;color:#fff}#dx .vid .pb{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;font-weight:700;color:#D9D3FF}' +
    '#dx .pb i{width:84px;height:84px;border-radius:50%;background:#fff;color:#2A1D8F;display:grid;place-items:center}' +
    '#dx .cg{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px}#dx .chal{background:#FFF7DF;border:1.5px solid #F3D38F;border-radius:20px;padding:24px}#dx .chal .chip{font-size:11px;background:#FFB547}' +
    '#dx textarea{width:100%;min-height:110px;background:#F6F5FF;border:1.5px solid #E4E1F7;border-radius:12px;padding:14px 16px;font:500 15px Manrope,sans-serif;color:#1B1740;resize:vertical}#dx textarea:focus{outline:2px solid #5B3DF5;border-color:#5B3DF5}' +
    '#dx .ft{display:flex;gap:12px;flex-wrap:wrap;align-items:center}#dx .ft .r{margin-left:auto}' +
    '#dx .bg6{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}#dx .bg6 .card{text-align:center}' +
    '#dx .wall{padding:8px 22px}#dx .wr{display:flex;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid #E4E1F7}#dx .wr:last-child{border:0}#dx .wr .a{width:38px;height:38px;border-radius:50%;background:#ECE8FF;color:#2A1D8F;display:grid;place-items:center;font-weight:800}' +
    '#dx .toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1B1740;color:#fff;font-weight:700;padding:11px 18px;border-radius:12px;z-index:70}' +
    '@media (max-width:900px){#dx{flex-direction:column}#dx .sb{width:100%;flex-direction:row;overflow-x:auto;padding:10px;gap:6px;border-right:0;border-bottom:1px solid #E4E1F7}#dx .brand,#dx .tag{display:none}#dx .mi{width:auto;white-space:nowrap}#dx .g4,#dx .g2,#dx .cg,#dx .mh{grid-template-columns:1fr}#dx .hero{padding:32px 24px 220px}#dx .hero .dt{right:50%;transform:translateX(50%)}#dx .bg6{grid-template-columns:1fr 1fr}#dx .jr{overflow-x:auto;gap:8px}}' +
    '@media (prefers-reduced-motion:no-preference){#dx .cr,#dx .mi{transition:border-color .15s,background .15s}}';
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- Overlay ---------- */
  var root = document.createElement("div"); root.id = "dx"; root.className = "hidden"; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "AI Detective");
  document.body.appendChild(root);
  var view = { n: "dash", c: 0 };

  function toast(m) { var t = document.createElement("div"); t.className = "toast"; t.textContent = m; root.appendChild(t); setTimeout(function () { t.remove(); }, 2200); }
  function nextCase() { for (var i = 0; i < CASES.length; i++) if (ST.solved.indexOf(i) < 0) return i; return -1; }
  function badgeList() { var n = ST.solved.length; return [["First clue", "#FFD84D", n >= 1], ["Case closer", "#C9B6FF", n >= 4], ["Small win", "#7DE3F0", n >= 7], ["Streak", "#FF9AB8", false]]; }
  function badgeHtml() { return '<div class="bd">' + badgeList().map(function (b) { return '<div class="' + (b[2] ? "" : "off") + '"><i style="background:' + b[1] + '">' + ic("star", 26) + '</i>' + b[0] + '</div>'; }).join("") + '</div>'; }
  function sidebar(cur) {
    var items = [["Home", "home", "home"], ["My Learning", "learn", "learn"], ["Challenges", "chal", "dash"], ["Achievements", "ach", "prog"], ["Profile", "prof", "soon"], ["Settings", "set", "soon"]];
    var on = cur === "dash" || cur === "mission" || cur === "case" ? "dash" : cur;
    return '<aside class="sb"><div class="brand" data-a="home"><span class="logo">' + ic("arrow", 0).replace('width="0" height="0"', 'width="22" height="22"').replace(ICON.arrow, '<path d="M4 7h12M10 7v13"/><path d="M15 3.5 19.5 7 15 10.5"/>') + '</span>Try Along</div>' +
      '<nav aria-label="Main" style="display:flex;flex-direction:column;gap:4px">' + items.map(function (i) { return '<button class="mi' + (on === i[2] ? " on" : "") + '" data-a="' + i[2] + '">' + ic(i[1]) + i[0] + '</button>'; }).join("") + '</nav>' +
      '<div class="tag"><small>Real problems. Real AI.</small><b>Try along.</b></div></aside>';
  }
  function topbar(sub, title) { return '<div class="top"><div><small>' + sub + '</small><h2>' + title + '</h2></div><div style="display:flex;gap:12px;align-items:center"><span class="pts">' + ST.points + ' points</span><span class="av">D</span></div></div>'; }
  function bgScene() {
    var b = [[0, 150], [70, 210], [130, 120], [190, 180], [250, 100], [310, 160], [360, 220], [430, 130], [500, 190], [560, 110], [620, 170], [690, 230], [760, 140], [830, 200], [900, 120], [960, 175], [1030, 215], [1090, 150]];
    return '<svg class="bg" viewBox="0 0 1112 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + b.map(function (r) { return '<rect x="' + r[0] + '" y="' + (340 - r[1]) + '" width="56" height="' + r[1] + '" fill="#1B1852" opacity="' + (r[0] < 640 ? ".55" : "1") + '"/>'; }).join("") +
      '<polygon points="940,0 980,0 1100,340 780,340" fill="#FFD84D" fill-opacity=".16"/><circle cx="944" cy="205" r="165" fill="#FFD84D" fill-opacity=".2"/></svg>';
  }

  function dash() {
    var n = ST.solved.length, nx = nextCase();
    var nodes = CASES.map(function (c, i) { var cl = ST.solved.indexOf(i) >= 0 ? "dn" : (i === nx ? "on" : ""); return '<div class="nd ' + cl + '"><u>' + (cl === "dn" ? ic("check", 18, 3.2) : i + 1) + '</u>' + ["Briefing", "Suspect", "Measure", "Clues", "Prompt", "Test", "Closed"][i] + '</div>'; }).join("");
    var steps = [["Investigate", "Find a repetitive task in your own week.", "#ECE8FF", "#3A28B8", "search"], ["Learn", "See how AI can take it on, with real examples.", "#DDF3FF", "#0B6FA3", "bulb"], ["Apply", "Try the fix on your own task and time it.", "#D9F6EA", "#0C6B49", "check"], ["Share", "Show the team your small win.", "#FFF1BF", "#6B4A00", "ach"]];
    return topbar("Welcome back", "Detective") +
      '<section class="hero">' + bgScene() + '<div class="cp"><span class="chip">Week 1 mission</span><h1>AI Detective</h1><p>Mission 01: spot the repetitive task in your week, then crack it with AI.</p><button class="cta" data-a="mission">' + (n ? "Continue investigation" : "Start investigation") + ic("arrow", 18, 2.6) + '</button></div><div class="dt">' + det(300) + '</div></section>' +
      '<div><h3 class="sec" style="margin-bottom:16px">How an investigation works</h3><div class="g4">' + steps.map(function (s) { return '<div class="card st"><span class="tile" style="background:' + s[2] + ';color:' + s[3] + '">' + ic(s[4], 26) + '</span><b>' + s[0] + '</b><p>' + s[1] + '</p></div>'; }).join("") + '</div></div>' +
      '<div class="g2"><div class="card"><div class="jt"><h3 style="font-size:22px">Your journey</h3><span>' + n + ' of 7 cases solved</span></div><div class="jr"><div class="ln"><i style="width:' + Math.round(n / 6 * 100) + '%"></i></div>' + nodes + '</div>' +
      (nx >= 0 ? '<div class="up"><div><small>Up next · Case ' + (nx + 1) + '</small><b>' + CASES[nx][0] + '</b></div><button class="btn2" data-a="case" data-i="' + nx + '">Start case</button></div>' : '<div class="up"><div><small>Mission 01</small><b>Case closed. Great work.</b></div><button class="btn2" data-a="prog">See your wins</button></div>') + '</div>' +
      '<div class="card"><h3 style="font-size:22px">Points and badges</h3><div class="num"><div><b>' + ST.points + '</b><small>Points</small></div><div><b>' + badgeList().filter(function (b) { return b[2]; }).length + '</b><small>Badges earned</small></div></div>' + badgeHtml() + '</div></div>' +
      '<div><h3 class="sec" style="margin-bottom:6px">More practical series</h3><p style="margin:0 0 16px;color:#6B6896;font-weight:500">Each episode starts with a real workplace problem, shows how AI solves it, and ends with something you try yourself.</p>' +
      '<div class="card" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:28px;align-items:start"><div><span class="pill" style="background:#FFF1BF;color:#6B4A00">Coming soon</span><h3 style="font-size:26px;margin:12px 0 6px">The AI-Powered Scrum Master</h3><p style="margin:0;color:#6B6896;line-height:1.55;font-weight:500">Flagship series 01. From everyday challenges to AI-powered solutions.</p></div>' +
      '<div style="display:flex;flex-direction:column;gap:8px">' + EPS.map(function (e, i) { return '<div style="display:flex;gap:12px;align-items:center;padding:10px 14px;border:1.5px solid #E4E1F7;border-radius:12px;font-weight:600;font-size:14px"><span style="width:28px;height:28px;border-radius:50%;background:#ECE8FF;color:#2A1D8F;display:grid;place-items:center;font:700 13px \'Bricolage Grotesque\'">' + (i + 1) + '</span>' + e + '</div>'; }).join("") + '</div></div></div>';
  }
  function mission() {
    var n = ST.solved.length, nx = nextCase();
    var rows = CASES.map(function (c, i) {
      var done = ST.solved.indexOf(i) >= 0, isn = i === nx, lock = !done && !isn;
      var pill = done ? ["Solved", "#0C6B49", "#D9F6EA"] : isn ? ["Up next", "#2A1D8F", "#ECE8FF"] : ["Locked", "#6B6896", "#EEF0F7"];
      return '<button class="cr' + (isn ? " nx" : "") + (lock ? " lk" : "") + '" ' + (lock ? 'aria-disabled="true"' : 'data-a="case" data-i="' + i + '"') + '><span class="cc" style="background:' + pill[2] + ';color:' + pill[1] + '">' + ic(done ? "check" : isn ? "play" : "lock", 20, 2.4) + '</span><span class="tx"><small>Case ' + (i + 1) + ' · about ' + c[3] + ' minutes</small><b>' + c[0] + '</b><span class="d">' + c[1] + '</span></span><span class="pill" style="background:' + pill[2] + ';color:' + pill[1] + '">' + pill[0] + '</span></button>';
    }).join("");
    return '<div class="crumb"><a data-a="dash">AI Detective</a><span>/</span><b style="color:#1B1740">Mission 01</b></div>' +
      '<div class="mh"><div><span class="chip">Week 1 mission</span><h1>Spot the repetitive task</h1><p>Something in your week keeps coming back. Find it, see how AI can take it on, and prove it with a small win.</p><div class="bar"><i style="width:' + Math.round(n / 7 * 100) + '%"></i></div><div style="font-size:13px;color:#6B6896;margin-top:6px;font-weight:600">' + n + ' of 7 cases solved</div></div><div class="pic">' + det(190) + '</div></div>' +
      '<div><h3 class="sec" style="margin-bottom:14px">The case files</h3><div class="cs">' + rows + '</div></div>' +
      '<div class="card" style="background:#FFF7DF;border-color:#F3D38F;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><b>Reward</b><span style="color:#6B6896;font-weight:500">Close the case to earn the Small win badge. Every solved case adds points.</span></div>';
  }
  function kase(i) {
    var c = CASES[i], done = ST.solved.indexOf(i) >= 0, note = ST.notes[i] || "";
    return '<div class="crumb"><a data-a="dash">AI Detective</a><span>/</span><a data-a="mission">Mission 01</a><span>/</span><b style="color:#1B1740">Case ' + (i + 1) + '</b></div>' +
      '<div><span class="pill" style="background:#ECE8FF;color:#2A1D8F">Case ' + (i + 1) + ' of 7</span> <span style="color:#6B6896;font-weight:600;font-size:14px;margin-left:8px">About ' + c[3] + ' minutes</span><h1 style="font-size:clamp(28px,3.8vw,40px);margin-top:12px">' + esc(c[0]) + '</h1></div>' +
      '<div class="vid"><svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="500" cy="40" r="170" fill="#241F6B"/><circle cx="80" cy="300" r="120" fill="#fff" opacity=".05"/></svg><div class="pb"><i>' + ic("play", 36) + '</i>Video for this case is coming soon</div></div>' +
      '<div class="cg"><div class="card"><h3 style="font-size:20px;margin-bottom:10px">What the detective will show you</h3><p style="margin:0;color:#4A4672;line-height:1.6;font-weight:500">' + esc(c[1]) + '</p></div>' +
      '<div class="chal"><span class="chip">Your challenge</span><p style="margin:12px 0 0;font-weight:700;line-height:1.5">' + esc(c[2]) + '</p></div></div>' +
      '<div class="card"><h3 style="font-size:20px;margin-bottom:12px">Your case notes</h3><textarea id="dxNote" placeholder="Write your answer here">' + esc(note) + '</textarea></div>' +
      '<div class="ft">' + (i > 0 ? '<button class="btn3" data-a="case" data-i="' + (i - 1) + '">&larr; Case ' + i + '</button>' : '<button class="btn3" data-a="mission">&larr; Mission 01</button>') +
      '<span class="r"></span>' + (done ? '<span class="pill" style="background:#D9F6EA;color:#0C6B49">Solved</span>' + (i < 6 ? '<button class="btn2" data-a="case" data-i="' + (i + 1) + '">Next case &rarr;</button>' : '<button class="btn2" data-a="prog">See your wins</button>') : '<button class="btn2" data-a="close" data-i="' + i + '">Close this case</button>') + '</div>';
  }
  function prog() {
    var n = ST.solved.length;
    var cards = badgeList().concat([["Team spark", "#BFE6C4", false], ["Series solved", "#FFB547", false]]);
    return topbar("Your investigation", "Achievements") +
      '<div class="g4"><div class="card"><b style="font:800 34px \'Bricolage Grotesque\'">' + ST.points + '</b><div style="color:#6B6896;font-weight:600;font-size:14px">Points</div></div><div class="card"><b style="font:800 34px \'Bricolage Grotesque\'">' + n + '</b><div style="color:#6B6896;font-weight:600;font-size:14px">Cases solved</div></div><div class="card"><b style="font:800 34px \'Bricolage Grotesque\'">' + badgeList().filter(function (b) { return b[2]; }).length + '</b><div style="color:#6B6896;font-weight:600;font-size:14px">Badges earned</div></div><div class="card"><b style="font:800 34px \'Bricolage Grotesque\'">' + (7 - n) + '</b><div style="color:#6B6896;font-weight:600;font-size:14px">Cases to go</div></div></div>' +
      '<div><h3 class="sec" style="margin-bottom:14px">Badges</h3><div class="bg6">' + cards.map(function (b) { return '<div class="card" style="' + (b[2] ? "" : "opacity:.5") + '"><i style="display:grid;place-items:center;width:64px;height:64px;border-radius:50%;margin:0 auto 10px;background:' + b[1] + '">' + ic("star", 30) + '</i><b style="font:700 16px \'Bricolage Grotesque\'">' + b[0] + '</b><div style="font-size:12px;color:#6B6896;font-weight:600;margin-top:2px">' + (b[2] ? "Earned" : "Not yet earned") + '</div></div>'; }).join("") + '</div></div>' +
      '<div><h3 class="sec" style="margin-bottom:14px">Team wall</h3><div class="card wall"><div class="wr"><span class="a">T</span><span style="flex:1"><b>Your team will show up here</b><div style="font-size:13px;color:#6B6896;font-weight:500">When teammates close Mission 01, their wins appear on this wall.</div></span></div></div></div>';
  }

  function render() {
    var main = view.n === "mission" ? mission() : view.n === "case" ? kase(view.c) : view.n === "prog" ? prog() : dash();
    root.innerHTML = sidebar(view.n) + '<main class="mn" id="dxMain"><div class="in">' + main + '</div></main>';
    var m = document.getElementById("dxMain"); if (m) m.scrollTop = 0;
  }
  function open(n, c) {
    view = { n: n || "dash", c: c || 0 };
    root.classList.remove("hidden"); render();
    try { history.replaceState(null, "", "#detective"); } catch (e) {}
  }
  function close() { root.classList.add("hidden"); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
  window.openDetective = open;

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"); if (!b) return;
    var a = b.dataset.a, i = +b.dataset.i;
    var ta = document.getElementById("dxNote");
    if (ta && view.n === "case") { ST.notes[view.c] = ta.value; save(); }
    if (a === "home" || a === "learn") return close();
    if (a === "soon") return toast("Coming soon");
    if (a === "close") {
      if (ST.solved.indexOf(i) < 0) { ST.solved.push(i); ST.points += i === 6 ? 100 : 20; save(); }
      view = { n: i === 6 ? "prog" : "mission", c: 0 }; render(); return toast(i === 6 ? "Case closed. Small win earned" : "Case " + (i + 1) + " solved");
    }
    view = { n: a, c: i || 0 }; render();
  });
  root.addEventListener("input", function (e) { if (e.target.id === "dxNote") { ST.notes[view.c] = e.target.value; save(); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !root.classList.contains("hidden")) close(); });

  /* ---------- Entry banner on the topics page ---------- */
  function banner() {
    var m = document.getElementById("main"); if (!m) return;
    if (m.querySelector("#dxBanner")) return;
    var cards = m.querySelectorAll(".tcard"); if (!cards.length) return;
    var host = cards[cards.length - 1].parentNode;
    var b = document.createElement("button"); b.id = "dxBanner"; b.type = "button";
    b.innerHTML = '<span class="chip">Practical series</span><span class="t"><b>AI Detective: Mission 01</b><span class="s">Find one repetitive task in your week and crack it with AI.</span></span><span class="go">Start mission</span>';
    b.onclick = function () { open("dash"); };
    host.parentNode.insertBefore(b, host.nextSibling);
  }
  new MutationObserver(banner).observe(document.body, { childList: true, subtree: true });
  banner();
  function fromHash() { if (location.hash === "#detective") { var t = setInterval(function () { var app = document.getElementById("app"); if (app && !app.classList.contains("hidden")) { clearInterval(t); open("dash"); } }, 400); setTimeout(function () { clearInterval(t); }, 20000); } }
  fromHash();
})();
