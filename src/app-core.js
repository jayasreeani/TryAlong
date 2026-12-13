/* AI for IT Professionals — course app (Supabase + static hosting) */
const SB_URL = "https://iiwncfaegshmjuxdnzpp.supabase.co";
const SB_KEY = "sb_publishable_-_8wO3tPzl-oVewaw03J_Q_ZCeSJjtH";
const sb = supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "implicit" } });

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function toast(t, bad) { const d = document.createElement("div"); d.className = "toast"; if (bad) d.style.background = "var(--red)"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }

let ME = { id: null, email: null, role: null, modules: null };
let REQS = {}, PENDING = [];
let MODULES = [], ALL = [], CONTENT = {}, VIDEOS = {}, ROWS = {}, READY = [];
let done = {}, plan = null, open = { 1: true }, current = null;
const signed = {};
const isAdmin = () => ME.role === "admin";
const unlocked = n => isAdmin() || !ME.modules || ME.modules.includes(+n);
const modByN = n => MODULES.find(m => m.n === +n);
const fmtLen = s => !s ? "" : s >= 60 ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")} min` : `${Math.round(s)} sec`;

/* ---------------- boot & auth ---------------- */
async function boot() {
  const h = location.hash;
  const err = /error_description/.test(h) ? new URLSearchParams(h.slice(1)).get("error_description") : null;
  // getSession waits until supabase-js has read the sign-in token from the URL; only then tidy the address bar
  const { data: { session } } = await sb.auth.getSession();
  if (/access_token|error_description|type=(magiclink|signup|recovery)/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  if (!session) return loginView(err ? err.replace(/\+/g, " ") + " — please request a new link." : undefined);
  ME.id = session.user.id; ME.email = (session.user.email || "").toLowerCase();
  const { data: mem, error } = await sb.from("members").select("role,modules").eq("email", ME.email).maybeSingle();
  if (error) return fatal(error.message);
  if (!mem) return notInvitedView();
  ME.role = mem.role; ME.modules = mem.modules || null;
  await loadCourse(); await loadMine();
  $("gate").classList.add("hidden"); $("app").classList.remove("hidden");
  route();
}
function fatal(m) { $("gate").classList.remove("hidden"); $("app").classList.add("hidden"); $("gate").innerHTML = `<div class="card"><h1>Something went wrong</h1><p class="hint">${esc(m)}</p><button class="btn" onclick="location.reload()">Try again</button></div>`; }

function loginView(err) {
  $("app").classList.add("hidden"); $("gate").classList.remove("hidden");
  $("gate").innerHTML = `<div class="card">
    <div class="brand" style="border:0;padding:0 0 10px"><div class="logo">AI</div><div><b>AI FOR IT PROFESSIONALS</b><span>From AI basics to Claude</span></div></div>
    <h1>Sign in</h1><p class="hint">This course is invite-only. Sign in with the email and password your course admin gave you.</p>
    <form id="lf"><div class="field"><label for="em">Email</label><input type="email" id="em" required autocomplete="username" placeholder="name@company.com"></div>
    <div class="field"><label for="pw">Password</label><input type="password" id="pw" required autocomplete="current-password"></div>
    <button class="btn" id="lb" style="width:100%">Sign in</button></form>
    <div id="lm">${err ? `<div class="msg err">${esc(err)}</div>` : ""}</div>
    <p class="hint" style="margin-top:16px">Forgot your password? Ask your course admin for a new one.</p></div>`;
  $("lf").onsubmit = async e => {
    e.preventDefault();
    $("lb").disabled = true; $("lb").innerHTML = '<span class="spin"></span> Signing in…';
    const { error } = await sb.auth.signInWithPassword({ email: $("em").value.trim().toLowerCase(), password: $("pw").value });
    if (error) { $("lb").disabled = false; $("lb").textContent = "Sign in"; $("lm").innerHTML = `<div class="msg err">${/invalid/i.test(error.message) ? "Wrong email or password." : esc(error.message)}</div>`; return; }
    boot();
  };
}
function passwordView() {
  current = "password"; history.replaceState(null, "", location.pathname);
  $("main").innerHTML = `<div class="kicker">Account</div><h1>Change your password</h1>
    <div class="box" style="max-width:520px"><form id="cpf"><div class="field"><label>New password (at least 8 characters)</label><input type="password" id="np1" minlength="8" required autocomplete="new-password"></div>
    <div class="field"><label>Repeat new password</label><input type="password" id="np2" minlength="8" required autocomplete="new-password"></div>
    <button class="btn" id="cpb">Save new password</button></form><div id="cpm"></div></div>`;
  $("cpf").onsubmit = async e => {
    e.preventDefault();
    if ($("np1").value !== $("np2").value) { $("cpm").innerHTML = '<div class="msg err">The two passwords don\'t match.</div>'; return; }
    const { error } = await sb.auth.updateUser({ password: $("np1").value });
    $("cpm").innerHTML = error ? `<div class="msg err">${esc(error.message)}</div>` : '<div class="msg ok">Password changed.</div>';
    if (!error) $("cpf").reset();
  };
  renderSide(); window.scrollTo(0, 0); $("side").classList.remove("open");
}
function notInvitedView() {
  $("app").classList.add("hidden"); $("gate").classList.remove("hidden");
  $("gate").innerHTML = `<div class="card"><h1>No access</h1>
    <p class="hint">You're signed in as <b style="color:var(--ink)">${esc(ME.email)}</b>, but this email isn't on the course list any more. Ask your course admin to add it again.</p>
    <div class="row" style="margin-top:14px"><button class="btn alt" id="so">Sign out</button></div></div>`;
  $("so").onclick = signOut;
}
async function signOut() { await sb.auth.signOut(); location.hash = ""; location.reload(); }

/* ---------------- data ---------------- */
async function loadCourse() {
  const [m, l, o, rq] = await Promise.all([sb.from("modules").select("*").order("n"), sb.from("lessons").select("*").order("sort"), sb.rpc("course_outline"), sb.from("access_requests").select("id,email,module_n,status,created_at").order("created_at")]);
  if (m.error || l.error || o.error) return fatal((m.error || l.error || o.error).message);
  REQS = {}; PENDING = [];
  for (const r of rq.data || []) { if (r.email === ME.email) REQS[r.module_n] = r.status; if (r.status === "pending" && isAdmin()) PENDING.push(r); }
  MODULES = m.data.map(x => ({ n: x.n, title: x.title, sum: x.blurb, lessons: [] }));
  ALL = []; CONTENT = {}; VIDEOS = {}; ROWS = {};
  for (const r of l.data) ROWS[r.id] = r;
  for (const x of o.data) {
    const mod = modByN(x.module_n); if (!mod) continue;
    const r = ROWS[x.id], pub = r ? r.published : true;
    const L = { id: x.id, t: x.title, m: x.module_n, nw: x.is_new, g: x.grp, pub, intro: x.is_intro, lk: !r };
    ALL.push(L); mod.lessons.push([x.id, x.title, { nw: x.is_new, g: x.grp, pub, intro: x.is_intro, lk: !r }]);
    CONTENT[x.id] = { len: fmtLen(x.duration_sec), points: r ? r.points || [] : [], task: r ? r.task || "" : "", quiz: r ? r.quiz || [] : [] };
    VIDEOS[x.id] = !!r && !!r.video_path && (r.published || isAdmin());
  }
  READY = ALL.filter(x => VIDEOS[x.id] && !x.intro && unlocked(x.m));
}
async function loadMine() {
  const [p, pl] = await Promise.all([sb.from("progress").select("lesson_id,done"), sb.from("plans").select("*").maybeSingle()]);
  done = {}; (p.data || []).forEach(r => { if (r.done) done[r.lesson_id] = true; });
  plan = pl.data ? { pace: pl.data.pace, start: pl.data.start_date, weekdays: pl.data.weekdays, set: true } : { pace: 2, start: iso(new Date()), weekdays: true, set: false };
}
async function markDone(id) { done[id] = true; const { error } = await sb.from("progress").upsert({ user_id: ME.id, lesson_id: id, done: true, updated_at: new Date().toISOString() }); if (error) toast("Couldn't save progress: " + error.message, 1); }
async function savePlan() { plan.set = true; const { error } = await sb.from("plans").upsert({ user_id: ME.id, pace: plan.pace, start_date: plan.start, weekdays: plan.weekdays }); if (error) toast("Couldn't save plan: " + error.message, 1); }
async function videoURL(id) {
  const c = signed[id]; if (c && c.exp > Date.now()) return c.url;
  const { data, error } = await sb.storage.from("videos").createSignedUrl(ROWS[id].video_path, 6 * 3600);
  if (error) throw error; signed[id] = { url: data.signedUrl, exp: Date.now() + 5 * 3600e3 }; return data.signedUrl;
}

/* ---------------- sidebar ---------------- */
function renderSide() {
  const ti = plan.set ? todayInfo() : null;
  $("planSub").textContent = !plan.set ? "Create a day-by-day schedule" : ti.today ? `Today: Day ${ti.today.n} of ${ti.days.length}` : ti.days.length ? `${ti.days.length} study days · finish ${fmt(ti.last.date)}` : "";
  $("planBtn").classList.toggle("on", current === "plan");
  $("adminBtn").classList.toggle("hidden", !isAdmin()); $("adminBtn").classList.toggle("on", current === "admin");
  $("whoEmail").textContent = ME.email + (isAdmin() ? " · admin" : "");
  const nDone = READY.filter(l => done[l.id]).length;
  $("pbar").style.width = (READY.length ? nDone / READY.length * 100 : 0) + "%";
  $("ptxt").textContent = `${nDone} of ${READY.length} lessons complete`;
  $("curriculum").innerHTML = MODULES.map(m => {
    const avail = m.lessons.filter(([id, , o]) => VIDEOS[id] && !o.intro).length, total = m.lessons.filter(x => !x[2].intro).length;
    return `<div class="mod"><button class="mod-h" data-mod="${m.n}"><span class="n">${m.n}</span><b>${esc(m.title)}</b><span class="cnt">${!unlocked(m.n) ? "🔒" : avail ? avail + "/" + total : "soon"}</span></button>
    ${open[m.n] ? m.lessons.map(([id, t, o]) => { const a = !!VIDEOS[id]; if (o.lk) return `${o.g ? `<div class="grp">${esc(o.g)}</div>` : ""}<button class="les soon" data-lock="${m.n}"><span class="st">🔒</span><span>${id} ${esc(t)}</span></button>`; return `${o.g ? `<div class="grp">${esc(o.g)}</div>` : ""}<button class="les ${a ? "avail" : "soon"} ${done[id] ? "done" : ""} ${current === id ? "on" : ""}" ${a ? `data-les="${id}"` : "disabled"}><span class="st">${done[id] ? "✓" : ""}</span><span>${id} ${esc(t)}${o.nw ? ' <span class="newb">NEW</span>' : ""}${!o.pub ? ' <span class="tag">draft</span>' : ""}</span>${a ? "" : '<span class="tag">soon</span>'}</button>`; }).join("") : ""}</div>`;
  }).join("");
  document.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { open[b.dataset.mod] = !open[b.dataset.mod]; renderSide(); });
  document.querySelectorAll("[data-les]").forEach(b => b.onclick = () => go(b.dataset.les));
  document.querySelectorAll("[data-lock]").forEach(b => b.onclick = () => lockedView(+b.dataset.lock));
  const ab = $("adminBtn"); if (ab) ab.innerHTML = `⚙️ Admin${PENDING.length ? ` <span class="newb" title="Access requests waiting">${PENDING.length}</span>` : ""}`;
}

/* ---------------- day-by-day plan ---------------- */
const PACES = [{ k: 1, name: "Relaxed", sub: "1 lesson a day · 20–25 min" }, { k: 2, name: "Standard", sub: "2 lessons a day · 40–50 min" }, { k: 3, name: "Fast track", sub: "3 lessons a day · about 1 hour+" }];
const lessonMin = l => l.nw ? 25 : 20;
const iso = d => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
const parseISO = s => { const [y, m, dd] = s.split("-").map(Number); return new Date(y, m - 1, dd); };
const fmt = s => parseISO(s).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
const CAPSTONE = () => { const last = READY[READY.length - 1]; return last && /capstone/i.test(last.t) ? last.id : null; };
function buildDays() {
  const days = []; let d = parseISO(plan.start); const items = [...READY]; const cap = CAPSTONE();
  while (items.length) {
    if (plan.weekdays) while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
    const chunk = [];
    for (let i = 0; i < plan.pace && items.length; i++) { if (items[0].id === cap && chunk.length) break; chunk.push(items.shift()); if (chunk[0].id === cap) break; }
    days.push({ n: days.length + 1, date: iso(d), lessons: chunk });
    d = new Date(d); d.setDate(d.getDate() + 1);
  }
  return days;
}
function dayState(day, t) {
  if (day.lessons.length && day.lessons.every(l => done[l.id])) return "done";
  if (day.date === t) return "today";
  if (day.date < t && day.lessons.some(l => !done[l.id])) return "behind";
  return "";
}
function todayInfo() {
  const days = buildDays(), t = iso(new Date());
  return { days, today: days.find(d => d.date === t) || null, behind: days.filter(d => d.date < t).flatMap(d => d.lessons).filter(l => !done[l.id]), last: days[days.length - 1], t };
}
function planText() {
  const days = buildDays(); const pace = PACES.find(p => p.k === plan.pace);
  return `AI for IT Professionals — ${pace.name} plan (${days.length} study days, ${fmt(days[0].date)} to ${fmt(days[days.length - 1].date)})\n\n` + days.map(d => `Day ${d.n} (${fmt(d.date)}): ` + d.lessons.map(l => `${l.id} ${l.t}`).join("; ")).join("\n");
}
function planView() {
  current = "plan"; if (location.hash !== "#plan") history.replaceState(null, "", "#plan");
  if (!READY.length) { $("main").innerHTML = `<h1>Your study plan</h1><p class="lead">No lessons are available yet.</p>`; return renderSide(); }
  const { days, behind, last, t } = todayInfo();
  const count = k => { const o = plan.pace; plan.pace = k; const c = buildDays().length; plan.pace = o; return c; };
  $("main").innerHTML = `
    <div class="kicker">Day-by-day plan</div><h1>Your study plan</h1>
    <p class="lead">Pick a pace and a start date. Each lesson takes about 20–25 minutes: a short video, a quiz and a hands-on task. Your plan is saved to your account, and new lessons are added to it automatically.</p>
    <div class="setup">${PACES.map(p => `<button class="pace ${plan.pace === p.k ? "sel" : ""}" data-pace="${p.k}"><b>${p.name}</b><span>${p.sub}</span><br><span style="color:var(--ink);font-weight:700">${count(p.k)} study days</span></button>`).join("")}</div>
    <div class="ctrls"><label>Start date <input type="date" id="startDate" value="${plan.start}"></label>
      <label><input type="checkbox" id="wk" ${plan.weekdays ? "checked" : ""}> Weekdays only</label>
      <span>Finish: <b style="color:var(--ink)">${fmt(last.date)}</b> · ${days.length} study days</span>
      <button class="btn alt" id="copyPlan" style="padding:8px 14px">Copy plan</button></div>
    ${behind.length ? `<div class="box" style="border-color:rgba(255,181,71,.55);margin-bottom:18px"><b style="color:var(--amber)">You're ${behind.length} lesson${behind.length > 1 ? "s" : ""} behind.</b> <span style="color:var(--muted)">Catch up with ${behind.slice(0, 3).map(l => l.id).join(", ")}${behind.length > 3 ? "…" : ""}, or move your start date.</span></div>` : ""}
    <div class="days">${days.map(d => { const st = dayState(d, t);
      return `<div class="day ${st}" ${st === "today" ? 'id="todayDay"' : ""}><div class="day-h"><b>Day ${d.n}${st ? `<span class="badge ${st}">${st === "behind" ? "catch up" : st}</span>` : ""}</b><span>${fmt(d.date)} · ${d.lessons.reduce((a, l) => a + lessonMin(l), 0)} min</span></div>
      ${d.lessons.map(l => `<button class="dl ${done[l.id] ? "done" : ""}" data-go="${l.id}"><span class="st">${done[l.id] ? "✓" : ""}</span>${l.id} ${esc(l.t)}${l.nw ? ' <span class="newb">NEW</span>' : ""}</button>`).join("")}</div>`; }).join("")}</div>`;
  document.querySelectorAll("[data-pace]").forEach(b => b.onclick = async () => { plan.pace = +b.dataset.pace; await savePlan(); planView(); });
  $("startDate").onchange = async e => { if (e.target.value) { plan.start = e.target.value; await savePlan(); planView(); } };
  $("wk").onchange = async e => { plan.weekdays = e.target.checked; await savePlan(); planView(); };
  $("copyPlan").onclick = () => navigator.clipboard.writeText(planText()).then(() => toast("Plan copied — paste it into Teams, Slack or email"), () => toast("Couldn't copy here", 1));
  document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  renderSide(); window.scrollTo(0, 0); $("side").classList.remove("open");
  const td = $("todayDay"); if (td) setTimeout(() => td.scrollIntoView({ block: "center", behavior: "smooth" }), 150);
}
function todayCard() {
  if (!READY.length) return "";
  if (!plan.set) return `<div class="todaycard"><div class="kicker">Plan</div><h2 style="margin:6px 0 4px">Make a day-by-day plan</h2><p style="margin:0;color:var(--muted)">Choose 1, 2 or 3 lessons a day and see exactly what to study each day.</p><div class="row"><button class="btn" id="mkPlan">Create my plan</button></div></div>`;
  const { today, behind, days, t } = todayInfo();
  if (!today) { const nxt = days.find(d => d.date > t);
    return `<div class="todaycard"><div class="kicker">Your plan</div><h2 style="margin:6px 0 4px">${nxt ? `No lessons today. Next: Day ${nxt.n}, ${fmt(nxt.date)}` : "Plan finished 🎉"}</h2>${behind.length ? `<p style="margin:0;color:var(--amber)">${behind.length} lesson${behind.length > 1 ? "s" : ""} to catch up on.</p>` : ""}<div class="row"><button class="btn alt" id="mkPlan">Open plan</button></div></div>`; }
  return `<div class="todaycard"><div class="kicker">Today · Day ${today.n} of ${days.length}</div><h2 style="margin:6px 0 10px">Today's lessons</h2>
    ${today.lessons.map(l => `<button class="dl ${done[l.id] ? "done" : ""}" data-go="${l.id}"><span class="st">${done[l.id] ? "✓" : ""}</span>${l.id} ${esc(l.t)}</button>`).join("")}
    ${behind.length ? `<p style="margin:8px 0 0;color:var(--amber);font-size:14px">Plus ${behind.length} earlier lesson${behind.length > 1 ? "s" : ""} to catch up on.</p>` : ""}
    <div class="row"><button class="btn alt" id="mkPlan">See full plan</button></div></div>`;
}

/* ---------------- home & lesson ---------------- */
function home() {
  current = null; if (location.hash) history.replaceState(null, "", location.pathname);
  if (!READY.length) {
    $("main").innerHTML = `<div class="kicker">Welcome</div><h1>AI for IT Professionals</h1><p class="lead">${isAdmin() ? "The course is empty. Open Admin → Import to load the course folder (lessons, quizzes and videos)." : "Lessons are being added. Please check back soon."}</p>${isAdmin() ? '<div class="row" style="margin-top:18px"><button class="btn" id="goImp">Open Admin → Import</button></div>' : ""}`;
    if ($("goImp")) $("goImp").onclick = () => adminView("import");
    return renderSide();
  }
  const nDone = READY.filter(l => done[l.id]).length;
  const next = READY.find(l => !done[l.id]) || READY[0];
  $("main").innerHTML = todayCard() + `
  <div class="hero"><div>
    <div class="kicker">Short-video course</div><h1>AI for IT Professionals</h1>
    <p class="lead">From “what is AI?” to building with AI agents and using Claude at work. Each lesson is a short video, a quick quiz and a hands-on task.</p>
    <div class="stats"><div class="stat"><b>${READY.length}</b><span>Lessons</span></div><div class="stat"><b>${MODULES.length}</b><span>Modules</span></div><div class="stat"><b>${nDone}/${READY.length}</b><span>Completed</span></div></div>
    <div class="row"><button class="btn" id="startBtn">${nDone ? "Continue" : "Start"}: ${next.id} ${esc(next.t)}</button></div>
  </div>
  <div class="path"><b style="margin-bottom:6px">Your learning path</b>
    ${MODULES.map(m => `<div class="step"><span class="dot" style="${m.lessons.some(([id]) => VIDEOS[id]) ? "border-color:var(--cyan);color:var(--cyan)" : ""}">${m.n}</span>${esc(m.title)}</div>`).join("")}</div></div>
  <h2>Modules</h2>
  <div class="grid">${MODULES.map(m => { const real = m.lessons.filter(x => !x[2].intro); const avail = real.filter(([id]) => VIDEOS[id]).length; const nNew = real.filter(x => x[2].nw && VIDEOS[x[0]]).length;
    const md = real.filter(([id]) => VIDEOS[id] && done[id]).length;
    const pill = !unlocked(m.n) ? (REQS[m.n] === "pending" ? '<span class="pill part">🔒 Requested</span>' : '<span class="pill soon">🔒 Locked</span>') : !avail ? '<span class="pill soon">Coming soon</span>' : md === avail ? '<span class="pill ready">Done</span>' : md ? `<span class="pill part">${md} of ${avail} done</span>` : '<span class="pill ready">Ready</span>';
    return `<button class="mcard" data-open="${m.n}"><div class="top"><span class="kicker">Module ${m.n}</span>${pill}</div><h3>${esc(m.title)}</h3><p>${esc(m.sum)}</p><p style="font-size:12px;color:var(--dim)">${unlocked(m.n) ? avail : real.length} lessons${nNew ? ` · <span style="color:var(--amber);font-weight:800">${nNew} new</span>` : ""}</p></button>`; }).join("")}</div>`;
  $("startBtn").onclick = () => go(next.id);
  if ($("mkPlan")) $("mkPlan").onclick = async () => { if (!plan.set) await savePlan(); planView(); };
  document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  document.querySelectorAll("[data-open]").forEach(b => b.onclick = () => { const m = modByN(b.dataset.open); if (!unlocked(m.n)) return lockedView(m.n); const first = m.lessons.find(([id, , o]) => VIDEOS[id] && !o.intro && !done[id]) || m.lessons.find(([id]) => VIDEOS[id]); if (first) go(first[0]); else { open[m.n] = true; renderSide(); toast(`Module ${m.n} lessons are coming soon`); } });
  renderSide(); window.scrollTo(0, 0);
}

async function go(id) {
  const l = ALL.find(x => x.id === id); if (l && l.lk) return lockedView(l.m); if (!l || !VIDEOS[id]) return home();
  current = id; const h = "#lesson-" + id.replace(".", "-"); if (location.hash !== h) history.replaceState(null, "", h); open[l.m] = true;
  const c = CONTENT[id], m = modByN(l.m);
  const idx = READY.findIndex(x => x.id === id), prev = idx < 0 ? null : READY[idx - 1], next = idx < 0 ? null : READY[idx + 1];
  const firstReal = m.lessons.find(([lid, , o]) => !o.intro && VIDEOS[lid]);
  $("main").innerHTML = `
    <div class="kicker">Module ${m.n} · ${esc(m.title)}</div><h1>${id} ${esc(l.t)}</h1>
    <div class="player"><video id="vid" controls playsinline preload="metadata"></video></div><div id="vidErr" class="why hidden" style="color:var(--red);margin-bottom:10px"></div>
    <div class="vmeta">${c.len ? `<span>▶ ${c.len}</span>` : ""}<span>Captions burned in</span><label style="display:inline-flex;align-items:center;gap:6px">Speed <select id="spd" class="sbtn" style="padding:3px 6px">${[0.75,0.9,1,1.25,1.5].map(v=>`<option value="${v}"${v===getSpeed()?" selected":""}>${v}×</option>`).join("")}</select></label><span>${done[id] ? "✓ Completed" : "Not completed yet"}</span>${isAdmin() ? `<button class="sbtn" id="editHere">Edit lesson</button>` : ""}</div>
    <div class="cols"><div style="display:flex;flex-direction:column;gap:20px">
        ${c.points.length ? `<div class="box"><h2>Key points</h2><ul>${c.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>` : ""}
        ${c.task ? `<div class="box task"><span class="pill">Hands-on task</span><p style="margin:12px 0 0;font-weight:600">${esc(c.task)}</p></div>` : ""}</div>
      ${c.quiz.length ? `<div class="box" id="quiz"><h2>Quick check</h2>${c.quiz.map((q, qi) => `<div class="q" data-q="${qi}"><p>${qi + 1}. ${esc(q[0])}</p>${q[1].map((o, oi) => `<button class="opt" data-o="${oi}">${esc(o)}</button>`).join("")}<div class="why hidden"></div></div>`).join("")}<div class="score" id="score"></div></div>` : "<div></div>"}</div>
    ${l.intro ? `<div class="nav2"><span></span>${unlocked(l.m) ? (firstReal ? `<button class="btn" id="startMod">Start lesson ${firstReal[0]} ${esc(firstReal[1])} →</button>` : "") : reqButton(l.m)}</div>`
    : `<div class="nav2"><button class="btn alt" id="prevBtn" ${prev ? "" : "disabled"}>← ${prev ? prev.id + " " + esc(prev.t) : "Previous"}</button>
      <button class="btn" id="doneBtn">${done[id] ? "Completed ✓ · Next" : "Mark complete & continue"} →</button></div>`}`;
  if ($("startMod")) $("startMod").onclick = () => go(firstReal[0]);
  wireReq();
  if ($("editHere")) $("editHere").onclick = () => adminView("lessons", id);
  { const vv = $("vid"), sp = $("spd"); vv.addEventListener("loadedmetadata", () => { vv.playbackRate = getSpeed(); vv.defaultPlaybackRate = getSpeed(); }); sp.onchange = () => { setSpeed(+sp.value); vv.playbackRate = vv.defaultPlaybackRate = +sp.value; }; }
  try { $("vid").src = await videoURL(id); $("vid").playbackRate = getSpeed(); } catch (e) { const ve = $("vidErr"); if (ve) { ve.textContent = "This video couldn't load: " + e.message; ve.classList.remove("hidden"); } }
  let answered = 0, right = 0;
  document.querySelectorAll(".q").forEach(qEl => { const q = c.quiz[+qEl.dataset.q];
    qEl.querySelectorAll(".opt").forEach(b => b.onclick = () => { const oi = +b.dataset.o;
      qEl.querySelectorAll(".opt").forEach((x, j) => { x.disabled = true; if (j === q[2]) x.classList.add("right"); });
      if (oi !== q[2]) b.classList.add("wrong"); else right++;
      answered++; const w = qEl.querySelector(".why"); w.textContent = (oi === q[2] ? "Correct. " : "Not quite. ") + (q[3] || ""); w.classList.remove("hidden");
      if (answered === c.quiz.length) $("score").textContent = `You scored ${right} / ${c.quiz.length}${right === c.quiz.length ? " — great work!" : ". Rewatch the video and try the task."}`; }); });
  if ($("prevBtn")) $("prevBtn").onclick = () => prev && go(prev.id);
  if ($("doneBtn")) $("doneBtn").onclick = async () => { if (!done[id]) { await markDone(id); toast("Lesson complete"); } next ? go(next.id) : home(); };
  renderSide(); window.scrollTo(0, 0); $("side").classList.remove("open");
}

/* ---------------- locked modules ---------------- */
function reqButton(n) {
  const st = REQS[n];
  if (st === "pending") return `<span class="pill part" style="padding:10px 14px">⏳ Access requested · waiting for your course admin</span>`;
  return `<button class="btn" data-req="${n}">🔓 Request access to Module ${n}</button>${st === "declined" ? '<span class="hint" style="margin-left:10px">Your last request was declined. You can ask again.</span>' : ""}`;
}
function wireReq() {
  document.querySelectorAll("[data-req]").forEach(b => b.onclick = async () => {
    b.disabled = true; b.innerHTML = '<span class="spin"></span> Sending…';
    const { error } = await sb.rpc("request_module_access", { mod: +b.dataset.req });
    if (error) { toast(error.message, 1); b.disabled = false; b.textContent = "Request access"; return; }
    toast("Request sent to your course admin"); REQS[+b.dataset.req] = "pending";
    current === "locked" ? lockedView(+b.dataset.req) : go(current);
  });
}
function lockedView(n) {
  if (unlocked(n)) { const m0 = modByN(n); const f = m0 && m0.lessons.find(([id]) => VIDEOS[id]); return f ? go(f[0]) : home(); }
  const m = modByN(n); current = "locked"; open[n] = true; history.replaceState(null, "", location.pathname);
  const intro = m.lessons.find(([id, , o]) => o.intro);
  $("main").innerHTML = `<div class="kicker">Module ${m.n} · 🔒 Locked</div><h1>${esc(m.title)}</h1><p class="lead">${esc(m.sum || "")}</p>
    <div class="box" style="margin:18px 0;border-color:rgba(255,181,71,.55)"><p style="margin:0 0 12px">This module isn't open for you yet. ${intro && VIDEOS[intro[0]] ? "Watch the short introduction to see what it covers, then request access." : "Request access and your course admin will be notified."}</p>
      <div class="row">${intro && VIDEOS[intro[0]] ? `<button class="btn alt" id="watchIntro">▶ Watch the introduction</button>` : ""}${reqButton(n)}</div></div>
    <h2>What's inside</h2><div class="box"><ul style="margin:0">${m.lessons.filter(x => !x[2].intro).map(([id, t]) => `<li>🔒 ${id} ${esc(t)}</li>`).join("")}</ul></div>`;
  if ($("watchIntro")) $("watchIntro").onclick = () => go(intro[0]);
  wireReq(); renderSide(); window.scrollTo(0, 0); $("side").classList.remove("open");
}

/* ---------------- admin ---------------- */
let adminTab = "lessons";
function adminView(tab, editId) {
  if (!isAdmin()) return home();
  current = "admin"; adminTab = tab || adminTab; if (location.hash !== "#admin") history.replaceState(null, "", "#admin");
  $("main").innerHTML = `<div class="kicker" style="color:var(--amber)">Admin</div><h1>Manage the course</h1>
    <p class="lead">Changes go live for everyone as soon as you save.</p>
    <div class="tabs">${[["lessons", "Lessons"], ["modules", "Modules"], ["members", "Members"], ["import", "Import"]].map(([k, n]) => `<button class="tab ${adminTab === k ? "on" : ""}" data-tab="${k}">${n}</button>`).join("")}</div><div id="adm"></div>`;
  document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => adminView(b.dataset.tab));
  renderSide(); window.scrollTo(0, 0); $("side").classList.remove("open");
  ({ lessons: admLessons, modules: admModules, members: admMembers, import: admImport })[adminTab](editId);
}
const reloadAll = async () => { await loadCourse(); };

function admLessons(editId) {
  if (editId !== undefined) return lessonEditor(editId);
  const missing = ALL.filter(l => !ROWS[l.id].video_path).length;
  $("adm").innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:14px"><span class="hint">${ALL.length} lessons · ${ALL.length - missing} with video${missing ? ` · <span class="miss-t">${missing} missing a video</span>` : ""}</span><button class="btn" id="addL">＋ Add lesson</button></div>
    ${MODULES.map(m => `<div class="box" style="margin-bottom:16px;padding:16px"><h2 style="font-size:18px">Module ${m.n} · ${esc(m.title)}</h2>
      <table class="t"><tr><th>#</th><th>Title</th><th>Video</th><th>Status</th><th></th></tr>
      ${m.lessons.map(([id, t, o]) => `<tr><td>${id}</td><td>${o.g ? `<span class="hint">[${esc(o.g)}]</span> ` : ""}${esc(t)}${o.nw ? ' <span class="newb">NEW</span>' : ""}</td><td>${ROWS[id].video_path ? `<span class="ok-t">✓ ${fmtLen(ROWS[id].duration_sec) || "yes"}</span>` : '<span class="miss-t">missing</span>'}</td><td>${o.pub ? "Live" : '<span class="off-t">Draft</span>'}</td><td style="text-align:right"><button class="sbtn" data-ed="${id}">Edit</button></td></tr>`).join("") || '<tr><td colspan="5" class="hint">No lessons yet.</td></tr>'}</table></div>`).join("")}`;
  $("addL").onclick = () => lessonEditor(null);
  document.querySelectorAll("[data-ed]").forEach(b => b.onclick = () => lessonEditor(b.dataset.ed));
}

function nextId(modN) { const ids = ALL.filter(l => l.m === +modN).map(l => +l.id.split(".")[1]); return `${modN}.${(ids.length ? Math.max(...ids) : 0) + 1}`; }
function sortAfter(afterId, selfId) {
  const order = ALL.filter(l => l.id !== selfId);
  if (afterId === "__start") { const first = order[0]; return first ? ROWS[first.id].sort - 10 : 10; }
  const i = order.findIndex(l => l.id === afterId); const a = +ROWS[afterId].sort; const nx = order[i + 1];
  return nx ? (a + +ROWS[nx.id].sort) / 2 : a + 10;
}

function lessonEditor(id) {
  const r = id ? ROWS[id] : null;
  const modN = r ? r.module_n : MODULES[MODULES.length - 1]?.n || 1;
  const order = ALL.filter(l => l.id !== id);
  const prevId = r ? (() => { const all = ALL; const i = all.findIndex(l => l.id === id); return i > 0 ? all[i - 1].id : "__start"; })() : (() => { const ls = ALL.filter(l => l.m === modN); return ls.length ? ls[ls.length - 1].id : (ALL.length ? ALL[ALL.length - 1].id : "__start"); })();
  const quiz = r ? (r.quiz || []) : [["", ["", "", ""], 0, ""], ["", ["", "", ""], 0, ""], ["", ["", "", ""], 0, ""]];
  $("adm").innerHTML = `<div class="box">
    <div class="row" style="justify-content:space-between"><h2>${r ? "Edit lesson " + esc(id) : "New lesson"}</h2><button class="sbtn" id="back">← All lessons</button></div>
    <div class="g3"><div class="field"><label>Lesson no.</label><input type="text" id="f_id" value="${esc(r ? r.id : nextId(modN))}" placeholder="6.37"></div>
      <div class="field"><label>Module</label><select id="f_mod">${MODULES.map(m => `<option value="${m.n}" ${m.n === modN ? "selected" : ""}>${m.n}. ${esc(m.title)}</option>`).join("")}</select></div>
      <div class="field"><label>Show it after</label><select id="f_after"><option value="__start">— at the very start —</option>${order.map(l => `<option value="${l.id}" ${l.id === prevId ? "selected" : ""}>${l.id} ${esc(l.t.slice(0, 60))}</option>`).join("")}</select></div></div>
    <div class="field"><label>Title</label><input type="text" id="f_t" value="${esc(r ? r.title : "")}" placeholder="Use case: …"></div>
    <div class="g2"><div class="field"><label>Section heading above this lesson (optional)</label><input type="text" id="f_g" value="${esc(r ? r.grp || "" : "")}" placeholder="e.g. Projects"></div>
      <div class="field"><label>Options</label><div class="row" style="padding-top:8px"><label class="chk"><input type="checkbox" id="f_new" ${!r || r.is_new ? "checked" : ""}> Show NEW badge</label><label class="chk"><input type="checkbox" id="f_pub" ${!r || r.published ? "checked" : ""}> Live (visible to learners)</label></div></div></div>
    <div class="field"><label>Video</label>
      <div class="row">${r && r.video_path ? `<span class="ok-t">✓ Video uploaded (${fmtLen(r.duration_sec)})</span>` : '<span class="miss-t">No video yet</span>'}<input type="file" id="f_vid" accept="video/mp4,video/webm"><span id="vstat" class="hint"></span></div>
      <span class="hint">MP4, up to 50 MB. It uploads when you press Save.</span></div>
    <div class="field"><label>Key points (one per line)</label><textarea id="f_pts">${esc(r ? (r.points || []).join("\n") : "")}</textarea></div>
    <div class="field"><label>Hands-on task</label><input type="text" id="f_task" value="${esc(r ? r.task : "")}"></div>
    <div class="lbl" style="margin:16px 0 8px">Quiz</div><div id="qz"></div><button class="sbtn" id="addQ">＋ Add question</button>
    <div class="nav2"><div class="row">${r ? '<button class="btn alt" id="del" style="color:var(--red)">Delete lesson</button>' : ""}</div><div class="row"><button class="btn alt" id="cancel">Cancel</button><button class="btn" id="save">Save lesson</button></div></div>
    <div id="emsg"></div></div>`;
  const qz = $("qz"); let Q = quiz.map(q => [q[0], [...q[1]], q[2], q[3] || ""]);
  const drawQ = () => { qz.innerHTML = Q.map((q, i) => `<div class="qed" data-i="${i}"><div class="row" style="justify-content:space-between"><b>Question ${i + 1}</b><button class="sbtn danger" data-rq="${i}">Remove</button></div>
      <input type="text" class="qq" value="${esc(q[0])}" placeholder="Question" style="margin-top:8px">
      ${q[1].map((o, oi) => `<div class="optrow"><input type="radio" name="c${i}" value="${oi}" ${q[2] === oi ? "checked" : ""} title="Correct answer"><input type="text" class="qo" value="${esc(o)}" placeholder="Option ${oi + 1}${oi === 3 ? " (optional)" : ""}"></div>`).join("")}
      ${q[1].length < 4 ? `<button class="sbtn" data-ao="${i}" style="margin:2px 0 6px 26px">＋ option</button>` : ""}
      <input type="text" class="qw" value="${esc(q[3])}" placeholder="Why the right answer is right (shown after answering)"></div>`).join("") + '<p class="hint">Tick the circle next to the correct answer.</p>';
    qz.querySelectorAll("[data-rq]").forEach(b => b.onclick = () => { readQ(); Q.splice(+b.dataset.rq, 1); drawQ(); });
    qz.querySelectorAll("[data-ao]").forEach(b => b.onclick = () => { readQ(); Q[+b.dataset.ao][1].push(""); drawQ(); }); };
  const readQ = () => { Q = [...qz.querySelectorAll(".qed")].map((el, i) => { const opts = [...el.querySelectorAll(".qo")].map(x => x.value.trim()); const c = el.querySelector(`input[name=c${i}]:checked`); return [el.querySelector(".qq").value.trim(), opts, c ? +c.value : 0, el.querySelector(".qw").value.trim()]; }); };
  drawQ();
  $("addQ").onclick = () => { readQ(); Q.push(["", ["", "", ""], 0, ""]); drawQ(); };
  $("back").onclick = $("cancel").onclick = () => admLessons();
  $("f_mod").onchange = e => { if (!r) { $("f_id").value = nextId(e.target.value); const ls = ALL.filter(l => l.m === +e.target.value); if (ls.length) $("f_after").value = ls[ls.length - 1].id; } };
  if ($("del")) $("del").onclick = async () => {
    if (!confirm(`Delete lesson ${id} for everyone? Learners' progress on it is removed too.`)) return;
    if (r.video_path) await sb.storage.from("videos").remove([r.video_path]);
    const { error } = await sb.from("lessons").delete().eq("id", id);
    if (error) return toast(error.message, 1); toast("Lesson deleted"); await reloadAll(); admLessons();
  };
  $("save").onclick = async () => {
    readQ();
    const nid = $("f_id").value.trim(), title = $("f_t").value.trim();
    const err = m => { $("emsg").innerHTML = `<div class="msg err">${esc(m)}</div>`; };
    if (!/^\d+\.\d+$/.test(nid)) return err("Lesson no. must look like 6.37");
    if (!title) return err("Please add a title.");
    if (nid !== id && ROWS[nid]) return err(`Lesson ${nid} already exists.`);
    const quizOut = Q.filter(q => q[0]).map(q => { const opts = q[1].filter(Boolean); return [q[0], opts, Math.min(q[2], opts.length - 1), q[3]]; });
    if (quizOut.some(q => q[1].length < 2)) return err("Each quiz question needs at least 2 options.");
    const row = { id: nid, module_n: +$("f_mod").value, title, grp: $("f_g").value.trim() || null, is_new: $("f_new").checked, published: $("f_pub").checked,
      sort: sortAfter($("f_after").value, id), points: $("f_pts").value.split("\n").map(s => s.trim()).filter(Boolean), task: $("f_task").value.trim(), quiz: quizOut, updated_at: new Date().toISOString() };
    $("save").disabled = true; $("save").innerHTML = '<span class="spin"></span> Saving…';
    try {
      const f = $("f_vid").files[0];
      if (r) { const { error } = await sb.from("lessons").update(row).eq("id", id); if (error) throw error; }
      else { const { error } = await sb.from("lessons").insert(row); if (error) throw error; }
      if (f) { $("vstat").textContent = "Uploading video…"; await uploadVideo(nid, f); }
      else if (r && r.video_path && nid !== id) { /* keep same file, path stays valid */ }
      toast("Lesson saved"); await reloadAll(); admLessons();
    } catch (e) { err(e.message); $("save").disabled = false; $("save").textContent = "Save lesson"; }
  };
}

function getSpeed() { try { const v = parseFloat(localStorage.getItem("ai-course-speed")); if ([0.75,0.9,1,1.25,1.5].includes(v)) return v; } catch (e) {} return 0.9; }
function setSpeed(v) { try { localStorage.setItem("ai-course-speed", String(v)); } catch (e) {} }
function videoDuration(file) { return new Promise(res => { const v = document.createElement("video"); v.preload = "metadata"; v.muted = true; const u = URL.createObjectURL(file); let done = false; const fin = d => { if (done) return; done = true; clearTimeout(t); v.removeAttribute("src"); try { v.load(); } catch (e) {} URL.revokeObjectURL(u); res(d); }; const t = setTimeout(() => fin(null), 4000); v.onloadedmetadata = () => fin(Math.round(v.duration) || null); v.onerror = () => fin(null); v.src = u; }); }
async function uploadVideo(id, file) {
  const path = id.replace(".", "-") + ".mp4";
  const dur = await videoDuration(file);
  const { error } = await sb.storage.from("videos").upload(path, file, { upsert: true, contentType: file.type || "video/mp4", cacheControl: "3600" });
  if (error) throw error;
  const upd = { video_path: path, updated_at: new Date().toISOString() }; if (dur) upd.duration_sec = dur;
  const { error: e2 } = await sb.from("lessons").update(upd).eq("id", id);
  if (e2) throw e2; delete signed[id];
}

function admModules() {
  $("adm").innerHTML = `${MODULES.map(m => `<div class="box" style="margin-bottom:14px;padding:16px"><div class="g3" style="grid-template-columns:80px 1fr"><div class="field"><label>No.</label><input type="number" value="${m.n}" disabled></div>
      <div class="field"><label>Title</label><input type="text" id="mt${m.n}" value="${esc(m.title)}"></div></div>
      <div class="field"><label>Summary</label><input type="text" id="ms${m.n}" value="${esc(m.sum)}"></div>
      <div class="row" style="justify-content:flex-end"><span class="hint">${m.lessons.length} lessons</span>${m.lessons.length ? "" : `<button class="sbtn danger" data-dm="${m.n}">Delete</button>`}<button class="sbtn" data-sm="${m.n}">Save</button></div></div>`).join("")}
    <div class="box" style="padding:16px"><h2 style="font-size:18px">Add a module</h2><div class="field"><label>Title</label><input type="text" id="nmT" placeholder="e.g. AI for data teams"></div><div class="field"><label>Summary</label><input type="text" id="nmS"></div><button class="btn" id="nmB">Add module ${MODULES.length ? Math.max(...MODULES.map(m => m.n)) + 1 : 1}</button></div>`;
  document.querySelectorAll("[data-sm]").forEach(b => b.onclick = async () => { const n = +b.dataset.sm; const { error } = await sb.from("modules").update({ title: $("mt" + n).value.trim(), blurb: $("ms" + n).value.trim() }).eq("n", n); if (error) return toast(error.message, 1); toast("Module saved"); await reloadAll(); adminView("modules"); });
  document.querySelectorAll("[data-dm]").forEach(b => b.onclick = async () => { const { error } = await sb.from("modules").delete().eq("n", +b.dataset.dm); if (error) return toast(error.message, 1); await reloadAll(); adminView("modules"); });
  $("nmB").onclick = async () => { const t = $("nmT").value.trim(); if (!t) return toast("Add a title", 1); const n = MODULES.length ? Math.max(...MODULES.map(m => m.n)) + 1 : 1; const { error } = await sb.from("modules").insert({ n, title: t, blurb: $("nmS").value.trim() }); if (error) return toast(error.message, 1); toast("Module added"); await reloadAll(); adminView("modules"); };
}

const modPicker = (pre, sel) => `<div class="mpick" id="${pre}"><label class="chk"><input type="checkbox" class="mAll" ${!sel ? "checked" : ""}> <b>All modules</b> <span class="hint">(includes modules added later)</span></label>
  <div class="mList" style="display:${!sel ? "none" : "grid"};grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:4px 14px;margin:6px 0 0 24px">${MODULES.map(m => `<label class="chk"><input type="checkbox" class="mOne" value="${m.n}" ${!sel || sel.includes(m.n) ? "checked" : ""}> ${m.n}. ${esc(m.title)}</label>`).join("")}</div></div>`;
function wirePicker(el) { const all = el.querySelector(".mAll"), list = el.querySelector(".mList"); all.onchange = () => { list.style.display = all.checked ? "none" : "grid"; }; }
function readPicker(el) { if (el.querySelector(".mAll").checked) return null; return [...el.querySelectorAll(".mOne:checked")].map(x => +x.value); }
const modsLabel = mods => !mods ? "All modules" : mods.length ? [...mods].sort((a, b) => a - b).map(n => `<span title="${esc(modByN(n)?.title || "")}">${n}</span>`).join(", ") : "None";
const inviteText = (email, pw) => `You're invited to the "AI for IT Professionals" course.\n\nOpen: ${location.origin}\nEmail: ${email}\nPassword: ${pw}\n\nAfter you sign in, you can change your password (bottom left of the page).`;
function showPasswords(list) {
  $("tpOut").innerHTML = `<div class="box" style="margin-top:16px;border-color:rgba(52,211,153,.5)"><h2 style="font-size:18px">Passwords to share</h2>
    <p class="hint">Send each person their sign-in details privately (Teams chat, email, etc.). These passwords are shown only now.</p>
    <table class="t"><tr><th>Email</th><th>Password</th><th></th></tr>${list.map((x, i) => `<tr><td>${esc(x.email)}</td><td>${x.pw ? `<b style="font-family:ui-monospace,monospace">${esc(x.pw)}</b>` : `<span class="miss-t">${esc(x.err)}</span>`}</td><td style="text-align:right">${x.pw ? `<button class="sbtn" data-cp="${i}">Copy invite message</button>` : ""}</td></tr>`).join("")}</table></div>`;
  document.querySelectorAll("[data-cp]").forEach(b => b.onclick = () => { const x = list[+b.dataset.cp]; navigator.clipboard.writeText(inviteText(x.email, x.pw)).then(() => toast("Invite message copied")); });
}
async function admMembers() {
  $("adm").innerHTML = `<div id="reqBox"></div><div class="box" style="margin-bottom:16px"><h2>Add people</h2><p class="hint">Enter one or more email addresses (separated by commas or new lines). Each person gets a login with a password you can send them. They sign in at <b style="color:var(--ink)">${esc(location.origin)}</b>.</p>
    <textarea id="inv" placeholder="priya@company.com, arjun@company.com"></textarea>
    <div class="lbl" style="margin:14px 0 6px">Modules they can see</div>${modPicker("invM", null)}
    <div class="row" style="margin-top:14px"><select id="invR" style="width:auto"><option value="learner">Learner</option><option value="admin">Admin (can edit the course)</option></select><button class="btn" id="invB">Add and create passwords</button></div><div id="tpOut"></div></div>
    <div class="box"><h2>Members</h2><div id="mem"><span class="spin"></span></div></div>`;
  drawRequests();
  wirePicker($("invM"));
  $("invB").onclick = async () => {
    const mods = readPicker($("invM")); if (mods && !mods.length) return toast("Choose at least one module", 1);
    const emails = [...new Set($("inv").value.toLowerCase().split(/[\s,;]+/).map(s => s.trim()).filter(Boolean))];
    if (!emails.length) return toast("Enter at least one email", 1);
    $("invB").disabled = true; $("invB").innerHTML = '<span class="spin"></span> Adding…';
    const out = [];
    for (const email of emails) { const { data, error } = await sb.rpc("admin_add_member", { member_email: email, member_role: $("invR").value, member_modules: mods }); out.push(error ? { email, err: error.message } : { email, pw: data }); }
    $("invB").disabled = false; $("invB").textContent = "Add and create passwords"; $("inv").value = "";
    showPasswords(out); loadMembers();
  };
  loadMembers();
}
function drawRequests() {
  const box = $("reqBox"); if (!box) return;
  if (!PENDING.length) { box.innerHTML = ""; return; }
  box.innerHTML = `<div class="box" style="margin-bottom:16px;border-color:rgba(255,181,71,.6)"><h2>Access requests <span class="newb">${PENDING.length}</span></h2>
    <table class="t"><tr><th>Email</th><th>Module</th><th>Requested</th><th></th></tr>${PENDING.map(r => `<tr><td>${esc(r.email)}</td><td>${r.module_n}. ${esc(modByN(r.module_n)?.title || "")}</td><td class="hint">${new Date(r.created_at).toLocaleDateString()}</td>
    <td style="text-align:right;white-space:nowrap"><button class="sbtn" data-ok="${r.id}">Approve</button> <button class="sbtn danger" data-no="${r.id}">Decline</button></td></tr>`).join("")}</table></div>`;
  const decide = async (id, ok) => { const { error } = await sb.rpc("admin_decide_request", { req_id: id, approve: ok }); if (error) return toast(error.message, 1);
    toast(ok ? "Access approved" : "Request declined"); await loadCourse(); drawRequests(); renderSide(); loadMembers(); };
  box.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => decide(+b.dataset.ok, true));
  box.querySelectorAll("[data-no]").forEach(b => b.onclick = () => decide(+b.dataset.no, false));
}
async function loadMembers() {
  const { data, error } = await sb.rpc("member_progress");
  if (error) { $("mem").innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
  $("mem").innerHTML = `<table class="t"><tr><th>Email</th><th>Role</th><th>Modules</th><th>Signed in</th><th>Lessons done</th><th>Last activity</th><th></th></tr>${data.map(m => `<tr><td>${esc(m.email)}</td><td>${m.role === "admin" ? '<b style="color:var(--amber)">Admin</b>' : "Learner"}</td><td>${m.role === "admin" ? '<span class="hint">All (admin)</span>' : `${modsLabel(m.modules)} <button class="sbtn" data-mods="${esc(m.email)}">Change</button>`}</td><td>${m.last_activity || m.lessons_done ? '<span class="ok-t">Yes</span>' : '<span class="off-t">Not yet</span>'}</td><td>${m.lessons_done} / ${READY.filter(l => m.role === "admin" || !m.modules || m.modules.includes(l.m)).length}</td><td class="hint">${m.last_activity ? new Date(m.last_activity).toLocaleDateString() : "—"}</td>
    <td style="text-align:right;white-space:nowrap">${m.email === ME.email ? '<span class="hint">you</span>' : `<button class="sbtn" data-tp="${esc(m.email)}">New password</button> <button class="sbtn" data-role="${esc(m.email)}" data-to="${m.role === "admin" ? "learner" : "admin"}">${m.role === "admin" ? "Make learner" : "Make admin"}</button> <button class="sbtn danger" data-rm="${esc(m.email)}">Remove</button>`}</td></tr>`).join("")}</table>`;
  document.querySelectorAll("[data-tp]").forEach(b => b.onclick = async () => {
    if (!confirm(`Create a new password for ${b.dataset.tp}? Their current password stops working.`)) return;
    const { data: pw, error } = await sb.rpc("admin_set_temp_password", { member_email: b.dataset.tp });
    showPasswords([error ? { email: b.dataset.tp, err: error.message } : { email: b.dataset.tp, pw }]); window.scrollTo(0, 0);
  });
  document.querySelectorAll("[data-mods]").forEach(b => b.onclick = () => {
    const em = b.dataset.mods, row = data.find(x => x.email === em), tr = b.closest("tr");
    if (tr.nextElementSibling && tr.nextElementSibling.classList.contains("modEd")) { tr.nextElementSibling.remove(); return; }
    const ed = document.createElement("tr"); ed.className = "modEd";
    ed.innerHTML = `<td colspan="7"><div class="box" style="padding:12px 14px"><b>Modules for ${esc(em)}</b>${modPicker("ed_" + em.replace(/\W/g, "_"), row.modules)}<div class="row" style="margin-top:10px"><button class="btn" data-save>Save</button><button class="btn alt" data-cancel>Cancel</button></div></div></td>`;
    tr.after(ed); const pk = ed.querySelector(".mpick"); wirePicker(pk);
    ed.querySelector("[data-cancel]").onclick = () => ed.remove();
    ed.querySelector("[data-save]").onclick = async () => {
      const mods = readPicker(pk); if (mods && !mods.length) return toast("Choose at least one module", 1);
      const { error } = await sb.from("members").update({ modules: mods }).eq("email", em);
      if (error) return toast(error.message, 1); toast("Access updated"); loadMembers();
    };
  });
  document.querySelectorAll("[data-rm]").forEach(b => b.onclick = async () => { if (!confirm(`Remove ${b.dataset.rm}? They will lose access.`)) return; const { error } = await sb.from("members").delete().eq("email", b.dataset.rm); if (error) return toast(error.message, 1); loadMembers(); });
  document.querySelectorAll("[data-role]").forEach(b => b.onclick = async () => { const { error } = await sb.from("members").update({ role: b.dataset.to }).eq("email", b.dataset.role); if (error) return toast(error.message, 1); loadMembers(); });
}

/* ---------- import: course folder (index.html + videos/), lesson packages (*.json) and videos ---------- */
function admImport() {
  $("adm").innerHTML = `<div class="box" style="margin-bottom:16px"><h2>Import the course folder</h2>
    <p class="hint">Unzip <b style="color:var(--ink)">AI_for_IT_Professionals_Course.zip</b>, then choose the unzipped folder. The app reads the lessons, quizzes and order from its index.html and uploads every video in its videos folder.</p>
    <div class="drop"><input type="file" id="folder" webkitdirectory directory multiple><br><span class="hint">Choose the folder</span></div>
    <label class="chk" style="margin-top:10px"><input type="checkbox" id="ovr"> Overwrite lessons that already exist (replaces any edits made here)</label>
    <label class="chk" style="margin-top:6px"><input type="checkbox" id="skipv" checked> Skip videos that are already uploaded</label></div>
  <div class="box" style="margin-bottom:16px"><h2>Add new lessons or videos</h2>
    <p class="hint">Choose files from a new lesson package: a <b style="color:var(--ink)">lesson .json</b> file and its <b style="color:var(--ink)">.mp4</b> video (named like <code>6-37.mp4</code> or <code>81_6-37_Title.mp4</code>). You can select several at once.</p>
    <div class="drop"><input type="file" id="files" multiple accept=".json,.mp4,video/mp4,application/json"></div></div>
  <div class="row" style="margin-bottom:10px"><button class="btn" id="go" disabled>Start import</button><span id="isum" class="hint"></span></div>
  <div class="log" id="log">Nothing selected yet.</div>`;
  let picked = [];
  const sel = () => { picked = [...$("folder").files, ...$("files").files];
    const v = picked.filter(f => /\.mp4$/i.test(f.name)).length, j = picked.filter(f => /\.json$/i.test(f.name)).length, h = picked.some(f => f.name === "index.html");
    $("isum").textContent = `${h ? "course index.html · " : ""}${j} lesson file${j === 1 ? "" : "s"} · ${v} video${v === 1 ? "" : "s"}`; $("go").disabled = !(v || j || h); };
  $("folder").onchange = $("files").onchange = sel;
  $("go").onclick = () => runImport(picked, $("ovr").checked, $("skipv").checked);
}
const lidFromName = n => { const m = n.match(/^\d+_(\d+)-(\d+)_/) || n.match(/^(\d+)-(\d+)(?:_.*)?\.(?:mp4|webm|json)$/i) || n.match(/^lesson[_-]?(\d+)[.-](\d+)/i); return m ? `${m[1]}.${m[2]}` : null; };
async function runImport(files, overwrite, skipExisting) {
  const log = $("log"); log.textContent = ""; const L = s => { log.textContent += s + "\n"; log.scrollTop = log.scrollHeight; };
  $("go").disabled = true; let ok = 0, bad = 0; const stay = e => { e.preventDefault(); e.returnValue = ""; }; window.addEventListener("beforeunload", stay);
  try {
    // 1) whole course from index.html
    const idx = files.find(f => f.name === "index.html");
    if (idx) {
      const s = await idx.text();
      const mm = s.match(/const MODULES = (\[[\s\S]*?\n\]);/), cm = s.match(/const CONTENT = (\{.*?\});\n/);
      if (!mm || !cm) L("✗ index.html doesn't look like the course file — skipped.");
      else {
        const MODS = Function('"use strict";return ' + mm[1])(), CONT = JSON.parse(cm[1]);
        const { error: e1 } = await sb.from("modules").upsert(MODS.map(m => ({ n: m.n, title: m.title, blurb: m.sum || "" })), { onConflict: "n", ignoreDuplicates: !overwrite });
        if (e1) throw e1; L(`✓ ${MODS.length} modules`);
        let sort = 0; const rows = [];
        for (const m of MODS) for (const [id, t, o] of m.lessons) { sort += 10; const c = CONT[id] || { points: [], task: "", quiz: [], len: "" };
          const d = (c.len || "").match(/(\d+):(\d+)/); rows.push({ id, module_n: m.n, title: t, grp: (o && o.g) || null, is_new: !!(o && o.nw), sort, duration_sec: d ? +d[1] * 60 + +d[2] : parseInt(c.len) || null, points: c.points || [], task: c.task || "", quiz: c.quiz || [] }); }
        const { error: e2 } = await sb.from("lessons").upsert(rows, { onConflict: "id", ignoreDuplicates: !overwrite });
        if (e2) throw e2; L(`✓ ${rows.length} lessons with key points, tasks and quizzes${overwrite ? " (existing ones overwritten)" : " (existing ones kept)"}`);
        await loadCourse();
      }
    }
    // 2) lesson packages
    for (const f of files.filter(f => /\.json$/i.test(f.name))) {
      try { const j = JSON.parse(await f.text()); const list = Array.isArray(j) ? j : [j];
        for (const p of list) {
          if (!p.id || !p.title) throw new Error("needs at least id and title");
          const modN = p.module || +p.id.split(".")[0];
          if (!modByN(modN)) { const { error } = await sb.from("modules").insert({ n: modN, title: p.module_title || `Module ${modN}`, blurb: "" }); if (error) throw error; await loadCourse(); }
          const exists = !!ROWS[p.id];
          if (exists && !overwrite && !p.update) { L(`• ${p.id} already exists — kept (tick Overwrite to replace)`); continue; }
          const after = p.after && ROWS[p.after] ? p.after : (() => { const ls = ALL.filter(l => l.m === modN && l.id !== p.id); return ls.length ? ls[ls.length - 1].id : (ALL.length ? ALL[ALL.length - 1].id : "__start"); })();
          const row = { id: p.id, module_n: modN, title: p.title, grp: p.section || p.grp || null, is_new: p.is_new !== false, published: p.published !== false, sort: sortAfter(after, p.id), points: p.points || [], task: p.task || "", quiz: p.quiz || [], updated_at: new Date().toISOString() };
          const { error } = await sb.from("lessons").upsert(row, { onConflict: "id" }); if (error) throw error;
          L(`✓ lesson ${p.id} ${p.title}`); ok++; await loadCourse();
        }
      } catch (e) { L(`✗ ${f.name}: ${e.message}`); bad++; }
    }
    // 3) videos
    const vids = files.filter(f => /\.(mp4|webm)$/i.test(f.name));
    let i = 0;
    for (const f of vids) {
      i++; const id = lidFromName(f.name);
      if (!id) { L(`✗ ${f.name}: can't tell which lesson this is (name it like 6-37.mp4)`); bad++; continue; }
      if (!ROWS[id]) { L(`✗ ${f.name}: lesson ${id} doesn't exist yet — import its lesson file first`); bad++; continue; }
      if (skipExisting && ROWS[id].video_path) { L(`• [${i}/${vids.length}] ${id} already has a video — skipped`); continue; }
      try { await uploadVideo(id, f); ok++; L(`✓ [${i}/${vids.length}] video for ${id} (${(f.size / 1048576).toFixed(1)} MB)`); }
      catch (e) { bad++; L(`✗ [${i}/${vids.length}] ${id}: ${e.message}`); }
    }
    await loadCourse(); L(`\nDone. ${ok} uploaded${bad ? `, ${bad} problem${bad > 1 ? "s" : ""}` : ""}.`); renderSide();
  } catch (e) { L("✗ " + e.message); }
  window.removeEventListener("beforeunload", stay); $("go").disabled = false;
}

/* ---------------- routing ---------------- */
function route() {
  const h = location.hash;
  if (h === "#plan") return planView();
  if (h === "#admin") return adminView();
  const m = h.match(/^#lesson-(\d+)-(\d+)$/); if (m) return go(m[1] + "." + m[2]);
  home();
}
$("planBtn").onclick = async () => { if (!plan.set) await savePlan(); planView(); };
$("adminBtn").onclick = () => adminView();
$("soBtn").onclick = signOut;
{ const cp = document.createElement("button"); cp.textContent = "Change password"; cp.onclick = () => passwordView(); $("soBtn").before(cp); }
document.querySelector("[data-home]").onclick = () => { home(); $("side").classList.remove("open"); };
$("menuBtn").onclick = () => $("side").classList.toggle("open");
window.addEventListener("hashchange", () => { if (!ME.role) return; const h = location.hash; if (h === "#plan" && current !== "plan") return planView(); if (h === "#admin" && current !== "admin") return adminView(); const m = h.match(/^#lesson-(\d+)-(\d+)$/); const id = m ? m[1] + "." + m[2] : null; if (id && id !== current) go(id); else if (!h && current !== null) home(); });
sb.auth.onAuthStateChange(ev => { if (ev === "SIGNED_OUT" && ME.email) location.reload(); });
boot();
