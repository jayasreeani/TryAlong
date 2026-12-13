/* SkillHub profile: full name, role, education, interests, goal. Overlay on the classic-script app; nothing in app-core.js is edited. */
(function () {
  var css = document.createElement("style");
  css.textContent = `
.pf{max-width:760px}
.pf .pfhead{display:flex;align-items:center;gap:18px;margin:6px 0 22px}
.pf .pfav{width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#7c5cff,#18a8e8);color:#fff;display:grid;place-items:center;font:700 26px "Space Grotesk",Inter,sans-serif;flex:none}
.pf .pfhead h1{margin:0;font-size:28px}.pf .pfhead small{display:block;color:var(--muted);font-size:14px;margin-top:2px}
.pf .pfgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.pf .pfgrid .wide{grid-column:1/-1}
.pf .field small{color:var(--muted);font-size:12px}
.pf textarea{min-height:84px}
.pf .pfrow{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:8px}
.pfback{background:none;border:0;color:var(--muted);font-weight:700;padding:0;margin-bottom:10px;cursor:pointer}
@media (max-width:700px){.pf .pfgrid{grid-template-columns:1fr}}`;
  document.head.appendChild(css);

  var P = null, loading = false;
  function initials() {
    var n = (P && P.full_name) || "";
    if (n) { var w = n.trim().split(/\s+/); return ((w[0] || "")[0] + ((w.length > 1 ? w[w.length - 1] : "")[0] || "")).toUpperCase(); }
    return ((ME.email || "?").split("@")[0] || "?").slice(0, 2).toUpperCase();
  }
  function firstName() { return P && P.full_name ? P.full_name.trim().split(/\s+/)[0] : ""; }
  function load() {
    if (P || loading || !ME.email) return; loading = true;
    sb.from("members").select("full_name,job_role,education,interests,goal").eq("email", ME.email).maybeSingle().then(function (r) {
      P = (r && r.data) || {}; apply();
    }, function () { P = {}; });
  }
  function apply() {
    document.querySelectorAll("#shTop .av").forEach(function (a) {
      var t = initials(); if (a.textContent !== t) a.textContent = t;
      if (!a.__pf) { a.__pf = 1; a.style.cursor = "pointer"; a.onclick = profileView; }
      a.title = (P && P.full_name ? P.full_name + " · " : "") + (ME.email || "") + " — your profile";
    });
    var h = document.querySelector(".dhead h1"), f = firstName();
    if (h && f) { var want = "Welcome back, " + f; if (h.textContent !== want) h.textContent = want; }
  }
  function profileView() {
    var main = document.getElementById("main"); if (!main) return;
    try { current = "profile"; } catch (e) {}
    var v = P || {}, E = function (s) { return String(s == null ? "" : s).replace(/[<>&"]/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]; }); };
    main.innerHTML = '<div class="pf"><button class="pfback" id="pfBack">← Back to dashboard</button>' +
      '<div class="pfhead"><span class="pfav">' + E(initials()) + '</span><div><h1>' + E(v.full_name || "Your profile") + '</h1><small>' + E(ME.email) + (ME.role === "admin" ? " · admin" : "") + "</small></div></div>" +
      '<div class="box"><form id="pfForm"><div class="pfgrid">' +
      '<div class="field wide"><label for="pfName">Full name</label><input type="text" id="pfName" maxlength="80" value="' + E(v.full_name) + '" placeholder="e.g. Jayasree Kuniyil" autocomplete="name"></div>' +
      '<div class="field"><label for="pfRole">Current role</label><input type="text" id="pfRole" maxlength="120" value="' + E(v.job_role) + '" placeholder="e.g. Senior Delivery Manager"></div>' +
      '<div class="field"><label for="pfEdu">Education</label><input type="text" id="pfEdu" maxlength="200" value="' + E(v.education) + '" placeholder="e.g. B.Tech, Computer Science"></div>' +
      '<div class="field wide"><label for="pfInt">Areas of interest</label><input type="text" id="pfInt" maxlength="300" value="' + E(v.interests) + '" placeholder="e.g. AI agents, Python automation, 401(k) systems"></div>' +
      '<div class="field wide"><label for="pfGoal">Where do you want to be next?</label><textarea id="pfGoal" maxlength="400" placeholder="Your future goal, e.g. lead AI projects, move into product management">' + E(v.goal) + '</textarea><small>This helps SkillHub suggest the right lessons for you later.</small></div>' +
      '</div><div class="pfrow"><button class="btn" id="pfSave">Save profile</button><button type="button" class="btn alt" id="pfPw">Change password</button></div><div id="pfMsg"></div></form></div></div>';
    document.getElementById("pfBack").onclick = function () { home(); };
    document.getElementById("pfPw").onclick = function () { passwordView(); };
    document.getElementById("pfForm").onsubmit = function (e) {
      e.preventDefault();
      var b = document.getElementById("pfSave"), m = document.getElementById("pfMsg"); b.disabled = true; b.textContent = "Saving…";
      var val = function (id) { return document.getElementById(id).value.trim(); };
      var np = { full_name: val("pfName"), job_role: val("pfRole"), education: val("pfEdu"), interests: val("pfInt"), goal: val("pfGoal") };
      sb.rpc("update_my_profile", { p_name: np.full_name, p_role: np.job_role, p_education: np.education, p_interests: np.interests, p_goal: np.goal }).then(function (r) {
        b.disabled = false; b.textContent = "Save profile";
        if (r && r.error) { m.innerHTML = '<div class="msg err">' + E(r.error.message) + "</div>"; return; }
        P = np; apply(); m.innerHTML = '<div class="msg ok">Profile saved.</div>';
        var h = document.querySelector(".pfhead h1"); if (h) h.textContent = np.full_name || "Your profile";
        var av = document.querySelector(".pfav"); if (av) av.textContent = initials();
      }, function (er) { b.disabled = false; b.textContent = "Save profile"; m.innerHTML = '<div class="msg err">' + E(er.message || "Could not save") + "</div>"; });
    };
    window.scrollTo(0, 0);
  }
  window.SH_PROFILE = profileView;
  new MutationObserver(function () { load(); apply(); }).observe(document.body, { childList: true, subtree: true });
  load();
})();
