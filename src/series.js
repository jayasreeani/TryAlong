/* ---- Series layer (appended inside detective.js): problem-based practical series ---- */
var SER = {
  scrum: { name: "Scrum Master Survival Series", word: "Lesson", pop: true, cover: "#E3DEFF", icon: "chal",
    blurb: "Solve real Scrum challenges with AI, from sprint planning to stakeholder updates.", mins: "5–7 min each",
    lessons: [
      ["Sprint Planning Optimizer", "Turn a messy backlog into a realistic sprint plan with AI.", "Paste your backlog and ask AI which items fit in one sprint.", 6],
      ["The Blocker Detective", "Spot the blockers hiding in stand-up updates before they slow the team down.", "Paste three days of stand-up notes and ask AI to list every blocker.", 5],
      ["Sprint Retrospective Analyzer", "Turn feedback into actionable improvements using AI.", "Analyse the feedback and suggest 3 key improvements.", 5],
      ["Silent Team Member Detector", "Notice who is not speaking up and find gentle ways to bring them in.", "Give AI a meeting summary and ask who was quiet and why it matters.", 6],
      ["Scope Creep Detector", "Compare the original scope with new requests and flag the drift.", "List the original scope and the new requests, then ask AI what has crept in.", 6],
      ["Delivery Health Checker", "Read the signs of a healthy or struggling delivery from simple team data.", "Give AI your sprint numbers and ask for a one-paragraph health check.", 7],
      ["Stakeholder Communication Assistant", "Draft clear, calm updates for stakeholders in minutes.", "Write this week’s facts, then ask AI to turn them into a stakeholder update.", 6]
    ] },
  detective: { name: "AI Detective Series", word: "Case", cover: "#DDF3FF", icon: "search",
    blurb: "Find one repetitive task in your week and crack it with AI, one case at a time.", mins: "5–7 min each", lessons: CASES },
  auto: { name: "AI Automation Studio", soon: true, cover: "#FFF1BF", icon: "set", count: 6, blurb: "Build small AI helpers that do your repeating work for you." }
};
var SORDER = ["scrum", "detective", "auto"];
function sid() { return view.s && SER[view.s] && !SER[view.s].soon ? view.s : "scrum"; }
function doneOf(s) { if (s === "detective") return ST.solved; ST.s = ST.s || {}; return (ST.s[s] = ST.s[s] || []); }
function nextIn(s) { var d = doneOf(s), L = SER[s].lessons; for (var i = 0; i < L.length; i++) if (d.indexOf(i) < 0) return i; return -1; }
function totalDone() { return doneOf("scrum").length + doneOf("detective").length; }
function anyComplete() { return ["scrum", "detective"].some(function (s) { return doneOf(s).length >= SER[s].lessons.length; }); }
badgeList = function () { var t = totalDone(); return [["First lesson", "#FFD84D", t >= 1], ["Halfway there", "#C9B6FF", t >= 4], ["Series complete", "#7DE3F0", anyComplete()], ["5 day streak", "#FF9AB8", false]]; };
function closeCase(i) {
  var s = sid(), d = doneOf(s), last = SER[s].lessons.length - 1;
  if (d.indexOf(i) < 0) { d.push(i); ST.points += i === last ? 100 : 20; save(); }
  view = i === last ? { n: "prog" } : { n: "mission", s: s }; render();
  toast(i === last ? "Series complete. Well done" : SER[s].word + " " + (i + 1) + " complete");
}
(function () {
  var s = document.createElement("style");
  s.textContent = "#dx .sg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}#dx .sc{text-align:left;padding:0;overflow:hidden;display:flex;flex-direction:column;width:100%}#dx .sc:hover:not(.soon){border-color:#5B3DF5}#dx .sc.soon{opacity:.7;cursor:default}#dx .sc .cv{height:132px;display:grid;place-items:center;position:relative}#dx .sc .cv i{width:76px;height:76px;border-radius:50%;background:#fff;color:#2A1D8F;display:grid;place-items:center;box-shadow:0 6px 18px rgba(42,29,143,.18)}#dx .sc .cv .pp{position:absolute;left:14px;top:14px}#dx .sc .bd2{padding:18px 20px 20px;display:flex;flex-direction:column;gap:8px}#dx .sc h3{font-size:20px}#dx .sc small{color:#6B6896;font-weight:600;font-size:13px}#dx .ch3{display:flex;flex-direction:column;gap:10px;margin-top:14px}#dx .ch3 div{display:flex;gap:12px;align-items:center;font-weight:600;font-size:15px}#dx .ch3 b{width:28px;height:28px;border-radius:50%;background:#ECE8FF;color:#2A1D8F;display:grid;place-items:center;font:700 13px 'Bricolage Grotesque',sans-serif;flex:none}#dx .roll{display:flex;align-items:center;gap:20px;border-radius:24px;padding:26px 30px;background:linear-gradient(120deg,#5B3DF5,#8B6CFF);color:#fff}#dx .roll h2{font-size:28px}#dx .roll small{color:#E6E1FF;font-weight:600;font-size:15px}#dx .pr{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid #E4E1F7;width:100%;text-align:left}#dx .pr:last-child{border:0}#dx .pr .pi{width:56px;height:56px;border-radius:14px;display:grid;place-items:center;flex:none;color:#2A1D8F}#dx .g2h{display:grid;grid-template-columns:1.6fr 1fr;gap:16px}#dx .ym{background:#FFF8E6;display:flex;flex-direction:column;gap:10px;padding:26px}#dx .ym h2{font-size:30px}#dx .ym p{margin:0;color:#4B4778;font-size:16px;max-width:520px}#dx .yp{display:flex;flex-direction:column;gap:14px}#dx .rg{display:flex;align-items:center;gap:20px}#dx .rl{display:flex;flex-direction:column;gap:10px;flex:1}#dx .rl div{display:flex;justify-content:space-between;font-weight:600;font-size:15px;border-bottom:1px solid #E4E1F7;padding-bottom:8px}#dx .rl b{font-family:'Bricolage Grotesque',sans-serif}@media (max-width:900px){#dx .g2h{grid-template-columns:1fr}#dx .sg{grid-template-columns:1fr}}";
  document.head.appendChild(s);
})();
function dash() {
  var sc = SER.scrum, nx = nextIn("scrum"), d = doneOf("scrum"), n = sc.lessons.length, t = totalDone();
  var cur = nx >= 0 ? sc.lessons[nx] : null, pct = Math.round(d.length / n * 100);
  var circ = 2 * Math.PI * 52, off = circ * (1 - pct / 100);
  var cards = SORDER.map(function (k) {
    var x = SER[k], dd = x.soon ? 0 : doneOf(k).length, nn = x.soon ? x.count : x.lessons.length;
    return '<button class="card sc' + (x.soon ? " soon" : "") + '" ' + (x.soon ? 'aria-disabled="true"' : 'data-a="mission" data-s="' + k + '"') + '><span class="cv" style="background:' + x.cover + '">' + (x.pop ? '<span class="chip pp">Popular</span>' : "") + (x.soon ? '<span class="pill pp" style="background:#fff;color:#6B4A00">Coming soon</span>' : "") + '<i>' + ic(x.icon, 36, 2) + '</i></span><span class="bd2"><h3>' + x.name + '</h3><small>' + nn + (x.soon ? " lessons planned" : " practical lessons \u00B7 " + dd + " done") + '</small></span></button>';
  }).join("");
  return topbar("Welcome back, Jayasree", "Ready for a new AI adventure?") +
    '<section class="hero">' + bgScene() + '<div class="cp"><span class="chip">This week\u2019s series</span><h1 style="font-size:clamp(34px,4.6vw,56px)">Scrum Master Survival</h1><p>Real problems a Scrum Master faces, solved with AI. Seven short lessons, each with a challenge you try yourself.</p><button class="cta" data-a="mission" data-s="scrum">Start the series' + ic("arrow", 18, 2.6) + '</button></div><div class="dt">' + det(300) + '</div></section>' +
    '<div class="g2h"><div class="card ym"><span class="chip" style="align-self:flex-start">Your mission</span>' +
      (cur ? '<small style="color:#6B6896;font-weight:700">Lesson ' + (nx + 1) + ' of ' + n + ' \u00B7 ' + cur[3] + ' min</small><h2>' + esc(cur[0]) + '</h2><p>' + esc(cur[1]) + '</p><button class="cta v" data-a="case" data-i="' + nx + '" data-s="scrum">Start lesson' + ic("arrow", 18, 2.6) + '</button>' : '<h2>Series complete</h2><p>Great work. Pick another series below.</p>') +
    '</div><div class="card yp"><h3 style="font-size:20px">Your progress</h3><div class="rg"><svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#E4E1F7" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="#5B3DF5" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 60 60)"/><text x="60" y="67" text-anchor="middle" font-size="24" font-weight="800" fill="#1B1740">' + pct + '%</text></svg><div class="rl"><div><span>Lessons completed</span><b>' + t + '</b></div><div><span>Badges earned</span><b>' + badgeList().filter(function (b) { return b[2]; }).length + '</b></div><div><span>Points</span><b>' + ST.points + '</b></div></div></div><button class="btn3" data-a="prog" style="align-self:flex-start">View details</button></div></div>' +
    '<div><h3 class="sec" style="margin-bottom:6px">Learning series</h3><p style="margin:0 0 16px;color:#6B6896;font-weight:500">Real problems. Real AI. Try along.</p><div class="sg">' + cards + '</div></div>';
}
function mission() {
  var s = sid(), x = SER[s], L = x.lessons, d = doneOf(s), nx = nextIn(s), n = L.length;
  var rows = L.map(function (c, i) {
    var dn = d.indexOf(i) >= 0, isn = i === nx;
    var pill = dn ? ["Done", "#0C6B49", "#D9F6EA"] : isn ? ["Next", "#2A1D8F", "#ECE8FF"] : null;
    return '<button class="cr' + (isn ? " nx" : "") + '" data-a="case" data-i="' + i + '" data-s="' + s + '"><span class="cc" style="background:' + (pill ? pill[2] : "#F1EFFF") + ';color:' + (pill ? pill[1] : "#6B6896") + '">' + (dn ? ic("check", 20, 2.4) : '<b style="font:700 15px \'Bricolage Grotesque\',sans-serif;margin:0">' + (i + 1) + '</b>') + '</span><span class="tx"><b>' + esc(c[0]) + '</b><span class="d">' + esc(c[1]) + '</span></span>' + (pill ? '<span class="pill" style="background:' + pill[2] + ';color:' + pill[1] + '">' + pill[0] + '</span>' : "") + '</button>';
  }).join("");
  return '<div class="crumb"><a data-a="dash">Series</a><span>/</span><b style="color:#1B1740">' + x.name + '</b></div>' +
    '<div class="mh"><div><span class="chip">Try Along series</span><h1>' + x.name + '</h1><p>' + x.blurb + '</p><div style="font-size:14px;color:#6B6896;font-weight:600;margin-bottom:10px">' + n + ' practical lessons · ' + x.mins + '</div><div class="bar"><i style="width:' + Math.round(d.length / n * 100) + '%"></i></div><div style="font-size:13px;color:#0C6B49;margin-top:6px;font-weight:700">' + d.length + ' of ' + n + ' completed</div></div><div class="pic">' + (s === "detective" ? det(190) : '<span style="padding:34px 0;line-height:0;color:#2A1D8F">' + ic(x.icon, 110, 1.6) + '</span>') + '</div></div>' +
    '<div><h3 class="sec" style="margin-bottom:14px">Your lessons</h3><div class="cs">' + rows + '</div></div>' +
    '<div class="ft"><button class="btn3" data-a="dash">&larr; All series</button><span class="r"></span>' + (nx >= 0 ? '<button class="btn2" data-a="case" data-i="' + nx + '" data-s="' + s + '">Explore a lesson</button>' : '<button class="btn2" data-a="prog">See your progress</button>') + '</div>';
}
function kase(i) {
  var s = sid(), x = SER[s], c = x.lessons[i], n = x.lessons.length, dn = doneOf(s).indexOf(i) >= 0, note = ST.notes[s + i] || "";
  return '<div class="crumb"><a data-a="dash">Series</a><span>/</span><a data-a="mission" data-s="' + s + '">' + x.name + '</a><span>/</span><b style="color:#1B1740">' + x.word + ' ' + (i + 1) + '</b></div>' +
    '<div><span class="pill" style="background:#ECE8FF;color:#2A1D8F">' + x.word + ' ' + (i + 1) + ' of ' + n + '</span> <span style="color:#6B6896;font-weight:600;font-size:14px;margin-left:8px">' + c[3] + ' min</span><h1 style="font-size:clamp(28px,3.8vw,40px);margin-top:12px">' + esc(c[0]) + '</h1><p style="margin:8px 0 0;color:#6B6896;font-size:17px;font-weight:500">' + esc(c[1]) + '</p></div>' +
    '<div class="vid"><svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="500" cy="40" r="170" fill="#241F6B"/><circle cx="80" cy="300" r="120" fill="#fff" opacity=".05"/></svg><div class="pb"><i>' + ic("play", 36) + '</i>Video for this lesson is coming soon</div></div>' +
    '<div class="chal"><span class="chip">Your challenge</span><p style="margin:12px 0 0;font-weight:700;line-height:1.5;font-size:18px">' + esc(c[2]) + '</p><div class="ch3"><div><b>1</b>Understand the problem</div><div><b>2</b>Follow the AI solution</div><div><b>3</b>Try it yourself</div></div></div>' +
    '<div class="card"><h3 style="font-size:20px;margin-bottom:12px">Your notes and result</h3><textarea id="dxNote" placeholder="Write what you tried and what you got">' + esc(note) + '</textarea></div>' +
    '<div class="ft">' + (i > 0 ? '<button class="btn3" data-a="case" data-i="' + (i - 1) + '" data-s="' + s + '">&larr; ' + x.word + ' ' + i + '</button>' : '<button class="btn3" data-a="mission" data-s="' + s + '">&larr; ' + x.name + '</button>') +
    '<span class="r"></span>' + (dn ? '<span class="pill" style="background:#D9F6EA;color:#0C6B49">Completed</span>' + (i < n - 1 ? '<button class="btn2" data-a="case" data-i="' + (i + 1) + '" data-s="' + s + '">Next ' + x.word.toLowerCase() + ' &rarr;</button>' : '<button class="btn2" data-a="prog">See your progress</button>') : '<button class="btn2" data-a="close" data-i="' + i + '">Mark complete</button>') + '</div>';
}
function prog() {
  var t = totalDone();
  var rows = ["scrum", "detective"].map(function (k) { var x = SER[k], d = doneOf(k).length, n = x.lessons.length; return '<button class="pr" data-a="mission" data-s="' + k + '"><span class="pi" style="background:' + x.cover + '">' + ic(x.icon, 28, 2) + '</span><span style="flex:1"><b style="display:block;font:700 17px \'Bricolage Grotesque\',sans-serif">' + x.name + '</b><small style="color:#6B6896;font-weight:600;font-size:13px">' + d + ' / ' + n + ' completed</small><span class="bar" style="max-width:none;margin-top:6px"><i style="width:' + Math.round(d / n * 100) + '%"></i></span></span></button>'; }).join("");
  var bl = badgeList().map(function (b) { return '<div class="card" style="text-align:center;' + (b[2] ? "" : "opacity:.5") + '"><i style="display:grid;place-items:center;width:64px;height:64px;border-radius:50%;margin:0 auto 10px;background:' + b[1] + '">' + ic("star", 30) + '</i><b style="font:700 16px \'Bricolage Grotesque\'">' + b[0] + '</b><div style="font-size:12px;color:#6B6896;font-weight:600;margin-top:2px">' + (b[2] ? "Earned" : "Not yet earned") + '</div></div>'; }).join("");
  return topbar("Your learning", "My Learning") +
    '<div class="roll"><span class="tile" style="background:rgba(255,255,255,.18);color:#FFD84D">' + ic("ach", 30) + '</span><div><h2>' + (t ? "You’re on a roll!" : "Ready when you are") + '</h2><small>' + t + ' lessons completed</small></div></div>' +
    '<div><h3 class="sec" style="margin-bottom:6px">Your series progress</h3><div class="card" style="padding:8px 22px">' + rows + '</div></div>' +
    '<div><h3 class="sec" style="margin-bottom:14px">Achievements</h3><div class="g4">' + bl + '</div></div>';
}
function banner() {
  var m = document.getElementById("main"); if (!m || m.querySelector("#dxBanner")) return;
  var cards = m.querySelectorAll(".tcard"); if (!cards.length) return;
  var host = cards[cards.length - 1].parentNode;
  var b = document.createElement("button"); b.id = "dxBanner"; b.type = "button";
  b.innerHTML = '<span class="chip">Practical series</span><span class="t"><b>Scrum Master Survival Series</b><span class="s">Real problems, solved with AI. Seven short lessons with a challenge in each.</span></span><span class="go">Explore series</span>';
  b.onclick = function () { open("dash"); };
  host.parentNode.insertBefore(b, host.nextSibling);
}
