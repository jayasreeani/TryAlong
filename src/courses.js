/* Course picker: lets learners switch between the courses in the `courses` table
   (AI for IT Professionals, Python Foundations, 401(k) Domain Training). Loaded after app-core.js and wraps
   its loadCourse / home / route functions; app-core.js itself is unchanged. */
(function () {
  const FALLBACK = [
    { id: "ai", title: "AI for IT Professionals", blurb: "From AI basics to agentic AI and Claude." },
    { id: "python", title: "Python Foundations", blurb: "26 lessons in 7 modules: from your first print() to OOP and super()." },
    { id: "k401", title: "401(k) Domain Training", blurb: "How a 401(k) account starts and runs, step by step through the portals." }
  ];
  const LOOK = {
    ai: { logo: "AI", name: "AI FOR IT PROFESSIONALS", tag: "From AI basics to Claude", tab: "AI for IT" },
    python: { logo: "Py", name: "PYTHON FOUNDATIONS", tag: "From print() to OOP", tab: "Python" },
    k401: { logo: "401", name: "401(K) DOMAIN TRAINING", tag: "From new hire to retirement", tab: "401(k)" }
  };
  const PREFIX = { py: "python", k: "k401" };
  let LIST = null, OF = {};
  let CUR = "ai";
  try { CUR = localStorage.getItem("course") || "ai"; } catch (e) {}
  const courseOf = n => OF[n] || (+n >= 200 ? "k401" : +n >= 100 ? "python" : "ai");
  const info = id => (LIST || FALLBACK).find(c => c.id === id) || FALLBACK[0];
  const look = id => LOOK[id] || { logo: id.slice(0, 2).toUpperCase(), name: info(id).title.toUpperCase(), tag: info(id).blurb || "", tab: info(id).title };

  const css = document.createElement("style");
  css.textContent = `
.cpick{display:flex;gap:6px;margin:0 0 14px;padding:4px;border:1px solid var(--edge);border-radius:12px;background:var(--panel)}
.cpick button{flex:1;border:0;border-radius:9px;padding:8px 6px;background:transparent;color:var(--muted);font-size:13px;font-weight:600}
.cpick button:hover{color:var(--ink)}
.cpick button.on{background:linear-gradient(135deg,var(--violet),var(--cyan));color:#0a0e1f}`;
  document.head.appendChild(css);

  function paint() {
    const side = document.getElementById("side");
    if (!side) return;
    let bar = document.getElementById("coursePick");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "coursePick"; bar.className = "cpick";
      const brand = side.querySelector(".brand");
      if (brand && brand.nextSibling) side.insertBefore(bar, brand.nextSibling); else side.prepend(bar);
    }
    const list = LIST || FALLBACK;
    bar.innerHTML = list.map(c => `<button data-course="${esc(c.id)}" class="${c.id === CUR ? "on" : ""}" title="${esc(c.title)}">${esc(look(c.id).tab)}</button>`).join("");
    bar.querySelectorAll("[data-course]").forEach(b => b.onclick = () => switchTo(b.dataset.course));
    const L = look(CUR), brand = side.querySelector(".brand");
    if (brand) {
      const lg = brand.querySelector(".logo"); if (lg) lg.textContent = L.logo;
      const b = brand.querySelector("b"); if (b) b.textContent = L.name;
      const s = brand.querySelector("span"); if (s) s.textContent = L.tag;
    }
    document.title = info(CUR).title + " – Course";
  }

  async function switchTo(id) {
    if (id === CUR) return;
    CUR = id;
    try { localStorage.setItem("course", id); } catch (e) {}
    history.replaceState(null, "", location.pathname);
    await loadCourse();
    home();
  }

  const origLoad = loadCourse;
  loadCourse = async function () {
    await origLoad();
    if (!LIST) {
      try {
        const [c, m] = await Promise.all([
          sb.from("courses").select("id,title,blurb,sort").order("sort"),
          sb.from("modules").select("n,course_id")
        ]);
        if (!c.error && c.data && c.data.length) LIST = c.data;
        if (!m.error && m.data) for (const r of m.data) if (r.course_id) OF[r.n] = r.course_id;
      } catch (e) {}
      if (!LIST) LIST = FALLBACK;
    }
    if (!LIST.some(c => c.id === CUR)) CUR = LIST[0].id;
    MODULES = MODULES.filter(m => courseOf(m.n) === CUR);
    ALL = ALL.filter(l => courseOf(l.m) === CUR);
    READY = READY.filter(l => courseOf(l.m) === CUR);
    if (MODULES.length && !MODULES.some(m => open[m.n])) open[MODULES[0].n] = true;
    paint();
  };

  const origHome = home;
  home = function () {
    const r = origHome.apply(this, arguments);
    if (CUR !== "ai") {
      const C = info(CUR);
      const h1 = document.querySelector("#main h1");
      if (h1 && h1.textContent === "AI for IT Professionals") h1.textContent = C.title;
      const lead = document.querySelector("#main .hero .lead");
      if (lead && /what is AI/.test(lead.textContent)) lead.textContent = (C.blurb || "") + " Each lesson is a short video, a quick quiz and a hands-on task.";
    }
    return r;
  };

  // Lesson ids look like "py.1" or "k.1", so their address is #lesson-py-1 / #lesson-k-1; the core router only knows #lesson-1-2.
  const origRoute = route;
  route = async function () {
    const m = location.hash.match(/^#lesson-([a-z]+)-(\d+)$/i);
    if (m) {
      const id = m[1] + "." + m[2];
      const want = PREFIX[m[1].toLowerCase()] || null;
      if (want && want !== CUR) {
        CUR = want; try { localStorage.setItem("course", want); } catch (e) {}
        await loadCourse();
      }
      if (ALL.some(l => l.id === id)) return go(id);
    }
    return origRoute.apply(this, arguments);
  };

  // If the app finished loading before this script ran, filter now and redraw.
  if (ME && ME.role && MODULES.length) loadCourse().then(() => route());
})();
