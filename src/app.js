/* Loader: sets the saved theme (light by default), then runs the course app scripts in order. Try Along flow: topics -> module cards -> lesson cards. */
try { document.documentElement.setAttribute("data-theme", localStorage.getItem("sh-theme") || "light"); } catch (e) { document.documentElement.setAttribute("data-theme", "light"); }
var TA_PATCH = {
  "login.js": [
    [/,\s*\["k401",\s*"401\(k\)"\],\s*\["salesforce",\s*"Salesforce"\]/, ""],
    ["Learn AI, Python, 401(k) and Salesforce", "Learn AI and Python"]
  ],
  "detective.js": [
    ['view = { n: a, c: i || 0 }; render();', 'view = { n: a, c: i || 0, s: b.dataset.s || view.s }; render();'],
    ['if (a === "close") {', 'if (a === "close") { return closeCase(i); }\n    if (false) {'],
    ['cur === "dash" || cur === "mission" || cur === "case" ? "dash" : cur', 'cur === "mission" || cur === "case" ? "explore" : cur'],
    ['view.n === "prog" ? prog() : dash()', 'view.n === "prog" ? prog() : view.n === "explore" ? explore() : dash()'],
    [/ST\.notes\[view\.c\]/g, 'ST.notes[sid() + view.c]'],
    ['[["Home", "home", "home"], ["My Learning", "learn", "learn"], ["Challenges", "chal", "dash"], ["Achievements", "ach", "prog"], ["Profile", "prof", "soon"], ["Settings", "set", "soon"]]', '[["Home", "home", "dash"], ["Challenges", "chal", "explore"], ["My Learning", "ach", "prog"], ["Learning Library", "learn", "learn"], ["Profile", "prof", "soon"]]'],
    [/\}\)\(\);\s*$/, "__SERIES__\n})();\n"]
  ],
  "skillhub.js": [
    ['ai: "AI", python: "Python"', 'ai: "Artificial Intelligence", python: "Python"'],
    ['ai: "From AI basics to agentic AI and Claude"', 'ai: "From the fundamentals of artificial intelligence to applying Claude in your everyday work"'],
    ['esc(next.id + " " + next.t)', 'esc(next.t)'],
    ['main.querySelectorAll(".tcard").forEach(b => b.onclick = () => { const p =', 'main.querySelectorAll(".tcard").forEach(b => b.onclick = () => { if (b.dataset.course === cur) return taModules(cur); window.__TA_SHOW = b.dataset.course; const p ='],
    [/  function build\(cur, T\) \{\n/, "__FLOW__\n  function build(cur, T) {\n    if (window.__TA_SHOW === cur) { window.__TA_SHOW = null; return taModules(cur); }\n"]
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
/* Brand tagline (login card and sidebar): one line that fits every topic. */
(function () {
  var TL = "Real problems. Real AI. Try along.";
  function fix() { document.querySelectorAll(".brand span").forEach(function (s) { if (s.children.length === 0 && s.textContent !== TL && /^From /.test(s.textContent)) s.textContent = TL; }); }
  new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true });
  fix();
})();
