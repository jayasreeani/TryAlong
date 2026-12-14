/* Loader: sets the saved theme (light by default), then runs the course app scripts in order. Try Along flow: Practical Series (main) + Learning Library (AI & Python topics -> modules -> lessons). */
try { document.documentElement.setAttribute("data-theme", localStorage.getItem("sh-theme") || "light"); } catch (e) { document.documentElement.setAttribute("data-theme", "light"); }
var TA_PATCH = {
  "courses.js": [
    [/,\s*\{\s*id:\s*"k401"[\s\S]*?\}/, ""]
  ],
  "login.js": [
    [/,\s*\["k401",\s*"401\(k\)"\],\s*\["salesforce",\s*"Salesforce"\]/, ""],
    ["Learn AI, Python, 401(k) and Salesforce", "Learn AI and Python"]
  ],
  "profile.js": [
    [", 401(k) systems", ""]
  ],
  "detective.js": [
    [/\}\)\(\);\s*$/, "__SERIES__\n})();\n"]
  ],
  "skillhub.js": [
    ['const ORDER = ["ai", "python", "k401", "salesforce"];', 'const ORDER = ["ai", "python"];'],
    ['const ROADMAP = { k401: ["Participant portal", "Plan sponsor portal", "Employer portal", "Advisor portal"] };', 'const ROADMAP = {};'],
    ['ai: "AI", python: "Python"', 'ai: "Artificial Intelligence", python: "Python"'],
    ['ai: "From AI basics to agentic AI and Claude"', 'ai: "From the fundamentals of artificial intelligence to applying Claude in your everyday work"'],
    ['esc(next.id + " " + next.t)', 'esc(next.t)'],
    ['main.querySelectorAll(".tcard").forEach(b => b.onclick = () => { const p =', 'main.querySelectorAll(".tcard").forEach(b => b.onclick = () => { if (b.dataset.course === cur) return taModules(cur); window.__TA_SHOW = b.dataset.course; const p ='],
    [/  function build\(cur, T\) \{\n/, "__FLOW__\n  function build(cur, T) {\n    if (window.__TA_SHOW === cur) { window.__TA_SHOW = null; return taModules(cur); }\n    return taHome(cur, T);\n"]
  ]
};
(async function () {
  var files = ["app-core.js", "courses.js", "scenes.js", "skillhub.js", "topics.js", "profile.js", "welcome.js", "topicintro.js", "login.js", "tryalong.js", "detective.js"];
  var all = await Promise.all(files.concat(["flow.js", "series.js"]).map(function (f) { return fetch(f, { cache: "no-cache" }).then(function (r) { return r.text(); }); }));
  var series = all.pop(); var flow = all.pop();
  all.forEach(function (t, i) {
    (TA_PATCH[files[i]] || []).forEach(function (p) { var rep = p[1].replace("__FLOW__", function () { return flow; }).replace("__SERIES__", function () { return series; }); t = t.replace(p[0], function () { return rep; }); });
    var s = document.createElement("script");
    s.textContent = t + "\n//# sourceURL=" + files[i];
    document.body.appendChild(s);
  });
})();
/* Brand tagline (login card and sidebar): exact Try Along brand line. */
(function () {
  var TL = "Real problems. Real AI. Try along.";
  function fix() { document.querySelectorAll(".brand span").forEach(function (s) { if (s.children.length === 0 && s.textContent !== TL && /^From /.test(s.textContent)) s.textContent = TL; }); }
  new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true });
  fix();
})();
