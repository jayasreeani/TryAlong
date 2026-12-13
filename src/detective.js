/* Try Along UI: cohesive design system, shell, state, accessibility, and AI Detective + Practical Series host. */
(function () {
  var DET = "";
  try {
    var _x = new XMLHttpRequest();
    _x.open("GET", "det.svg", false);
    _x.send();
    if (_x.status >= 200 && _x.status < 300) DET = _x.responseText;
  } catch (e) { DET = ""; }

  var ST = { solved: [], s: {}, notes: {}, points: 0 };
  try {
    var raw = JSON.parse(localStorage.getItem("ta-dx") || "null");
    if (raw && typeof raw === "object") ST = Object.assign(ST, raw);
    if (!Array.isArray(ST.solved)) ST.solved = [];
    if (!ST.s || typeof ST.s !== "object") ST.s = {};
    if (!ST.notes || typeof ST.notes !== "object") ST.notes = {};
    if (typeof ST.points !== "number") ST.points = 0;
  } catch (e) {}
  function save() { try { localStorage.setItem("ta-dx", JSON.stringify(ST)); } catch (e) {} }

  var CASES = [
    ["The briefing", "Meet the detective, read the mission and learn what counts as a repetitive task.", "Write down three things you do again and again at work.", 5],
    ["Spot your own task", "Pick the one task in your week that you would most like to hand off.", "Name your task in one sentence. Start it with a verb, like \u201CCopy\u201D, \u201CChase\u201D or \u201CSummarise\u201D.", 5],
    ["Measure it", "See how often the task happens, how long it takes and who it affects.", "Write how many times a week it happens and how many minutes each time takes.", 5],
    ["Find the clues", "Look at the steps inside the task and mark which ones are the same every time.", "List the steps. Put a tick next to each step that never changes.", 6],
    ["Pick a tool and write a prompt", "Match the steps to an AI tool and write your first prompt for it.", "Paste the first prompt you plan to try.", 6],
    ["Try it on your real task", "Run your prompt on a small, real piece of your task and compare.", "Write what the AI got right and what you had to fix.", 7],
    ["Close the case", "Report the time you saved and share your small win with the team.", "Write how many minutes you saved per week and one line for the team.", 4]
  ];

  var ICON = {
    home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/>',
    learn: '<path d="M3 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-7a3 3 0 0 0-3 3"/><path d="M21 5v13h-8"/>',
    chal: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    ach: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8"/>',
    prof: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    set: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flame: '<path d="M12 3c1.5 3.2 5 5.2 5 9.5a5 5 0 1 1-10 0c0-2.1 1-4.1 2.3-5.6.2 1.6 1.2 2.4 2.2 2.6C11 7.2 11.4 5 12 3z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
    logo: '<path d="M4 7h12M10 7v13"/><path d="M15 3.5 19.5 7 15 10.5"/>'
  };

  function ic(n, s, w) {
    s = s || 20;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 2.1) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[n] || "") + '</svg>';
  }
  function det(w) {
    if (!DET) return "";
    return DET.replace('width="300" height="318"', 'width="' + w + '" height="' + Math.round(w * 318 / 300) + '"');
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function userInfo() {
    var avEl = document.querySelector("#shTop .av");
    var dhEl = document.querySelector(".dhead h1");
    var email = "";
    try { email = (typeof ME !== "undefined" && ME && ME.email) || ""; } catch (e) {}
    if (!email) {
      var who = document.getElementById("whoEmail");
      if (who) email = (who.textContent || "").replace(/\s*\u00B7\s*admin$/, "").trim();
    }
    var first = "";
    if (dhEl && /^Welcome back,\s+/.test(dhEl.textContent || "")) {
      first = dhEl.textContent.replace(/^Welcome back,\s+/, "").trim();
    }
    if (!first && avEl && avEl.title && avEl.title.indexOf(" \u00B7 ") > 0) {
      first = avEl.title.split(" \u00B7 ")[0].trim().split(/\s+/)[0];
    }
    if (!first && email) {
      var nm = email.split("@")[0].split(/[._-]/)[0];
      if (nm) first = nm.charAt(0).toUpperCase() + nm.slice(1);
    }
    var init = (avEl && avEl.textContent && avEl.textContent.trim()) || "";
    if (!init || init === "?") {
      init = first ? first.slice(0, 2).toUpperCase() : "TA";
    }
    return { first: first, init: init, email: email };
  }

  /* ---------- Fonts & Unified Try Along Design System ---------- */
  if (!document.querySelector('link[data-ta-fonts]')) {
    var fl = document.createElement("link");
    fl.rel = "stylesheet";
    fl.setAttribute("data-ta-fonts", "1");
    fl.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Manrope:wght@500;600;700;800&display=swap";
    document.head.appendChild(fl);
  }

  var css = [
    /* Global Try Along tokens for both Practical Series and Course Library */
    'html[data-theme]{--ta-night:#15123F;--ta-violet:#5B3DF5;--ta-violet-hover:#4A2FD9;--ta-lemon:#FFD84D;--ta-ink:#1B1740;--ta-muted:#6B6896;--ta-muted-strong:#4E4A7A;--ta-bg:#F6F5FF;--ta-mint:#19B38A;--ta-mint-ink:#0B6B51;--ta-soft-violet:#ECE8FF;--ta-soft-mint:#D9F6EA;--ta-cream:#FFF8E6;--ta-border:#E4E1F7;--bg:#F6F5FF;--panel:#FFFFFF;--panel2:#F1EFFF;--edge:#E4E1F7;--ink:#1B1740;--muted:#6B6896;--dim:#8E8AB4;--cyan:#5B3DF5;--violet:#5B3DF5;--green:#19B38A;--amber:#9A6500}',
    'html[data-theme] body{font-family:Manrope,Inter,system-ui,-apple-system,sans-serif;background:#F6F5FF;background-image:none;color:#1B1740;-webkit-font-smoothing:antialiased}',
    'html[data-theme] h1,html[data-theme] h2,html[data-theme] h3,html[data-theme] .brand b{font-family:"Bricolage Grotesque",Manrope,sans-serif;letter-spacing:-.025em}',
    'html[data-theme] aside{background:#FFFFFF;border-right:1px solid #E4E1F7}',
    'html[data-theme] .btn{background:#5B3DF5;color:#FFFFFF;border-radius:14px;box-shadow:0 6px 18px rgba(91,61,245,.22)}',
    'html[data-theme] .btn:hover:not(:disabled){background:#4A2FD9;filter:none}',
    'html[data-theme] .btn.alt{background:#FFFFFF;color:#1B1740;border:1px solid #E4E1F7;box-shadow:none}',
    'html[data-theme] .mcard,html[data-theme] .box,html[data-theme] .stat,html[data-theme] .tcard,html[data-theme] .tamc,html[data-theme] .dpanel{border-radius:20px;border-color:#E4E1F7}',
    'html[data-theme] .kicker{color:#5B3DF5}',
    'html[data-theme] #shTop{background:rgba(255,255,255,.94);border-bottom:1px solid #E4E1F7}',
    'html[data-theme] #shTop .ta-back{display:inline-flex;align-items:center;gap:6px;background:#ECE8FF;color:#2A1D8F;border:0;border-radius:12px;padding:8px 14px;font-weight:700;font-size:13px;margin-left:8px}',
    'html[data-theme] #shTop .ta-back:hover{background:#DFD8FF}',
    'html[data-theme] #shTop .ta-back:focus-visible,html[data-theme] button:focus-visible{outline:3px solid #5B3DF5;outline-offset:2px}',

    /* Login page alignment with Try Along Night + Violet + Bricolage */
    '#gate.login .lhero{background:radial-gradient(circle at 88% 18%,rgba(255,216,77,.18),transparent 42%),radial-gradient(circle at 12% 10%,rgba(91,61,245,.42),transparent 52%),#15123F!important}',
    '#gate.login .lhero h2,#gate.login .card h1{font-family:"Bricolage Grotesque",Manrope,sans-serif!important;letter-spacing:-.025em}',
    '#gate.login #lb{border-radius:14px!important;background:#5B3DF5!important;color:#FFFFFF!important}',

    /* Learning Library entry banner to Practical Series */
    '#dxBanner{display:flex;align-items:center;gap:20px;margin-top:22px;background:radial-gradient(circle at 86% 24%,rgba(255,216,77,.18),transparent 46%),#15123F;color:#FFFFFF;border-radius:24px;padding:24px 28px;cursor:pointer;border:1px solid rgba(255,255,255,.1);width:100%;text-align:left;overflow:hidden;position:relative;box-shadow:0 14px 32px rgba(21,18,63,.16)}',
    '#dxBanner:hover{transform:translateY(-2px);box-shadow:0 18px 38px rgba(21,18,63,.24)}',
    '#dxBanner:focus-visible{outline:3px solid #5B3DF5;outline-offset:3px}',
    '#dxBanner .t{flex:1;min-width:200px}#dxBanner b{display:block;font:800 24px/1.15 "Bricolage Grotesque",sans-serif;letter-spacing:-.02em;margin-top:6px}#dxBanner span.s{display:block;color:#E1DCFF;font-size:14.5px;margin-top:4px;font-weight:500}',
    '#dxBanner .chip{display:inline-flex;background:#FFD84D;color:#1B1740;font-weight:800;font-size:12px;border-radius:999px;padding:5px 12px}',
    '#dxBanner .go{background:#FFD84D;color:#1B1740;font-weight:800;font-size:14px;border-radius:14px;padding:12px 20px;white-space:nowrap;display:inline-flex;align-items:center;gap:8px}',
    '@media (max-width:720px){#dxBanner{flex-direction:column;align-items:flex-start}}',

    /* ---------- Main Practical Series Shell (#dx) ---------- */
    '#dx{position:fixed;inset:0;z-index:50;display:flex;background:#F6F5FF;color:#1B1740;font-family:Manrope,system-ui,sans-serif}',
    '#dx.hidden{display:none}',
    '#dx *,#dx *::before,#dx *::after{box-sizing:border-box}',
    '#dx button{font:inherit;color:inherit;cursor:pointer;border:0;background:none}',
    '#dx button:focus-visible,#dx textarea:focus-visible{outline:3px solid #5B3DF5;outline-offset:2px}',
    '#dx .hero button:focus-visible,#dx .roll button:focus-visible{outline:3px solid #FFD84D;outline-offset:3px}',
    '#dx h1,#dx h2,#dx h3,#dx h4{font-family:"Bricolage Grotesque",Manrope,sans-serif;letter-spacing:-.025em;margin:0}',

    /* Left Sidebar (240px) */
    '#dx .sb{width:240px;flex:none;background:#FFFFFF;border-right:1px solid #E4E1F7;padding:22px 16px;display:flex;flex-direction:column;gap:6px;overflow-y:auto}',
    '#dx .brand-btn{display:flex;align-items:center;gap:11px;padding:4px 8px 22px;text-align:left;width:100%;border-radius:14px}',
    '#dx .brand-btn .logo{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#5B3DF5,#2A1D8F);color:#FFFFFF;display:grid;place-items:center;flex:none;box-shadow:0 6px 14px rgba(91,61,245,.26)}',
    '#dx .brand-btn b{display:block;font:800 20px/1.05 "Bricolage Grotesque",sans-serif;letter-spacing:-.03em;color:#1B1740}',
    '#dx .brand-btn small{display:block;font-size:11px;font-weight:700;color:#6B6896;margin-top:2px}',
    '#dx .nav{display:flex;flex-direction:column;gap:4px}',
    '#dx .mi{display:flex;align-items:center;gap:12px;padding:11px 13px;border-radius:14px;font-weight:700;font-size:14.5px;color:#4E4A7A;width:100%;text-align:left;transition:background .15s,color .15s}',
    '#dx .mi:hover{background:#F6F5FF;color:#1B1740}',
    '#dx .mi.on{background:#5B3DF5;color:#FFFFFF;box-shadow:0 8px 18px rgba(91,61,245,.26)}',
    '#dx .mi .ico{width:24px;height:24px;display:grid;place-items:center;flex:none}',
    '#dx .sb-foot{margin-top:auto;padding-top:16px}',
    '#dx .tag-card{background:radial-gradient(circle at 88% 12%,rgba(255,216,77,.22),transparent 48%),#15123F;border-radius:20px;padding:18px 16px;color:#FFFFFF}',
    '#dx .tag-card .sp{width:34px;height:34px;border-radius:11px;background:rgba(255,255,255,.12);color:#FFD84D;display:grid;place-items:center;margin-bottom:10px}',
    '#dx .tag-card p{margin:0;color:#E1DCFF;font-size:12.5px;font-weight:600;line-height:1.4}',
    '#dx .tag-card b{display:block;margin-top:4px;font:800 18px/1.15 "Bricolage Grotesque",sans-serif;color:#FFD84D;letter-spacing:-.02em}',

    /* Main Content Area (max 1100px) */
    '#dx .mn{flex:1;min-width:0;width:100%;overflow-y:auto;overflow-x:hidden;padding:28px clamp(16px,3.2vw,40px) 60px}',
    '#dx .in{max-width:1100px;width:100%;min-width:0;margin:0 auto;display:flex;flex-direction:column;gap:24px}',

    /* Top Bar */
    '#dx .top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}',
    '#dx .top h2{font-size:clamp(24px,3vw,30px);font-weight:800;color:#1B1740;line-height:1.15}',
    '#dx .top small{display:block;color:#6B6896;font-size:14px;font-weight:600;margin-top:3px}',
    '#dx .top-r{display:flex;gap:10px;align-items:center}',
    '#dx .pts{display:inline-flex;align-items:center;gap:6px;background:#FFF8E6;border:1px solid #F3DC9B;color:#5E4200;font-weight:800;font-size:13.5px;border-radius:999px;padding:8px 14px}',
    '#dx .av{width:42px;height:42px;border-radius:50%;background:#ECE8FF;border:1.5px solid #D9D1FF;color:#2A1D8F;display:grid;place-items:center;font:800 15px "Bricolage Grotesque",sans-serif;transition:transform .15s,border-color .15s}',
    '#dx .av:hover{border-color:#5B3DF5;transform:translateY(-1px)}',

    /* Hero Banner (Night #15123F, radius 28px, rich 3D detective artwork + tilted sticky notes + mission card) */
    '#dx .hero{position:relative;overflow:hidden;border-radius:28px;width:100%;min-width:0;background:#15123F;color:#FFFFFF;min-height:290px;padding:28px 26px 28px 300px;display:grid;grid-template-columns:minmax(0,1fr) 232px;align-items:center;gap:20px;box-shadow:0 20px 44px rgba(21,18,63,.18)}',
    '#dx .hero .hbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:left center;pointer-events:none}',
    '#dx .hero .hscrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(21,18,63,.04) 0%,rgba(21,18,63,.16) 22%,rgba(21,18,63,.86) 40%,rgba(21,18,63,.93) 100%);pointer-events:none}',
    '#dx .hero .cp{position:relative;z-index:2;width:100%;min-width:0;display:flex;flex-direction:column;gap:12px;align-items:flex-start}',
    '#dx .hero .paper-col{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px}',
    '#dx .paper-note{background:#FFFDF7;color:#1B1740;border-radius:14px;padding:16px 16px 15px;width:100%;transform:rotate(-1.8deg);box-shadow:0 14px 28px rgba(0,0,0,.32);border:1px solid #EFE7D4}',
    '#dx .paper-note h4{font-size:14px;font-weight:800;margin:0 0 10px;text-align:center;color:#1B1740}',
    '#dx .paper-item{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:#2E294E;margin-bottom:7px}',
    '#dx .paper-item:last-child{margin-bottom:0}',
    '#dx .check-gold{width:18px;height:18px;border-radius:999px;background:#FEF08A;color:#854D0E;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;flex:none}',
    '#dx .sticky-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}',
    '#dx .stnote{background:#FEF9C3;color:#1B1740;font-size:12px;font-weight:800;padding:6px 11px;border-radius:9px;box-shadow:0 6px 14px rgba(0,0,0,.22);transform:rotate(-2.5deg)}',
    '#dx .stnote:nth-child(2){background:#FFFDF7;transform:rotate(2deg)}',
    '#dx .stnote:nth-child(3){background:#FFD84D;transform:rotate(-1.5deg)}',
    '#dx .chip{display:inline-flex;align-items:center;gap:6px;background:#FFD84D;color:#1B1740;font-weight:800;font-size:12.5px;border-radius:999px;padding:5px 13px;letter-spacing:.01em}',
    '#dx .hero h1{font-size:clamp(34px,4.5vw,52px);font-weight:800;line-height:1.03;letter-spacing:-.035em;color:#FFFFFF}',
    '#dx .hero h1 em{font-style:normal;color:#FFD84D}',
    '#dx .hero p{margin:0;color:#E1DCFF;font-size:16px;line-height:1.55;font-weight:500;max-width:490px}',
    '#dx .hero-notes{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}',
    '#dx .hnote{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.18);color:#F6F5FF;font-size:12.5px;font-weight:700;padding:5px 11px;border-radius:10px;backdrop-filter:blur(4px)}',
    '#dx .hnote i{width:7px;height:7px;border-radius:50%;background:#FFD84D;display:inline-block}',
    '#dx .hero-act{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:4px}',
    '#dx .hero-meta{color:#D5CEFF;font-size:13px;font-weight:600}',

    /* Buttons (Lemon on dark, Violet on light, radius 14px) */
    '#dx .cta{display:inline-flex;align-items:center;justify-content:center;gap:9px;background:#FFD84D;color:#1B1740;font-weight:800;font-size:15px;border-radius:14px;padding:13px 22px;box-shadow:0 8px 20px rgba(255,216,77,.26);transition:transform .15s,background .15s,box-shadow .15s}',
    '#dx .cta:hover{background:#FFE270;transform:translateY(-1px)}',
    '#dx .cta.v{background:#5B3DF5;color:#FFFFFF;box-shadow:0 8px 20px rgba(91,61,245,.26)}',
    '#dx .cta.v:hover{background:#4A2FD9}',
    '#dx .btn2{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#5B3DF5;color:#FFFFFF;font-weight:800;border-radius:14px;padding:12px 22px;font-size:14.5px;box-shadow:0 6px 16px rgba(91,61,245,.22);transition:background .15s,transform .15s}',
    '#dx .btn2:hover{background:#4A2FD9;transform:translateY(-1px)}',
    '#dx .btn3{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#FFFFFF;color:#1B1740;border:1px solid #E4E1F7;border-radius:14px;padding:11px 18px;font-weight:700;font-size:14px;transition:border-color .15s,background .15s}',
    '#dx .btn3:hover{border-color:#5B3DF5;background:#F6F5FF}',

    /* Cards & Section Headers */
    '#dx .card{background:#FFFFFF;border:1px solid #E4E1F7;border-radius:22px;padding:22px;box-shadow:0 4px 18px rgba(27,23,64,.04)}',
    '#dx .sec-h{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:14px}',
    '#dx .sec-h h3{font-size:22px;font-weight:800;color:#1B1740}',
    '#dx .sec-h p{margin:3px 0 0;color:#6B6896;font-size:14px;font-weight:600}',
    '#dx .link-btn{color:#5B3DF5;font-weight:800;font-size:13.5px;padding:4px 2px;display:inline-flex;align-items:center;gap:5px;border-radius:8px}',
    '#dx .link-btn:hover{text-decoration:underline}',

    /* Home Middle Grid: Your Mission (Cream) + Your Progress (Ring) */
    '#dx .g2h{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:20px;align-items:stretch}',
    '#dx .ym{background:#FFF8E6;border:1px solid #EFE2BE;border-radius:24px;padding:0;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 4px 18px rgba(27,23,64,.04)}',
    '#dx .ym-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-right:22px;flex-wrap:wrap}',
    '#dx .ym-tab{display:inline-flex;align-items:center;gap:8px;background:#15123F;color:#FFD84D;font-weight:800;font-size:13px;padding:9px 20px 10px 18px;border-bottom-right-radius:18px}',
    '#dx .ym-steps{display:flex;align-items:center;gap:10px;padding:8px 0;min-width:160px}',
    '#dx .ym-steps .bar{width:110px;height:7px;background:#EDE2C4}',
    '#dx .ym-steps span{font-size:12.5px;font-weight:800;color:#4E4A7A;white-space:nowrap}',
    '#dx .ym-body{padding:20px 24px 24px;display:flex;align-items:center;gap:20px;flex:1}',
    '#dx .ym-emblem{width:104px;height:104px;border-radius:999px;background:#FFFFFF;border:4px solid #FDE68A;overflow:hidden;flex:none;box-shadow:0 10px 22px rgba(21,18,63,.12)}',
    '#dx .ym-emblem img{width:100%;height:100%;object-fit:cover;display:block}',
    '#dx .ym-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;align-items:flex-start}',
    '#dx .ym-meta{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;font-weight:700;color:#4E4A7A}',
    '#dx .ym-meta .mpill{background:#FFD84D;color:#1B1740;padding:3px 10px;border-radius:999px;font-weight:800}',
    '#dx .ym h2{font-size:clamp(22px,2.4vw,27px);line-height:1.15;color:#1B1740}',
    '#dx .ym p{margin:0;color:#4E4A7A;font-size:14.5px;line-height:1.5;max-width:480px}',

    /* Your Progress Ring Card */
    '#dx .yp{display:flex;flex-direction:column;justify-content:space-between;gap:16px;border-radius:24px}',
    '#dx .yp-head{display:flex;justify-content:space-between;align-items:center;gap:10px}',
    '#dx .yp-head h3{font-size:19px}',
    '#dx .rg{display:flex;align-items:center;gap:20px}',
    '#dx .ring{flex:none;width:108px;height:108px}',
    '#dx .rl{display:flex;flex-direction:column;gap:9px;flex:1;min-width:0}',
    '#dx .rl div{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:14px;color:#4E4A7A;border-bottom:1px solid #ECEAF9;padding-bottom:7px}',
    '#dx .rl div:last-child{border-bottom:0;padding-bottom:0}',
    '#dx .rl b{font:800 16px "Bricolage Grotesque",sans-serif;color:#1B1740}',
    '#dx .yp-note{display:flex;align-items:center;gap:10px;background:#ECE8FF;color:#1B1740;border-radius:14px;padding:11px 14px;font-size:13px;font-weight:700}',
    '#dx .yp-note span.ic{color:#5B3DF5;display:grid;place-items:center;flex:none}',

    /* Learning Series 3-Column Cards */
    '#dx .sg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}',
    '#dx .sc{text-align:left;padding:0;overflow:hidden;display:flex;flex-direction:column;width:100%;border-radius:22px;background:#FFFFFF;border:1px solid #E4E1F7;box-shadow:0 4px 18px rgba(27,23,64,.04);transition:transform .16s,border-color .16s,box-shadow .16s}',
    '#dx .sc:hover:not(.soon){transform:translateY(-3px);border-color:#5B3DF5;box-shadow:0 14px 30px rgba(91,61,245,.12)}',
    '#dx .sc.soon{opacity:.72;cursor:not-allowed;background:#FAF9FF}',
    '#dx .sc .cv{height:164px;position:relative;overflow:hidden;display:block;width:100%;background:#ECE8FF}',
    '#dx .sc .cv>img.art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .25s ease}',
    '#dx .sc:hover:not(.soon) .cv>img.art{transform:scale(1.04)}',
    '#dx .sc.soon .cv>img.art{filter:grayscale(.45) opacity(.85)}',
    '#dx .sc .cv .pp{position:absolute;left:14px;top:14px;z-index:2;box-shadow:0 4px 12px rgba(21,18,63,.18)}',
    '#dx .sc .bd2{padding:18px 20px 20px;display:flex;flex-direction:column;gap:8px;flex:1}',
    '#dx .sc h4{font-size:19px;font-weight:800;line-height:1.2;color:#1B1740}',
    '#dx .sc .bl{margin:0;color:#6B6896;font-size:13.5px;line-height:1.45;font-weight:500;flex:1}',
    '#dx .sc .meta{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:700;color:#4E4A7A;margin-top:6px}',
    '#dx .sc .bar{max-width:none;height:7px}',

    /* How every lesson works (connected 4-step card from preview) */
    '#dx .how-card{background:#FFFFFF;border:1px solid #E4E1F7;border-radius:22px;padding:24px 18px;box-shadow:0 4px 18px rgba(27,23,64,.04);display:grid;grid-template-columns:1fr 22px 1fr 22px 1fr 22px 1fr;align-items:center;gap:8px}',
    '#dx .how-step{text-align:center;padding:4px 6px;display:flex;flex-direction:column;align-items:center;gap:8px}',
    '#dx .how-circle{width:54px;height:54px;border-radius:999px;display:grid;place-items:center}',
    '#dx .how-step b{font:800 16px "Bricolage Grotesque",sans-serif;color:#1B1740}',
    '#dx .how-step p{margin:0;color:#6B6896;font-size:13px;line-height:1.4;font-weight:500}',
    '#dx .how-arrow{text-align:center;color:#A5B4FC;font-size:19px;font-weight:800}',
    '#dx .g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}',
    '#dx .st{display:flex;flex-direction:column;gap:10px;border-radius:20px;padding:18px}',
    '#dx .st-top{display:flex;align-items:center;justify-content:space-between}',
    '#dx .st-num{font:800 13px "Bricolage Grotesque",sans-serif;color:#6B6896}',
    '#dx .tile{width:46px;height:46px;border-radius:14px;display:grid;place-items:center}',
    '#dx .st b{font:800 17px "Bricolage Grotesque",sans-serif;color:#1B1740}',
    '#dx .st p{margin:0;color:#6B6896;font-size:13.5px;line-height:1.45;font-weight:500}',

    /* Progress Bars & Pills */
    '#dx .bar{height:8px;background:#E4E1F7;border-radius:999px;overflow:hidden;max-width:380px}',
    '#dx .bar i{display:block;height:100%;background:#19B38A;border-radius:999px;transition:width .3s ease}',
    '#dx .bar.v i{background:#5B3DF5}',
    '#dx .pill{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:800;border-radius:999px;padding:5px 12px;white-space:nowrap}',
    '#dx .pill.done{background:#D9F6EA;color:#0B6B51}',
    '#dx .pill.next{background:#ECE8FF;color:#2A1D8F}',
    '#dx .pill.soon{background:#FFFFFF;color:#5E4200;border:1px solid #E4E1F7}',
    '#dx .pill.live{background:#D9F6EA;color:#0B6B51}',

    /* Breadcrumb (accessible buttons) */
    '#dx .crumb{display:flex;align-items:center;gap:8px;font-size:13.5px;color:#6B6896;font-weight:700;flex-wrap:wrap}',
    '#dx .crumb .clink{color:#5B3DF5;font-weight:800;padding:2px 4px;border-radius:6px}',
    '#dx .crumb .clink:hover{text-decoration:underline}',

    /* Series Detail Screen */
    '#dx .mh{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(220px,.75fr);gap:24px;align-items:center;background:#FFFFFF;border:1px solid #E4E1F7;border-radius:24px;padding:28px 30px;box-shadow:0 4px 18px rgba(27,23,64,.04)}',
    '#dx .mh .pic{border-radius:20px;overflow:hidden;height:210px;display:flex;justify-content:center;align-items:center;position:relative;background:#ECE8FF;box-shadow:0 10px 24px rgba(21,18,63,.10)}',
    '#dx .mh .pic>img.art{width:100%;height:100%;object-fit:cover;display:block}',
    '#dx .mh h1{font-size:clamp(28px,3.6vw,40px);margin:12px 0 8px;line-height:1.08}',
    '#dx .mh p{margin:0 0 14px;color:#6B6896;font-size:15.5px;line-height:1.55;font-weight:500}',
    '#dx .mh .pmeta{display:flex;align-items:center;justify-content:space-between;max-width:380px;margin-top:8px;font-size:13px;font-weight:800;color:#0B6B51}',
    '#dx .cs{display:flex;flex-direction:column;gap:11px}',
    '#dx .cr{display:flex;align-items:center;gap:16px;background:#FFFFFF;border:1.5px solid #E4E1F7;border-radius:18px;padding:15px 18px;width:100%;text-align:left;transition:border-color .15s,transform .15s,box-shadow .15s}',
    '#dx .cr:hover{border-color:#5B3DF5;transform:translateY(-1px);box-shadow:0 8px 20px rgba(91,61,245,.08)}',
    '#dx .cr.nx{border-color:#5B3DF5;background:#FAF9FF;box-shadow:0 0 0 3px rgba(91,61,245,.1)}',
    '#dx .cc{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font:800 15px "Bricolage Grotesque",sans-serif}',
    '#dx .cr .tx{flex:1;min-width:0}',
    '#dx .cr b{display:block;font:800 17px/1.25 "Bricolage Grotesque",sans-serif;color:#1B1740}',
    '#dx .cr span.d{display:block;font-size:13.5px;color:#6B6896;font-weight:500;margin-top:3px;line-height:1.4}',
    '#dx .cr .rt{display:flex;align-items:center;gap:10px;flex:none}',
    '#dx .cr .mn-tag{font-size:12.5px;font-weight:700;color:#6B6896;white-space:nowrap}',

    /* Lesson Screen */
    '#dx .lhead{display:flex;flex-direction:column;gap:10px}',
    '#dx .lhead .ltags{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '#dx .lhead h1{font-size:clamp(28px,3.8vw,40px);line-height:1.1}',
    '#dx .lhead p{margin:0;color:#6B6896;font-size:16px;font-weight:500;max-width:740px}',
    '#dx .vid{aspect-ratio:16/9;max-height:420px;width:100%;border-radius:24px;background:#15123F;display:grid;place-items:center;position:relative;overflow:hidden;color:#FFFFFF;border:1px solid #E4E1F7;box-shadow:0 16px 36px rgba(21,18,63,.16)}',
    '#dx .vid .vbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.48) saturate(1.05);pointer-events:none}',
    '#dx .vid .vscrim{position:absolute;inset:0;background:radial-gradient(circle at center,rgba(21,18,63,.22),rgba(21,18,63,.72));pointer-events:none}',
    '#dx .vid .pb{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:20px}',
    '#dx .vid .pb i{width:78px;height:78px;border-radius:50%;background:#FFD84D;color:#1B1740;display:grid;place-items:center;box-shadow:0 12px 28px rgba(0,0,0,.35)}',
    '#dx .vid .pb b{font:800 18px "Bricolage Grotesque",sans-serif;color:#FFFFFF}',
    '#dx .vid .pb span{font-size:13.5px;color:#D9D3FF;font-weight:500}',
    '#dx .lgrid{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:20px;align-items:start}',
    '#dx .chal{background:#FFF8E6;border:1.5px solid #EFE0B4;border-radius:22px;padding:24px}',
    '#dx .chal .cmsg{margin:14px 0 0;font-weight:800;font-size:17px;line-height:1.5;color:#1B1740}',
    '#dx .ch3{display:flex;flex-direction:column;gap:10px;margin-top:18px}',
    '#dx .ch3 div{display:flex;gap:12px;align-items:center;font-weight:700;font-size:14.5px;color:#1B1740;background:rgba(255,255,255,.72);border:1px solid #EFE2BE;border-radius:14px;padding:10px 14px}',
    '#dx .ch3 b{width:28px;height:28px;border-radius:50%;background:#ECE8FF;color:#2A1D8F;display:grid;place-items:center;font:800 13px "Bricolage Grotesque",sans-serif;flex:none}',
    '#dx .notes-card{display:flex;flex-direction:column;gap:12px}',
    '#dx .notes-head{display:flex;justify-content:space-between;align-items:center;gap:8px}',
    '#dx .notes-head label{font:800 18px "Bricolage Grotesque",sans-serif;color:#1B1740}',
    '#dx .notes-saved{font-size:12px;font-weight:700;color:#0B6B51;background:#D9F6EA;padding:3px 10px;border-radius:999px}',
    '#dx textarea{width:100%;min-height:150px;background:#F6F5FF;border:1.5px solid #E4E1F7;border-radius:14px;padding:14px 16px;font:500 15px/1.55 Manrope,sans-serif;color:#1B1740;resize:vertical}',
    '#dx .ft{display:flex;gap:12px;flex-wrap:wrap;align-items:center;padding-top:4px}',
    '#dx .ft .r{margin-left:auto}',

    /* My Learning / Achievements Screen */
    '#dx .roll{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;border-radius:26px;padding:28px 32px;background:radial-gradient(circle at 86% 20%,rgba(255,216,77,.24),transparent 42%),linear-gradient(125deg,#15123F 0%,#3E28C8 58%,#5B3DF5 100%);color:#FFFFFF;box-shadow:0 16px 36px rgba(21,18,63,.16)}',
    '#dx .roll-l{display:flex;align-items:center;gap:18px}',
    '#dx .roll .rtro{width:62px;height:62px;border-radius:18px;background:rgba(255,255,255,.15);color:#FFD84D;display:grid;place-items:center;flex:none}',
    '#dx .roll h2{font-size:clamp(24px,3vw,32px);line-height:1.1}',
    '#dx .roll small{display:block;color:#E6E1FF;font-weight:600;font-size:15px;margin-top:4px}',
    '#dx .pr{display:flex;align-items:center;gap:16px;padding:16px 6px;border-bottom:1px solid #ECEAF9;width:100%;text-align:left;border-radius:12px;transition:background .15s}',
    '#dx .pr:hover{background:#F6F5FF}',
    '#dx .pr:last-child{border-bottom:0}',
    '#dx .pr .pi{width:76px;height:56px;border-radius:14px;overflow:hidden;flex:none;border:1px solid #E4E1F7;box-shadow:0 4px 10px rgba(21,18,63,.08)}',
    '#dx .pr .pi img{width:100%;height:100%;object-fit:cover;display:block}',
    '#dx .ach-card{text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;padding:22px 16px}',
    '#dx .ach-card.off{opacity:.58}',
    '#dx .ach-orb{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;color:#1B1740}',

    '#dx .toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#15123F;color:#FFFFFF;font-weight:700;font-size:14px;padding:12px 20px;border-radius:14px;z-index:75;box-shadow:0 14px 32px rgba(21,18,63,.35)}',

    /* Responsive (< 900px): sidebar becomes top scroll bar, grids become 1 column */
    '@media (max-width:900px){' +
      '#dx{flex-direction:column}' +
      '#dx .sb{width:100%;flex-direction:row;align-items:center;overflow-x:auto;scrollbar-width:none;padding:10px 14px;gap:8px;border-right:0;border-bottom:1px solid #E4E1F7}' +
      '#dx .sb::-webkit-scrollbar{display:none}' +
      '#dx .brand-btn{width:auto;padding:0 10px 0 0;border-right:1px solid #E4E1F7;border-radius:0;flex:none}' +
      '#dx .brand-btn small,#dx .sb-foot{display:none}' +
      '#dx .nav{flex-direction:row;gap:6px}' +
      '#dx .mi{width:auto;white-space:nowrap;padding:9px 12px;font-size:13.5px}' +
      '#dx .mn{padding:20px 16px 48px}' +
      '#dx .in>*{min-width:0;max-width:100%}' +
      '#dx .g2h,#dx .sg,#dx .g4,#dx .mh,#dx .lgrid{grid-template-columns:minmax(0,1fr)}' +
      '#dx .how-card{grid-template-columns:minmax(0,1fr);gap:16px}#dx .how-arrow{display:none}' +
      '#dx .hero{grid-template-columns:minmax(0,1fr);padding:210px 18px 26px;min-height:auto;gap:18px}' +
      '#dx .hero .hbg{height:200px;object-position:center 18%}' +
      '#dx .hero .hscrim{background:linear-gradient(180deg,rgba(21,18,63,.06) 0%,rgba(21,18,63,.18) 120px,#15123F 200px)}' +
      '#dx .hero .paper-note{transform:none}' +
      '#dx .hero h1{font-size:clamp(28px,7.5vw,38px)}' +
      '#dx .ym-top{padding-right:16px}#dx .ym-steps{padding:8px 16px 0;min-width:0;width:100%}#dx .ym-steps .bar{flex:1;width:auto}' +
      '#dx .ym-body{flex-direction:column;align-items:flex-start;padding:18px 18px 22px}' +
      '#dx .rg{flex-wrap:wrap;justify-content:center}' +
      '#dx .cr{flex-wrap:wrap}#dx .cr .rt{width:100%;justify-content:space-between;padding-left:58px}' +
    '}',

    /* Reduced motion accessibility */
    '@media (prefers-reduced-motion:reduce){' +
      '#dx *,#dxBanner,#dx .cr,#dx .sc,#dx .mi,#dx .cta,#dx .btn2,#dx .btn3,#dx .av{transition:none!important;transform:none!important;animation:none!important}' +
    '}'
  ].join("");

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- Overlay Host ---------- */
  var root = document.createElement("div");
  root.id = "dx";
  root.className = "hidden";
  root.setAttribute("role", "region");
  root.setAttribute("aria-label", "Try Along Practical Series");
  document.body.appendChild(root);

  var view = { n: "dash", c: 0, s: "scrum" };

  function toast(m) {
    var prev = root.querySelector(".toast");
    if (prev) prev.remove();
    var t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.textContent = m;
    root.appendChild(t);
    setTimeout(function () { t.remove(); }, 2400);
  }

  function badgeList() {
    var n = ST.solved.length;
    return [
      ["First lesson", "#FFD84D", n >= 1, "Complete 1 lesson"],
      ["Halfway there", "#ECE8FF", n >= 4, "Complete 4 lessons"],
      ["Series complete", "#D9F6EA", n >= 7, "Finish a full series"],
      ["5 day streak", "#FFE4EC", false, "Learn 5 days in a row"]
    ];
  }

  function sidebar(cur) {
    var items = [
      ["Home", "home", "dash"],
      ["Missions", "chal", "mission"],
      ["Learning Library", "learn", "learn"],
      ["Achievements", "ach", "prog"],
      ["Profile", "prof", "prof"]
    ];
    var on = cur === "case" ? "mission" : cur;
    return '<aside class="sb" aria-label="Primary navigation">' +
      '<button type="button" class="brand-btn" data-a="dash" aria-label="Try Along Home">' +
        '<span class="logo">' + ic("logo", 22, 2.5) + '</span>' +
        '<span><b>Try Along</b><small>Practical AI Learning</small></span>' +
      '</button>' +
      '<nav class="nav" aria-label="Main menu">' +
        items.map(function (i) {
          var active = on === i[2];
          return '<button type="button" class="mi' + (active ? " on" : "") + '"' +
            (active ? ' aria-current="page"' : "") +
            ' data-a="' + i[2] + '"><span class="ico">' + ic(i[1], 19, 2.1) + '</span>' + i[0] + '</button>';
        }).join("") +
      '</nav>' +
      '<div class="sb-foot"><div class="tag-card">' +
        '<span class="sp">' + ic("spark", 18, 2.2) + '</span>' +
        '<p>Real problems. Real AI.</p><b>Try along.</b>' +
      '</div></div>' +
    '</aside>';
  }

  function topbar(title, sub) {
    var u = userInfo();
    return '<header class="top">' +
      '<div><h2>' + esc(title) + '</h2>' + (sub ? '<small>' + esc(sub) + '</small>' : "") + '</div>' +
      '<div class="top-r">' +
        '<span class="pts" aria-label="' + ST.points + ' points">' + ic("star", 16, 2.2) + ST.points + ' pts</span>' +
        '<button type="button" class="av" data-a="prof" title="Open profile' + (u.email ? " \u00B7 " + esc(u.email) : "") + '" aria-label="Open profile">' + esc(u.init) + '</button>' +
      '</div>' +
    '</header>';
  }

  function bgScene() {
    var buildings = [
      [0, 145, 58], [62, 210, 56], [122, 128, 54], [180, 188, 60], [244, 112, 52],
      [300, 172, 58], [362, 224, 56], [422, 138, 60], [486, 198, 54], [544, 116, 58],
      [606, 178, 58], [668, 232, 60], [732, 152, 56], [792, 214, 62], [858, 132, 56],
      [918, 186, 60], [982, 222, 58], [1044, 158, 68]
    ];
    var rects = buildings.map(function (r, idx) {
      var op = r[0] < 600 ? ".48" : ".85";
      var win = (idx % 2 === 0 && r[1] > 140)
        ? '<rect x="' + (r[0] + 12) + '" y="' + (340 - r[1] + 20) + '" width="8" height="10" rx="2" fill="#FFD84D" opacity=".24"/>' +
          '<rect x="' + (r[0] + 28) + '" y="' + (340 - r[1] + 20) + '" width="8" height="10" rx="2" fill="#B8ACFF" opacity=".2"/>' +
          '<rect x="' + (r[0] + 12) + '" y="' + (340 - r[1] + 40) + '" width="8" height="10" rx="2" fill="#B8ACFF" opacity=".18"/>'
        : "";
      return '<rect x="' + r[0] + '" y="' + (340 - r[1]) + '" width="' + r[2] + '" height="' + r[1] + '" rx="4" fill="#1D1959" opacity="' + op + '"/>' + win;
    }).join("");
    return '<svg class="bg" viewBox="0 0 1112 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<defs><radialGradient id="taSpot" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD84D" stop-opacity=".34"/><stop offset="100%" stop-color="#FFD84D" stop-opacity="0"/></radialGradient></defs>' +
      rects +
      '<polygon points="880,0 990,0 1100,340 735,340" fill="#FFD84D" fill-opacity=".10"/>' +
      '<circle cx="932" cy="196" r="185" fill="url(#taSpot)"/>' +
      '<circle cx="660" cy="64" r="2.5" fill="#FFD84D" opacity=".75"/>' +
      '<circle cx="712" cy="42" r="2" fill="#B8ACFF" opacity=".65"/>' +
      '<circle cx="754" cy="86" r="3" fill="#FFD84D" opacity=".55"/>' +
    '</svg>';
  }

  /* Fallback placeholders overridden by series.js */
  function dash() { return ""; }
  function mission() { return ""; }
  function kase() { return ""; }
  function prog() { return ""; }
  function sid() { return view.s || "scrum"; }
  function closeCase() {}

  function render() {
    var main = view.n === "mission" ? mission()
      : view.n === "case" ? kase(view.c)
      : view.n === "prog" ? prog()
      : dash();
    root.innerHTML = sidebar(view.n) + '<main class="mn" id="dxMain" tabindex="-1"><div class="in">' + main + '</div></main>';
    var m = document.getElementById("dxMain");
    if (m) m.scrollTop = 0;
  }

  function open(n, c, s) {
    view = { n: n || "dash", c: c || 0, s: s || view.s || "scrum" };
    root.classList.remove("hidden");
    render();
    try { history.replaceState(null, "", "#series"); } catch (e) {}
  }

  function close(toHash) {
    root.classList.add("hidden");
    try { history.replaceState(null, "", location.pathname + location.search + (toHash || "")); } catch (e) {}
  }

  window.openDetective = open;
  window.openTryAlongSeries = open;

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]");
    if (!b || b.disabled || b.getAttribute("aria-disabled") === "true") return;
    var a = b.dataset.a;
    var i = +b.dataset.i;
    var ta = document.getElementById("dxNote");
    if (ta && view.n === "case") {
      ST.notes[sid() + view.c] = ta.value;
      save();
    }
    if (a === "learn") {
      close("#library");
      try { if (typeof home === "function") home(); } catch (err) {}
      return;
    }
    if (a === "prof") {
      close("#profile");
      if (typeof window.SH_PROFILE === "function") {
        window.SH_PROFILE();
      } else {
        toast("Sign in to view your profile");
      }
      return;
    }
    if (a === "close") return closeCase(i);
    view = { n: a, c: isNaN(i) ? 0 : i, s: b.dataset.s || view.s };
    render();
  });

  root.addEventListener("input", function (e) {
    if (e.target.id === "dxNote") {
      ST.notes[sid() + view.c] = e.target.value;
      save();
      var badge = document.getElementById("dxSaved");
      if (badge) badge.textContent = "Saved";
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !root.classList.contains("hidden")) {
      var wel = document.getElementById("shWel");
      var intro = document.getElementById("shIntro");
      if ((wel && wel.classList.contains("on")) || (intro && intro.classList.contains("on"))) return;
      close("#library");
    }
  });

  /* Inject "Back to Practical Series" button into Course Library top bar (#shTop) */
  function syncTopNav() {
    var tb = document.getElementById("shTop");
    if (!tb || tb.querySelector(".ta-back")) return;
    var brand = tb.querySelector(".tb");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ta-back";
    btn.innerHTML = ic("back", 15, 2.4) + "Practical Series";
    btn.onclick = function () { open("dash"); };
    if (brand && brand.nextSibling) tb.insertBefore(btn, brand.nextSibling);
    else tb.prepend(btn);
  }

  function banner() {}

  /* Auto-open Practical Series Home when user signs in (unless deep-linking to a course lesson or #library) */
  var autoOpened = false;
  function checkAutoOpen() {
    syncTopNav();
    banner();
    if (autoOpened) return;
    var app = document.getElementById("app");
    if (!app || app.classList.contains("hidden")) return;
    autoOpened = true;
    var h = location.hash || "";
    if (/^#lesson-/i.test(h) || h === "#library" || h === "#profile") return;
    open("dash");
  }

  function startApp() {
    new MutationObserver(checkAutoOpen).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    checkAutoOpen();
  }
})();
