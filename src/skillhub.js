/* SkillHub look & feel: rebrand + refined dark theme. Loaded after courses.js; app-core.js and courses.js are unchanged. */
(function () {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap";
  document.head.appendChild(link);

  const fav = document.querySelector('link[rel="icon"]');
  if (fav) fav.href = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#8b7bff'/><stop offset='1' stop-color='#38d9f5'/></linearGradient></defs><rect width='64' height='64' rx='14' fill='url(#g)'/><text x='32' y='44' font-size='34' font-family='Arial' font-weight='900' text-anchor='middle' fill='#0a0e1f'>S</text></svg>");

  const css = document.createElement("style");
  css.textContent = `
:root{--sh1:#141a3a;--sh2:#10152e;--shline:#232b57;--shglass:rgba(10,14,31,.82);--shpill:#d8dcf5;--shsoft:#c9c2ff;--onv:#0a0e1f;--shk:#7ee0c3;--shhi:rgba(139,123,255,.07);--shcont:linear-gradient(135deg,#221d63,#141a3a);--shcontb:#3a3590;--shbtn:linear-gradient(135deg,#8b7bff,#38d9f5);--shbtnt:#0a0e1f}
html[data-theme="light"]{--bg:#f3f5fb;--panel:#ffffff;--panel2:#edf0f9;--edge:#dce1f0;--ink:#141a33;--muted:#566080;--dim:#8590b0;--cyan:#0a88ab;--violet:#5b3df5;--amber:#b36200;--green:#0e9b6b;--red:#d03b3b;
--sh1:#ffffff;--sh2:#fbfcff;--shline:#e1e5f2;--shglass:rgba(255,255,255,.86);--shpill:#2a3157;--shsoft:#5b3df5;--onv:#ffffff;--shk:#0a7f63;--shhi:rgba(91,61,245,.06);--shcont:linear-gradient(135deg,#ece8ff,#f4f8ff);--shcontb:#cfc6ff;--shbtn:linear-gradient(135deg,#5b3df5,#0a88ab);--shbtnt:#ffffff;color-scheme:light}
html[data-theme="light"] body{background-image:radial-gradient(ellipse at 8% -10%,rgba(91,61,245,.10),transparent 55%),radial-gradient(ellipse at 100% 110%,rgba(10,136,171,.08),transparent 50%)}
html[data-theme="light"] aside{background:rgba(255,255,255,.92)}
html[data-theme="light"] table.t td{border-bottom-color:var(--edge)}
html[data-theme="light"] table.t tr:hover td{background:var(--panel2)}
html[data-theme="light"] .ctrls input[type=date]{color-scheme:light}
html[data-theme="light"] .les.done .st,html[data-theme="light"] .dl.done .st,html[data-theme="light"] .toast{color:#fff}
html[data-theme="light"] .tab.on,html[data-theme="light"] .badge.today{color:#fff}
html[data-theme="light"] .newb,html[data-theme="light"] .task .pill{color:#fff}
body{font-family:Inter,"Segoe UI",system-ui,sans-serif;transition:background-color .2s,color .2s}
h1,h2,.brand b,.stat b{font-family:"Space Grotesk",Inter,sans-serif;letter-spacing:-.02em}
aside{background:rgba(10,14,31,.88)}
.brand b{font-size:0!important;line-height:1.2}
.brand b::before{content:"SkillHub";font-size:20px;font-weight:700;letter-spacing:-.01em}
.brand span{font-size:11px;letter-spacing:.06em;text-transform:uppercase;font-weight:600}
.logo{font-size:0!important;border-radius:11px}
.logo::after{content:"S";font-size:20px;font-weight:800;font-family:"Space Grotesk",sans-serif}
.btn{border-radius:12px;background:var(--shbtn);color:var(--shbtnt);box-shadow:0 6px 22px rgba(91,61,245,.22)}
.btn:hover:not(:disabled){filter:brightness(1.08)}
.btn.alt{background:var(--panel2);color:var(--ink);box-shadow:none}
.kicker{color:var(--shk)}
h1{font-weight:700}
.lead{line-height:1.6}
.stat{border-radius:16px;background:linear-gradient(180deg,var(--sh1),var(--sh2))}
.path,.box,.day,.todaycard{border-radius:20px;background:linear-gradient(180deg,var(--sh1),var(--sh2))}
.cpick{border-radius:14px}
.les.on{box-shadow:inset 3px 0 0 var(--violet)}
.player{border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.25)}
.who{font-size:12px}
.tkbar{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 14px}
.tkp{border:1px solid var(--edge);background:var(--sh1);color:var(--shpill);border-radius:99px;padding:7px 15px;font-size:13px;font-weight:600}
.tkp:hover{border-color:var(--violet)}
.tkp.on{background:var(--violet);border-color:var(--violet);color:var(--onv)}
.themebtn{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;border:1px solid var(--edge);background:var(--sh1);color:var(--shpill);padding:0}
.themebtn:hover{border-color:var(--violet)}
.themebtn svg{width:18px;height:18px}
.who .themebtn{width:auto;height:auto;border-radius:8px;padding:6px 10px;display:inline-flex;gap:8px;align-items:center;font-size:12px;color:var(--muted)}

.app.home{grid-template-columns:1fr}
.app.home aside,.app.home .menu{display:none}
.app:not(.home) #shTop{display:none}
#shTop{position:sticky;top:0;z-index:6;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:14px clamp(18px,4vw,56px);background:var(--shglass);backdrop-filter:blur(10px);border-bottom:1px solid var(--edge)}
#shTop .tb{display:flex;align-items:center;gap:10px;background:none;border:0;padding:0}
#shTop .tb .lg{width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,#8b6cff,#38d9f5);display:grid;place-items:center;color:#0a0e1f;font:700 19px "Space Grotesk",sans-serif}
#shTop .tb b{font:700 20px "Space Grotesk",sans-serif;letter-spacing:-.01em}
#shTop .pills{display:flex;gap:8px;flex-wrap:wrap;margin-left:12px}
#shTop .pl{border:1px solid var(--edge);background:var(--sh1);color:var(--shpill);border-radius:99px;padding:8px 16px;font-size:14px;font-weight:600}
#shTop .pl:hover{border-color:var(--violet)}
#shTop .pl.on{background:var(--violet);border-color:var(--violet);color:var(--onv)}
#shTop .sp{flex:1}
#shTop .tl{background:none;border:0;color:var(--muted);font-size:14px;font-weight:600;padding:8px 6px}
#shTop .tl:hover{color:var(--ink)}
#shTop .av{width:36px;height:36px;border-radius:50%;background:var(--panel2);color:var(--shsoft);font-weight:700;display:grid;place-items:center;font-size:13px;border:0}
.app.home main{max-width:1180px;margin:0 auto;padding-top:28px}
.app.home .hero{grid-template-columns:1fr;margin-bottom:10px}
.app.home #main>.todaycard{display:none}
.dash{display:flex;flex-direction:column;gap:20px}
.dhead h1{font-size:clamp(30px,4vw,44px);line-height:1.1;margin:6px 0 6px}
.dhead .lead{margin:0;max-width:620px}
.dpanel{background:linear-gradient(180deg,var(--sh1),var(--sh2));border:1px solid var(--shline);border-radius:18px;padding:22px}
html[data-theme="light"] .dpanel{box-shadow:0 1px 2px rgba(20,26,51,.04),0 8px 24px rgba(20,26,51,.05)}
.dstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
.dpanel.st{display:flex;flex-direction:column;gap:4px;padding:18px 20px}
.dpanel.st b{font:700 32px "Space Grotesk",sans-serif;letter-spacing:-.02em}
.dpanel.st span{color:var(--muted);font-size:13px;font-weight:600}
.dcont{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;border-color:var(--shcontb);background:var(--shcont)}
.dcont h2{margin:6px 0 12px;font-size:22px}
.dcont>div{flex:1;min-width:260px}
.dbar{height:8px;border-radius:99px;background:rgba(127,127,160,.22);overflow:hidden;max-width:420px}
.dbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#8b7bff,#38d9f5)}
.dsub{font-size:13px;color:var(--muted);margin-top:8px}
.dph h2{margin:0 0 12px;font-size:20px}
.dlist{display:flex;flex-direction:column}
.dtrack{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding:16px 0 6px}
.drow{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--shline);padding:14px 4px;color:inherit;font:inherit;cursor:pointer;border-radius:0}
.drow:hover{background:var(--shhi)}
.drow.lk .dtx b,.drow.lk .dcnt{opacity:.7}
.drow.soon{cursor:default;opacity:.6}.drow.soon:hover{background:none}
.dtile{flex:none;position:relative;width:60px;height:60px;border-radius:16px;overflow:hidden;box-shadow:0 8px 20px rgba(20,20,60,.28);display:grid;place-items:center;color:#fff}
.dtile.soon{width:44px;height:44px;border-radius:12px;background:var(--panel2);color:var(--muted);box-shadow:none}
.dtile .ic{display:grid;place-items:center;width:100%;height:100%;font-style:normal}
.dtile .ic svg{width:32px;height:32px;position:relative}
.dtile.big{width:84px;height:84px;border-radius:22px}.dtile.big .ic svg{width:46px;height:46px}
.dtile::before{content:"";position:absolute;inset:0;opacity:.35}
.t-ai{background:linear-gradient(135deg,#7c5cff,#3b2bb8)}.t-ai::before{background:radial-gradient(circle at 80% 15%,rgba(255,255,255,.55),transparent 45%),radial-gradient(rgba(255,255,255,.35) 1px,transparent 1.5px) 0 0/9px 9px}
.t-python{background:linear-gradient(135deg,#1d8fd1,#154a8a 70%,#e3b730 140%)}.t-python::before{background:repeating-linear-gradient(135deg,rgba(255,255,255,.28) 0 2px,transparent 2px 9px)}
.t-k401{background:linear-gradient(135deg,#17a08a,#0b5b4f)}.t-k401::before{background:repeating-linear-gradient(0deg,rgba(255,255,255,.3) 0 2px,transparent 2px 10px),radial-gradient(circle at 85% 10%,rgba(255,224,130,.6),transparent 40%)}
.t-salesforce{background:linear-gradient(135deg,#1fb1f0,#0a5ea8)}.t-salesforce::before{background:radial-gradient(circle at 20% 90%,rgba(255,255,255,.5),transparent 40%),radial-gradient(circle at 80% 10%,rgba(255,255,255,.4),transparent 35%)}
.dtile.soon::before{display:none}
html[data-theme="light"] .dtile.lk{filter:saturate(.2);opacity:.6}
.dtile.lk{filter:saturate(.25) brightness(.8);box-shadow:none}
.dtile .lkb{position:absolute;right:3px;bottom:3px;width:22px;height:22px;border-radius:50%;background:#10152e;color:#ffb547;display:grid;place-items:center;font-style:normal}
.dtx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.dtx b{font-size:15px}
.dtx span{font-size:13px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dcnt{font-size:13px;color:var(--muted);white-space:nowrap}
.dchip{font-size:12px;font-weight:700;border-radius:99px;padding:4px 10px;white-space:nowrap}
.c-ok{background:rgba(52,200,140,.16);color:var(--green)}.c-part{background:rgba(255,181,71,.18);color:var(--amber)}.c-new{background:rgba(139,123,255,.18);color:var(--shsoft)}.c-soon{background:var(--panel2);color:var(--muted)}.c-lock,.c-wait{background:rgba(255,181,71,.16);color:var(--amber)}
.dgo{color:var(--muted);display:grid;place-items:center}
.tgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.tcard{display:flex;flex-direction:column;text-align:left;padding:0;border:1px solid var(--shline);border-radius:18px;background:linear-gradient(180deg,var(--sh1),var(--sh2));overflow:hidden;color:inherit;transition:transform .15s,box-shadow .15s,border-color .15s}
html[data-theme="light"] .tcard,html[data-theme="light"] .kcard{box-shadow:0 1px 2px rgba(20,26,51,.05),0 8px 24px rgba(20,26,51,.06)}
.tcard:hover,.kcard:hover{transform:translateY(-3px);border-color:var(--violet)}
.tcard.sel{border-color:var(--violet);box-shadow:0 0 0 3px rgba(91,61,245,.22)}
.tcov,.kcov{position:relative;display:block;aspect-ratio:16/9;overflow:hidden;background:var(--panel2)}
.tcov>svg,.kcov>svg,.dtile.big svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.tbody,.kbody{display:flex;flex-direction:column;gap:3px;padding:14px 16px 16px}
.tbody b{font:700 18px "Space Grotesk",sans-serif}
.tbody span{font-size:13px;color:var(--muted)}
.tbody small,.kbody small{font-size:12px;font-weight:700;color:var(--muted)}
.tlock{position:absolute;top:10px;left:10px;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:rgba(15,20,45,.78);color:#fff;font-style:normal;box-shadow:0 2px 8px rgba(0,0,0,.3)}
.tlock span{display:none}
.tlock svg{width:18px;height:18px}
.kgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.kcard{display:flex;flex-direction:column;text-align:left;padding:0;border:1px solid var(--shline);border-radius:18px;background:linear-gradient(180deg,var(--sh1),var(--sh2));overflow:hidden;color:inherit;transition:transform .15s,box-shadow .15s,border-color .15s}
.kcard.sel{border-color:var(--violet)}
.kcard.soon{opacity:.6;cursor:default}.kcard.soon:hover{transform:none;border-color:var(--shline)}
.kbody b{font:700 17px "Space Grotesk",sans-serif;line-height:1.25}
.kbody span{font-size:13px;color:var(--muted)}
.kbar{display:block;height:6px;border-radius:99px;background:rgba(127,127,160,.22);overflow:hidden;margin-top:8px}
.kbar i{display:block;height:100%;background:linear-gradient(90deg,#8b7bff,#38d9f5);border-radius:99px}
.kchip{position:absolute;left:12px;bottom:12px;font-size:12px;font-weight:700;border-radius:99px;padding:4px 10px;background:rgba(255,255,255,.95);color:#1b2147}
.kchip.c-lock,.kchip.c-wait{background:#fff3d6;color:#8a5200}.kchip.c-ok{background:#d9f7ea;color:#0a6b49}.kchip.c-part{background:#fff3d6;color:#8a5200}.kchip.c-new{background:#ece8ff;color:#4a2fe0}
.soonin{position:absolute;inset:0;display:grid;place-items:center;color:var(--muted)}
.dsec h2{margin:6px 0 0;font-size:22px}
.dnum{flex:none;width:36px;height:36px;border-radius:10px;background:var(--panel2);display:grid;place-items:center;font-weight:800;color:var(--muted)}
.dtile.big{width:136px;height:76px;border-radius:14px}
.dtile.big::before{display:none}
.dtile.soon{display:none}
@media (max-width:700px){.dtile.big{display:none}}
@media (max-width:700px){.dcnt{display:none}.dtx span{white-space:normal}}
@media (max-width:900px){#shTop .pills{margin-left:0;width:100%;order:3}.app.home main{padding-top:16px}}`;
  document.head.appendChild(css);

  // Page title: "<Course> · SkillHub"
  const t = document.querySelector("title");
  if (t) {
    const fix = () => { const v = t.textContent; if (!/SkillHub$/.test(v)) { const n = v.replace(/\s*[–-]\s*Course$/, "") + " · SkillHub"; if (n !== v) t.textContent = n; } };
    new MutationObserver(fix).observe(t, { childList: true, characterData: true, subtree: true });
    fix();
  }

  const ROADMAP = { k401: ["Participant portal", "Plan sponsor portal", "Employer portal", "Advisor portal"] };
  let TRACKS = null;
  const loadTracks = async () => { if (TRACKS) return TRACKS; try { const r = await sb.from("modules").select("n,track,track_sort,course_id"); TRACKS = {}; (r.data || []).forEach(x => TRACKS[x.n] = x); } catch (e) { TRACKS = {}; } return TRACKS; };


  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const curTheme = () => document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const setTheme = t => { document.documentElement.setAttribute("data-theme", t); try { localStorage.setItem("sh-theme", t); } catch (e) {} document.querySelectorAll(".themebtn").forEach(paintToggle); };
  const paintToggle = b => { const dark = curTheme() === "dark"; b.innerHTML = (dark ? SUN : MOON) + (b.dataset.label ? "<span>" + (dark ? "Light mode" : "Dark mode") + "</span>" : ""); b.title = dark ? "Switch to light mode" : "Switch to dark mode"; b.setAttribute("aria-label", b.title); };
  const mkToggle = label => { const b = document.createElement("button"); b.className = "themebtn"; if (label) b.dataset.label = "1"; b.onclick = () => setTheme(curTheme() === "dark" ? "light" : "dark"); paintToggle(b); return b; };
  { const who = document.querySelector("#side .who"); if (who) who.insertBefore(mkToggle(true), who.firstChild); }
  const side = document.getElementById("side");
  const relabel = () => document.querySelectorAll("#coursePick button").forEach(b => { if (b.textContent === "AI for IT") b.textContent = "AI"; });
  if (side) { new MutationObserver(relabel).observe(side, { childList: true, subtree: true }); relabel(); }

  const signOutNow = async () => {
    try { await Promise.race([sb.auth.signOut({ scope: "local" }), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
    try { Object.keys(localStorage).filter(k => /^sb-.*-auth-token/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
    try { location.hash = ""; } catch (e) {}
    location.reload();
  };
  { const so = document.getElementById("soBtn"); if (so) so.onclick = signOutNow; }
  function topbar() {
    const app = document.getElementById("app"); if (!app) return;
    let tb = document.getElementById("shTop");
    if (!tb) { tb = document.createElement("div"); tb.id = "shTop"; const col = document.getElementById("main").parentNode; col.insertBefore(tb, col.firstChild); }
    const adm = document.getElementById("adminBtn"), showAdmin = adm && !adm.classList.contains("hidden");
    const mail = ((document.getElementById("whoEmail") || {}).textContent || "").replace(/\s*·\s*admin$/, "");
    const init = (mail.split("@")[0] || "?").slice(0, 2).toUpperCase();
    tb.innerHTML = '<button class="tb" data-act="home" aria-label="SkillHub home"><span class="lg">S</span><b>SkillHub</b></button><span class="sp"></span><button class="tl" data-act="plan">My plan</button>' + (showAdmin ? '<button class="tl" data-act="admin">Admin</button>' : "") + '<span class="tgs"></span><button class="tl" data-act="out">Sign out</button><button class="av" title="' + mail.replace(/"/g, "") + '" aria-label="Account">' + init + "</button>";
    tb.querySelector(".tgs").replaceWith(mkToggle(false));
    tb.querySelector('[data-act="home"]').onclick = () => { const h = document.querySelector("aside .brand"); if (h) h.click(); else home(); };
    tb.querySelector('[data-act="plan"]').onclick = () => document.getElementById("planBtn").click();
    const a = tb.querySelector('[data-act="admin"]'); if (a) a.onclick = () => adm.click();
    tb.querySelector('[data-act="out"]').onclick = signOutNow;
  }
  const leaveHome = fn => function () { const a = document.getElementById("app"); if (a) a.classList.remove("home"); return fn.apply(this, arguments); };
  ["go", "lockedView", "planView", "adminView"].forEach(n => { try { if (typeof window[n] === "function") window[n] = leaveHome(window[n]); } catch (e) {} });


  const TOPIC = { ai: "AI", python: "Python", k401: "401(k)", salesforce: "Salesforce" };
  const TAG = { ai: "From AI basics to agentic AI and Claude", python: "From print() to object-oriented code", k401: "How a 401(k) account starts and runs", salesforce: "Salesforce at work" };
  const ORDER = ["ai", "python", "k401", "salesforce"];
  const LOCK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  const ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  const scene = (topic, track) => (window.SH_SCENE ? window.SH_SCENE(topic, track) : "");
  const prev = home;
  home = function () {
    const r = prev.apply(this, arguments);
    const appEl = document.getElementById("app"); if (appEl) appEl.classList.add("home");
    topbar();
    if (!MODULES.length && isAdmin()) return r;
    let cur = "ai"; try { cur = localStorage.getItem("course") || "ai"; } catch (e) {}
    const main = document.getElementById("main"); if (main) main.innerHTML = '<div class="dash"><div class="hint">Loading your dashboard…</div></div>';
    loadTracks().then(T => { if (document.querySelector("#main .dash")) build(cur, T); });
    return r;
  };
  const modOpen = m => unlocked(m.n);
  const modStats = m => { const real = m.lessons.filter(x => !x[2].intro), avail = real.filter(([id]) => VIDEOS[id]).length, md = real.filter(([id]) => VIDEOS[id] && done[id]).length; return { real: real.length, avail, md }; };
  const chipFor = (open, avail, md, pending) => !open ? (pending ? ["Requested", "wait"] : ["Locked", "lock"]) : !avail ? ["Coming soon", "soon"] : md === avail ? ["Completed", "ok"] : md ? [md + " of " + avail + " done", "part"] : ["Start", "new"];
  const openModule = n => { const m = modByN(n); if (!m) return; if (!unlocked(m.n)) return lockedView(m.n); const first = m.lessons.find(([id, , o]) => VIDEOS[id] && !o.intro && !done[id]) || m.lessons.find(([id]) => VIDEOS[id]); if (first) go(first[0]); else toast("Module " + m.n + " lessons are coming soon"); };
  function build(cur, T) {
    const main = document.getElementById("main"); if (!main) return;
    const nDone = READY.filter(l => done[l.id]).length;
    const next = READY.find(l => !done[l.id]) || READY[0];
    const nm = (ME.email || "").split("@")[0].split(/[._-]/)[0]; const name = nm ? nm.charAt(0).toUpperCase() + nm.slice(1) : "";
    const pct = READY.length ? Math.round(nDone / READY.length * 100) : 0;
    const allMods = Object.values(T);
    const courseIds = ORDER.filter(id => allMods.some(x => x.course_id === id) || id === cur);
    // topic cards
    const topicCards = courseIds.map(id => {
      const mine = allMods.filter(x => x.course_id === id), open = mine.filter(x => unlocked(x.n)).length, locked = !open && !isAdmin();
      return '<button class="tcard' + (id === cur ? " sel" : "") + (locked ? " lk" : "") + '" data-course="' + id + '"><span class="tcov">' + scene(id) + (locked ? '<em class="tlock">' + LOCK + '<span>Locked</span></em>' : "") + '</span><span class="tbody"><b>' + esc(TOPIC[id] || id) + '</b><span>' + esc(TAG[id] || "") + '</span><small>' + (mine.length ? (locked ? "No access yet" : open + " of " + mine.length + " modules open") : "Coming soon") + '</small></span></button>';
    }).join("");
    // tracks of current topic
    const groups = []; const byName = {};
    MODULES.slice().sort((a, b) => ((T[a.n] || {}).track_sort ?? 99) - ((T[b.n] || {}).track_sort ?? 99) || a.n - b.n).forEach(m => { const tn = (T[m.n] || {}).track || m.title; if (!byName[tn]) { byName[tn] = { name: tn, mods: [] }; groups.push(byName[tn]); } byName[tn].mods.push(m); });
    const trackCards = groups.map((g, gi) => {
      let avail = 0, md = 0, real = 0, open = false, pending = false;
      g.mods.forEach(m => { const st = modStats(m); real += st.real; if (modOpen(m)) { open = true; avail += st.avail; md += st.md; } else if (REQS[m.n] === "pending") pending = true; });
      const chip = chipFor(open, avail, md, pending), lk = !open;
      const pc = avail ? Math.round(md / avail * 100) : 0;
      return '<button class="kcard' + (lk ? " lk" : "") + '" data-g="' + gi + '"><span class="kcov">' + scene(cur, g.name) + (lk ? '<em class="tlock">' + LOCK + '</em>' : "") + '<span class="kchip c-' + chip[1] + '">' + chip[0] + '</span></span><span class="kbody"><small>' + esc(TOPIC[cur] || "") + '</small><b>' + esc(g.name) + '</b><span>' + g.mods.length + (g.mods.length > 1 ? " modules" : " module") + ' · ' + (lk ? real : avail) + ' lessons</span>' + (!lk && avail ? '<i class="kbar"><i style="width:' + pc + '%"></i></i>' : "") + '</span></button>';
    }).join("");
    const soon = (ROADMAP[cur] || []).map(n => '<div class="kcard soon"><span class="kcov"><span class="soonin">' + LOCK + '</span></span><span class="kbody"><small>' + esc(TOPIC[cur] || "") + '</small><b>' + esc(n) + '</b><span>Coming soon</span></span></div>').join("");
    const cont = next ? '<div class="dpanel dcont"><span class="dtile big">' + scene(cur, (T[next.m] || {}).track) + '</span><div><div class="kicker">' + (nDone ? "Continue learning" : "Start learning") + '</div><h2>' + esc(next.id + " " + next.t) + '</h2><div class="dbar"><i style="width:' + pct + '%"></i></div><div class="dsub">' + nDone + ' of ' + READY.length + ' lessons complete</div></div><button class="btn" id="startBtn">' + (nDone ? "Continue" : "Start") + ' →</button></div>' : '<div class="dpanel dcont"><div><div class="kicker">Getting started</div><h2>No lessons are open for you in ' + esc(TOPIC[cur] || "this topic") + ' yet</h2><div class="dsub">Open a locked card below and request access, or pick another topic above.</div></div></div>';
    main.innerHTML = '<div class="dash">' +
      '<div class="dhead"><div class="kicker">Your learning</div><h1>' + (name ? "Welcome back, " + esc(name) : "Welcome back") + '</h1></div>' +
      '<div class="tgrid">' + topicCards + '</div>' + cont +
      '<div class="dsec"><h2>' + esc(TOPIC[cur] || "Topic") + ' · what\'s inside</h2></div><div class="kgrid">' + trackCards + soon + '</div><div id="kmods"></div></div>';
    const sb_ = document.getElementById("startBtn"); if (sb_) sb_.onclick = () => go(next.id);
    main.querySelectorAll(".tcard").forEach(b => b.onclick = () => { const p = document.querySelector('#coursePick [data-course="' + b.dataset.course + '"]'); if (p) p.click(); });
    main.querySelectorAll(".kcard[data-g]").forEach(b => b.onclick = () => {
      const g = groups[+b.dataset.g];
      if (g.mods.length === 1) return openModule(g.mods[0].n);
      main.querySelectorAll(".kcard").forEach(x => x.classList.toggle("sel", x === b));
      const box = document.getElementById("kmods");
      box.innerHTML = '<div class="dpanel"><div class="dph"><h2>' + esc(g.name) + '</h2></div><div class="dlist">' + g.mods.map(m => { const st = modStats(m), open = modOpen(m), chip = chipFor(open, st.avail, st.md, REQS[m.n] === "pending"); return '<button class="drow' + (open ? "" : " lk") + '" data-open="' + m.n + '"><span class="dnum">' + (open ? esc(String(m.n)) : LOCK) + '</span><span class="dtx"><b>' + esc(m.title) + '</b><span>' + esc(m.sum || "") + '</span></span><span class="dcnt">' + (open ? st.avail : st.real) + ' lessons</span><span class="dchip c-' + chip[1] + '">' + chip[0] + '</span><span class="dgo">' + (open ? ARROW : "") + '</span></button>'; }).join("") + '</div></div>';
      box.querySelectorAll("[data-open]").forEach(r => r.onclick = () => openModule(r.dataset.open));
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    window.scrollTo(0, 0);
  }
  if (typeof route === "function" && document.querySelector("#main .mcard, #main .hero, #main .kicker")) home();
})();
