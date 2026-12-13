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
  s.textContent = `
#dx{background:#F5F6FE;color:#1B1642;font-family:Manrope,"Segoe UI",sans-serif}
#dx .sb{background:#fff;border-right:1px solid #E5E3F5;padding:24px 18px;gap:6px}
#dx .logo{background:linear-gradient(135deg,#6366F1,#7C3AED);box-shadow:0 6px 14px rgba(109,40,217,.28)}
#dx .brand{color:#6D28D9}
#dx .mi{border-radius:14px;color:#1B1642;padding:11px 14px}#dx .mi:hover{background:#F7F5FF;color:#6D28D9}
#dx .mi.on{background:linear-gradient(135deg,#6366F1,#7C3AED);color:#fff;font-weight:700;box-shadow:0 6px 16px rgba(109,40,217,.28)}
#dx .tag{background:linear-gradient(180deg,#F2EEFF,#EAE4FF);border-radius:18px;text-align:center;padding:20px 16px}#dx .tag small{color:#4B4869;font-size:12px;font-weight:600}#dx .tag b{color:#1B1642;font-size:18px}
#dx .card{border:1px solid #E5E3F5;border-radius:22px;box-shadow:0 2px 8px rgba(30,27,75,.05)}
#dx .cta{background:linear-gradient(180deg,#FDE047,#F59E0B);border-radius:999px;box-shadow:0 8px 20px rgba(245,158,11,.35);padding:13px 26px;font-size:15px}
#dx .cta.v{background:linear-gradient(135deg,#6366F1,#7C3AED);color:#fff;box-shadow:0 8px 18px rgba(109,40,217,.25)}
#dx .btn2{background:linear-gradient(135deg,#6366F1,#7C3AED);border-radius:14px;box-shadow:0 8px 18px rgba(109,40,217,.25)}#dx .btn2:hover{background:linear-gradient(135deg,#5558E8,#6D28D9)}
#dx .btn3{border:1px solid #E5E3F5;border-radius:14px}
#dx .bar{background:#E4E1F5}#dx .bar i{background:linear-gradient(135deg,#6366F1,#7C3AED)}#dx .bar.g i{background:linear-gradient(90deg,#16A34A,#22C55E)}
#dx .top h2{font-size:26px;font-weight:900;letter-spacing:-.025em}#dx .top small{font-size:13.5px;color:#767294}
#dx .pts{background:#FEF9C3;color:#854D0E}#dx .av{background:linear-gradient(135deg,#6366F1,#7C3AED);color:#fff}
#dx .mhero{position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(120deg,#1B2352,#2B2F80 60%,#3B2F9A);color:#fff;display:grid;grid-template-columns:260px 1fr 250px;gap:18px;align-items:center;padding:24px 28px;min-height:280px;box-shadow:0 18px 40px rgba(30,27,75,.14)}
#dx .mhero svg.bg{position:absolute;inset:0;width:100%;height:100%;opacity:.7}#dx .mhero>*{position:relative}
#dx .mhero .dt{align-self:end;line-height:0;margin-bottom:-24px}
#dx .mbadge{display:inline-flex;gap:6px;align-items:center;background:#FACC15;color:#1B1642;font-size:12px;font-weight:800;padding:5px 13px;border-radius:999px}
#dx .mhero h1{font-size:44px;font-weight:900;letter-spacing:-.03em;line-height:1.05;margin-top:12px}#dx .mhero h1 span{color:#FDE047}
#dx .mhero p{margin:6px 0 0;color:#E2E8F0;font-size:15px;font-weight:500;max-width:360px}
#dx .stk{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}#dx .stk span{background:#FEF9C3;color:#1B1642;font-size:11.5px;font-weight:800;padding:6px 10px;border-radius:8px;box-shadow:0 6px 14px rgba(0,0,0,.22);transform:rotate(-3deg)}#dx .stk span:nth-child(2){background:#FFFDF7;transform:rotate(2.5deg)}#dx .stk span:nth-child(3){background:#FDE68A;transform:rotate(-1.5deg)}
#dx .pst{display:flex;flex-direction:column;align-items:center;gap:14px}#dx .pnote{background:#FFFDF7;color:#1B1642;border-radius:12px;padding:16px 18px;width:100%;transform:rotate(-1.8deg);box-shadow:0 14px 28px rgba(0,0,0,.32);border:1px solid #EFE7D4}
#dx .pnote h4{margin:0 0 10px;font-size:14px;font-weight:800;text-align:center}#dx .pnote div{display:flex;gap:8px;align-items:center;font-size:12.5px;font-weight:600;color:#2E294E;margin-bottom:7px}#dx .pnote div:last-child{margin:0}#dx .pnote i{width:18px;height:18px;border-radius:50%;background:#FEF08A;color:#A16207;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:900;flex:none}
#dx .mid{display:grid;grid-template-columns:1.55fr 1fr;gap:20px;align-items:stretch}
#dx .cream{background:linear-gradient(135deg,#FFFDF5,#FFF9E6);border:1px solid #F3E9C9;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 2px 8px rgba(30,27,75,.05)}
#dx .ctab{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-right:20px}#dx .ctab b{background:#4C1D95;color:#fff;font-size:13px;font-weight:800;padding:8px 20px 9px 16px;border-bottom-right-radius:18px}
#dx .cbody{padding:18px 22px 22px;display:flex;flex-wrap:wrap;align-items:center;gap:18px}
#dx .orb{width:96px;height:96px;border-radius:50%;background:#FEF3C7;border:4px solid #FDE68A;display:grid;place-items:center;color:#92400E;flex:none}
#dx .ring{display:flex;flex-direction:column;gap:14px;background:#fff;border:1px solid #E5E3F5;border-radius:22px;padding:18px 20px;box-shadow:0 2px 8px rgba(30,27,75,.05)}
#dx .rw{position:relative;width:96px;height:96px;flex:none;display:grid;place-items:center}#dx .rw span{position:absolute;font-size:20px;font-weight:900}
#dx .rows{flex:1;display:flex;flex-direction:column;gap:9px;font-size:13px;font-weight:700}#dx .rows div{display:flex;justify-content:space-between}
#dx .strip{background:#F4F1FF;border-radius:12px;padding:10px 12px;font-size:12px;font-weight:600}
#dx .sh{display:flex;align-items:center;justify-content:space-between;gap:12px}#dx .sh h3{font-size:20px;font-weight:800}#dx .lnk{color:#6D28D9;font-weight:700;font-size:13px}#dx .lnk:hover{text-decoration:underline}
#dx .how{display:grid;grid-template-columns:1fr 24px 1fr 24px 1fr 24px 1fr;align-items:center;gap:8px;background:#fff;border:1px solid #E5E3F5;border-radius:20px;padding:24px 20px;box-shadow:0 2px 8px rgba(30,27,75,.05)}
#dx .hs{text-align:center;padding:4px 8px}#dx .hs .c{width:56px;height:56px;border-radius:50%;margin:0 auto 12px;display:grid;place-items:center}#dx .hs h4{margin:0;font-size:15px;font-weight:800}#dx .hs p{margin:5px 0 0;font-size:12.5px;color:#4B4869;line-height:1.4}#dx .ar{text-align:center;color:#A5B4FC;font-size:20px;font-weight:700}
#dx .s4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
#dx .mc{background:#fff;border:1px solid #E5E3F5;border-radius:18px;padding:16px;box-shadow:0 2px 8px rgba(30,27,75,.05);display:flex;flex-direction:column;justify-content:space-between;gap:12px;text-align:left;width:100%;transition:transform .15s,box-shadow .15s}
#dx .mc:hover:not(.soon){transform:translateY(-2px);box-shadow:0 10px 28px rgba(30,27,75,.08)}#dx .mc.soon{opacity:.75;cursor:default}
#dx .mp{display:inline-block;font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px}
#dx .mc h4{margin:8px 0 0;font-size:15px;font-weight:800}#dx .mc p{margin:4px 0 0;font-size:12px;color:#4B4869;line-height:1.4}
#dx .mc .ft2{display:flex;align-items:center;justify-content:space-between;gap:8px}#dx .mc .go{background:linear-gradient(135deg,#6366F1,#7C3AED);color:#fff;font-weight:700;font-size:12px;padding:7px 14px;border-radius:999px}#dx .mc .em{width:44px;height:44px;border-radius:13px;display:grid;place-items:center}
#dx .eh{border-radius:22px;background:linear-gradient(135deg,#272264,#4338CA 65%,#6366F1);padding:28px 30px;color:#fff;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;box-shadow:0 10px 28px rgba(30,27,75,.08)}#dx .eh h2{font-size:28px;font-weight:900;letter-spacing:-.025em;margin:10px 0 0}#dx .eh p{margin:6px 0 0;font-size:14px;color:#E0E7FF;max-width:460px}
#dx .fs{background:linear-gradient(135deg,#EEF2FF,#E0E7FF);border:1px solid #C7D2FE;border-radius:22px;padding:22px;display:grid;grid-template-columns:1.2fr 1fr;gap:24px;align-items:center;text-align:left;width:100%}
#dx .fs h3{font-size:24px;font-weight:900;margin:10px 0 0}#dx .fs p{margin:6px 0 0;font-size:14px;color:#4B4869}
#dx .cov{height:190px;border-radius:16px;display:grid;place-items:center;color:#4338CA}
#dx .s3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
#dx .sc2{background:#fff;border:1px solid #E5E3F5;border-radius:18px;overflow:hidden;box-shadow:0 2px 8px rgba(30,27,75,.05);display:flex;flex-direction:column;text-align:left;width:100%;transition:transform .15s}#dx .sc2:hover:not(.soon){transform:translateY(-2px)}#dx .sc2.soon{opacity:.8;cursor:default}
#dx .sc2 .cv2{height:130px;display:grid;place-items:center}#dx .sc2 .bd3{padding:16px;display:flex;flex-direction:column;gap:6px}#dx .sc2 h4{margin:6px 0 0;font-size:16px;font-weight:800}#dx .sc2 p{margin:0;font-size:12.5px;color:#4B4869}
#dx .dl{display:grid;grid-template-columns:1.15fr 1fr;gap:24px;align-items:start}
#dx .dc{background:#fff;border:1px solid #E5E3F5;border-radius:22px;overflow:hidden;box-shadow:0 2px 8px rgba(30,27,75,.05)}
#dx .lr{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px;border-bottom:1px solid #F1EFFA;width:100%;text-align:left}#dx .lr:hover{background:#FAF9FF}#dx .lr.nx{background:#F4F1FF}#dx .lr:last-child{border:0}
#dx .ln2{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;flex:none}
#dx .lw{display:grid;grid-template-columns:1.15fr .85fr;gap:24px;align-items:start}
#dx .ch3{display:flex;flex-direction:column;gap:10px;margin-top:16px}#dx .ch3 div{display:flex;gap:10px;align-items:center;font-size:13.5px;font-weight:600}#dx .ch3 b{width:26px;height:26px;border-radius:50%;background:#EDE9FE;color:#6D28D9;display:grid;place-items:center;font-size:12px;font-weight:800;flex:none}
#dx .roll{background:linear-gradient(135deg,#6366F1,#8B5CF6 60%,#60A5FA);border-radius:22px;padding:24px 28px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;box-shadow:0 10px 28px rgba(30,27,75,.08);color:#fff}#dx .roll h2{font-size:24px;font-weight:900}#dx .roll small{font-size:14px;opacity:.92;font-weight:600}
#dx .jc{display:flex;flex-wrap:wrap;align-items:center;gap:18px;background:#fff;border:1px solid #E5E3F5;border-radius:20px;padding:16px 18px;box-shadow:0 2px 8px rgba(30,27,75,.05);width:100%;text-align:left}
#dx .jc .th{width:72px;height:72px;border-radius:14px;display:grid;place-items:center;flex:none}
#dx .ac{background:#fff;border:1px solid #E5E3F5;border-radius:18px;padding:20px;text-align:center;box-shadow:0 2px 8px rgba(30,27,75,.05)}#dx .ac i{width:64px;height:64px;border-radius:50%;margin:0 auto 10px;display:grid;place-items:center}
#dx .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
@media (max-width:1080px){#dx .mhero{grid-template-columns:1fr}#dx .mhero .dt{display:none}#dx .s4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:900px){#dx .mid,#dx .dl,#dx .lw,#dx .fs{grid-template-columns:1fr}#dx .s3,#dx .g3{grid-template-columns:1fr}#dx .how{grid-template-columns:repeat(2,1fr)}#dx .ar{display:none}}
@media (max-width:560px){#dx .s4{grid-template-columns:1fr}}
`;
  document.head.appendChild(s);
})();
function topbar(sub, title) { return '<div class="top"><div><small>' + sub + '</small><h2>' + title + '</h2></div><div style="display:flex;gap:12px;align-items:center"><span class="pts">' + ST.points + ' points</span><span class="av">' + ic("prof", 20) + '</span></div></div>'; }
function covIcon(k) { return ic(SER[k].icon, 54, 1.7); }
function seriesCard(k) {
  var x = SER[k], soon = x.soon, nn = soon ? x.count : x.lessons.length, dd = soon ? 0 : doneOf(k).length;
  var tag = soon ? ["Coming soon", "#E2E8F0", "#475569"] : k === "scrum" ? ["Popular", "#FCE7F3", "#BE185D"] : ["New", "#DCFCE7", "#15803D"];
  return '<button class="mc' + (soon ? " soon" : "") + '" ' + (soon ? 'aria-disabled="true"' : 'data-a="mission" data-s="' + k + '"') + '><span><span class="mp" style="background:' + tag[1] + ';color:' + tag[2] + '">' + tag[0] + '</span><h4>' + x.name + '</h4><p>' + nn + (soon ? " lessons planned" : " lessons · " + dd + " done") + '</p></span><span class="ft2">' + (soon ? '<span></span>' : '<span class="go">Explore →</span>') + '<span class="em" style="background:' + x.cover + ';color:#4338CA">' + ic(x.icon, 24, 2) + '</span></span></button>';
}
function dash() {
  var dn = nextIn("detective"), d7 = doneOf("detective").length, L = SER.detective.lessons, cur = dn >= 0 ? L[dn] : null;
  var all = SER.scrum.lessons.length + L.length, t = totalDone(), pct = Math.round(t / all * 100), off = (238.76 * (1 - pct / 100)).toFixed(1);
  var steps = [["1. Investigate", "Find a real problem in your workflow", "#EDE9FE", "#5B21B6", "search"], ["2. Learn", "Discover AI solutions with practical examples", "#E0F2FE", "#0369A1", "bulb"], ["3. Apply", "Try the solution and see the difference", "#DCFCE7", "#15803D", "check"], ["4. Share", "Celebrate your small win", "#F3E8FF", "#6D28D9", "star"]];
  var how = steps.map(function (x, i) { return (i ? '<div class="ar">→</div>' : "") + '<div class="hs"><div class="c" style="background:' + x[2] + ';color:' + x[3] + '">' + ic(x[4], 26) + '</div><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join("");
  var cards = SORDER.map(seriesCard).join("") + '<button class="mc" data-a="learn"><span><span class="mp" style="background:#EDE9FE;color:#6D28D9">Courses</span><h4>Learning Library</h4><p>AI and Python courses</p></span><span class="ft2"><span class="go">Open →</span><span class="em" style="background:#EDE9FE;color:#6D28D9">' + ic("learn", 24, 2) + '</span></span></button>';
  return topbar("Welcome back 👋", "Ready for a new AI adventure?") +
    '<section class="mhero">' + bgScene() + '<div class="dt">' + det(260) + '</div><div><span class="mbadge">★ This week’s adventure</span><h1><span>AI</span> Detective</h1><p style="color:#fff;font-weight:800;margin-top:8px">Mission 01: Spot the Repetitive Task</p><p>Find that annoying, repetitive task in your day. Let’s see how AI can help!</p><div class="stk"><span>Find Clues</span><span>Explore AI</span><span>Try &amp; Solve</span></div></div><div class="pst"><div class="pnote"><h4>Your mission:</h4><div><i>✓</i>Spot a repetitive task</div><div><i>✓</i>Explore how AI can help</div><div><i>✓</i>Share your finding</div></div><button class="cta" data-a="mission" data-s="detective">Start mission →</button></div></section>' +
    '<section class="mid"><div class="cream"><div class="ctab"><b>🎯 Your mission</b><span style="display:flex;align-items:center;gap:10px;min-width:170px"><span class="bar" style="flex:1;max-width:none;background:#EDE7D1"><i style="width:' + Math.round(d7 / L.length * 100) + '%"></i></span><span style="font-size:12px;font-weight:800;white-space:nowrap">' + d7 + ' / ' + L.length + ' steps</span></span></div><div class="cbody"><span class="orb">' + ic("search", 44, 1.8) + '</span><div style="flex:1;min-width:210px">' +
    (cur ? '<span class="mp" style="background:#FEF08A;color:#854D0E">Case ' + (dn + 1) + '</span><h3 style="font-size:20px;font-weight:900;margin-top:6px">' + esc(cur[0]) + '</h3><div style="font-size:12.5px;font-weight:600;color:#767294;margin-top:3px">⏱ ~' + cur[3] + ' mins</div><p style="font-size:13px;color:#4B4869;margin:7px 0 0">' + esc(cur[1]) + '</p><button class="cta v" style="margin-top:12px;padding:10px 22px" data-a="case" data-i="' + dn + '" data-s="detective">Start mission →</button>' : '<h3 style="font-size:20px;font-weight:900">Mission complete</h3><p style="font-size:13px;color:#4B4869">All cases solved. Try the Scrum Master series next.</p>') +
    '</div></div></div><div class="ring"><div class="sh"><b style="font-size:15px;font-weight:800">📊 Your progress</b><button class="lnk" data-a="prog">View details ›</button></div><div style="display:flex;align-items:center;gap:18px"><div class="rw"><svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="38" fill="none" stroke="#EAE6FF" stroke-width="10"/><circle cx="48" cy="48" r="38" fill="none" stroke="#7C3AED" stroke-width="10" stroke-linecap="round" stroke-dasharray="238.76" stroke-dashoffset="' + off + '" transform="rotate(-90 48 48)"/></svg><span>' + pct + '%</span></div><div class="rows"><div><span>🏆 Lessons</span><span>' + t + '</span></div><div><span>⭐ Badges</span><span>' + badgeList().filter(function (b) { return b[2]; }).length + '</span></div><div><span>🔥 Points</span><span>' + ST.points + '</span></div></div></div><div class="strip">💡 ' + (t ? "Keep going. Every lesson is a small win." : "You’re one lesson away from your first badge.") + '</div></div></section>' +
    '<div><div class="sh" style="margin-bottom:14px"><h3>How it works</h3><button class="lnk" data-a="explore">View all series →</button></div><div class="how">' + how + '</div></div>' +
    '<div><div class="sh" style="margin-bottom:14px"><h3>📚 Learning series</h3><button class="lnk" data-a="explore">Explore all ›</button></div><div class="s4">' + cards + '</div></div>';
}
function explore() {
  var k = "scrum", x = SER[k], d = doneOf(k).length, n = x.lessons.length;
  var others = ["detective", "auto"].map(function (kk) { var y = SER[kk], soon = y.soon, nn = soon ? y.count : y.lessons.length; return '<button class="sc2' + (soon ? " soon" : "") + '" ' + (soon ? 'aria-disabled="true"' : 'data-a="mission" data-s="' + kk + '"') + '><span class="cv2" style="background:' + y.cover + ';color:#4338CA">' + ic(y.icon, 52, 1.7) + '</span><span class="bd3"><span class="mp" style="align-self:flex-start;background:' + (soon ? "#E2E8F0" : "#6D28D9") + ';color:' + (soon ? "#475569" : "#fff") + '">' + (soon ? "Coming soon · " : "") + nn + ' lessons</span><h4>' + y.name + '</h4><p>' + y.blurb + '</p><b style="font-size:12.5px;color:' + (soon ? "#767294" : "#6D28D9") + ';margin-top:6px">' + (soon ? "Not open yet" : "Open series →") + '</b></span></button>'; }).join("");
  return topbar("Challenges", "Explore practical series") +
    '<section class="eh"><div><span class="mbadge">🚀 Real problems. Real AI. Try along.</span><h2>Short, hands-on series</h2><p>Each series is a set of short lessons. Start from a real work problem, see how AI solves it, then try it yourself.</p></div><button class="cta" data-a="mission" data-s="scrum">Start exploring →</button></section>' +
    '<div class="sh"><h3>Featured series</h3></div>' +
    '<button class="fs" data-a="mission" data-s="scrum"><span><span class="mbadge">Popular</span><h3>' + x.name + '</h3><p>' + x.blurb + '</p><div style="font-size:13px;font-weight:700;margin-top:14px">' + n + ' practical lessons · ' + x.mins + '</div><span style="display:flex;align-items:center;gap:12px;margin-top:10px;max-width:340px"><span class="bar g" style="flex:1;background:#fff"><i style="width:' + Math.round(d / n * 100) + '%"></i></span><span style="font-size:12.5px;font-weight:700;color:#15803D">' + d + ' / ' + n + ' completed</span></span></span><span class="cov" style="background:' + x.cover + '">' + ic(x.icon, 80, 1.5) + '</span></button>' +
    '<div class="sh"><h3>All practical series</h3></div><div class="s3">' + others + '</div>';
}
function mission() {
  var s = sid(), x = SER[s], L = x.lessons, d = doneOf(s), nx = nextIn(s), n = L.length;
  var rows = L.map(function (c, i) {
    var dn = d.indexOf(i) >= 0, isn = i === nx;
    var num = dn ? '<span class="ln2" style="background:#22C55E;color:#fff">' + ic("check", 16, 3) + '</span>' : isn ? '<span class="ln2" style="background:linear-gradient(135deg,#6366F1,#7C3AED);color:#fff">▶</span>' : '<span class="ln2" style="background:#F1EFFA;color:#4B4869">' + (i + 1) + '</span>';
    return '<button class="lr' + (isn ? " nx" : "") + '" data-a="case" data-i="' + i + '" data-s="' + s + '"><span style="display:flex;align-items:center;gap:12px">' + num + '<span style="font-size:14px;font-weight:' + (isn ? 800 : 600) + '">' + esc(c[0]) + '</span></span><span style="display:flex;align-items:center;gap:8px">' + (isn ? '<span class="mp" style="background:#DBEAFE;color:#1D4ED8">Next</span>' : "") + '<span style="color:#767294;font-weight:700">›</span></span></button>';
  }).join("");
  return '<div class="crumb"><a data-a="dash">Home</a><span>/</span><a data-a="explore">Series</a><span>/</span><b style="color:#1B1642">' + x.name + '</b></div>' +
    '<section class="dl"><div class="dc"><div style="height:200px;display:grid;place-items:center;background:' + x.cover + ';color:#4338CA">' + (s === "detective" ? det(170) : ic(x.icon, 90, 1.5)) + '</div><div style="padding:22px 24px"><span class="mp" style="background:#DCFCE7;color:#15803D;font-size:12px;padding:4px 12px">Try Along series</span><h1 style="font-size:26px;font-weight:900;margin-top:10px">' + x.name + '</h1><p style="font-size:13.5px;color:#767294;font-weight:600;margin:4px 0 0">' + n + ' practical lessons · ' + x.mins + '</p><div style="margin-top:18px;padding:14px 16px;border-radius:14px;background:#F8FAFC;border:1px solid #E5E3F5"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:8px"><span>Your progress</span><span style="color:#15803D">' + d.length + ' of ' + n + ' completed</span></div><div class="bar g" style="max-width:none"><i style="width:' + Math.round(d.length / n * 100) + '%"></i></div></div><p style="font-size:14px;color:#4B4869;margin:16px 0 0">' + x.blurb + '</p>' + (nx >= 0 ? '<button class="btn2" style="width:100%;margin-top:20px" data-a="case" data-i="' + nx + '" data-s="' + s + '">▶ Continue with ' + x.word + ' ' + (nx + 1) + ': ' + esc(L[nx][0]) + '</button>' : '<button class="btn2" style="width:100%;margin-top:20px" data-a="prog">See your progress</button>') + '</div></div>' +
    '<div class="dc"><div style="padding:18px 20px;border-bottom:1px solid #E5E3F5"><h2 style="font-size:17px;font-weight:800">Your lessons</h2></div>' + rows + '</div></section>';
}
function kase(i) {
  var s = sid(), x = SER[s], c = x.lessons[i], n = x.lessons.length, dn = doneOf(s).indexOf(i) >= 0, note = ST.notes[s + i] || "";
  return '<div class="crumb"><a data-a="dash">Home</a><span>/</span><a data-a="mission" data-s="' + s + '">' + x.name + '</a><span>/</span><b style="color:#1B1642">' + x.word + ' ' + (i + 1) + '</b></div>' +
    '<section class="lw"><div class="dc" style="padding:24px"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px"><span class="mp" style="background:#EDE9FE;color:#6D28D9;font-size:12px;padding:5px 12px">' + x.word + ' ' + (i + 1) + ' of ' + n + '</span><span style="font-size:13px;font-weight:700;color:#767294">⏱ ' + c[3] + ' min</span></div><h1 style="font-size:26px;font-weight:900;letter-spacing:-.02em">' + esc(c[0]) + '</h1><p style="font-size:14.5px;color:#4B4869;margin:6px 0 0">' + esc(c[1]) + '</p>' +
    '<div class="vid" style="margin-top:18px;border-radius:16px"><svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="500" cy="40" r="170" fill="#241F6B"/><circle cx="80" cy="300" r="120" fill="#fff" opacity=".05"/></svg><div class="pb"><i>' + ic("play", 36) + '</i>Video for this lesson is coming soon</div></div>' +
    '<div style="margin-top:20px;padding:18px;border-radius:16px;background:#FAF9FF;border:1px solid #E5E3F5"><div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:#EDE9FE;color:#6D28D9;display:grid;place-items:center">' + ic("chal", 18) + '</span><div><div style="font-size:15px;font-weight:800">Your challenge</div><div style="font-size:13px;color:#4B4869">' + esc(c[2]) + '</div></div></div><div class="ch3"><div><b>1</b>Understand the problem</div><div><b>2</b>Follow the AI solution</div><div><b>3</b>Try it yourself</div></div></div></div>' +
    '<div class="dc" style="padding:22px;display:flex;flex-direction:column;gap:16px"><div><span class="mbadge">⚡ Try it yourself</span><h3 style="font-size:17px;font-weight:800;margin-top:10px">Your notes and result</h3><p style="font-size:12.5px;color:#4B4869;margin:4px 0 0">Write the prompt you used and what AI gave you.</p></div><textarea id="dxNote" placeholder="Write what you tried and what you got">' + esc(note) + '</textarea>' +
    (dn ? '<span class="mp" style="background:#DCFCE7;color:#15803D;align-self:flex-start;font-size:13px;padding:6px 12px">✓ Completed</span>' + (i < n - 1 ? '<button class="btn2" data-a="case" data-i="' + (i + 1) + '" data-s="' + s + '">Next ' + x.word.toLowerCase() + ' →</button>' : '<button class="btn2" data-a="prog">See your progress</button>') : '<button class="btn2" data-a="close" data-i="' + i + '">Mark complete →</button>') +
    (i > 0 ? '<button class="btn3" data-a="case" data-i="' + (i - 1) + '" data-s="' + s + '">← ' + x.word + ' ' + i + '</button>' : '<button class="btn3" data-a="mission" data-s="' + s + '">← ' + x.name + '</button>') + '</div></section>';
}
function prog() {
  var t = totalDone();
  var rows = ["scrum", "detective"].map(function (k) { var x = SER[k], d = doneOf(k).length, n = x.lessons.length; return '<button class="jc" data-a="mission" data-s="' + k + '"><span class="th" style="background:' + x.cover + ';color:#4338CA">' + ic(x.icon, 34, 1.8) + '</span><span style="flex:1;min-width:200px"><b style="display:block;font-size:16px;font-weight:800">' + x.name + '</b><span style="display:block;font-size:12.5px;color:#767294;margin:3px 0 8px">' + d + ' / ' + n + ' completed</span><span class="bar g" style="max-width:420px"><i style="width:' + Math.round(d / n * 100) + '%"></i></span></span><span style="font-size:13px;font-weight:700;color:#6D28D9">' + (d ? "Resume" : "Start") + ' ›</span></button>'; }).join("");
  var bl = badgeList().map(function (b) { return '<div class="ac" style="' + (b[2] ? "" : "opacity:.5") + '"><i style="background:' + b[1] + '">' + ic("star", 30) + '</i><h4 style="margin:0;font-size:15px;font-weight:800">' + b[0] + '</h4><p style="margin:4px 0 0;font-size:12px;color:#767294">' + (b[2] ? "Earned" : "Not yet earned") + '</p></div>'; }).join("");
  var nxs = nextIn("scrum") >= 0 ? ["scrum", nextIn("scrum")] : null;
  return topbar("My learning", "Progress and achievements") +
    '<section class="roll"><div style="display:flex;align-items:center;gap:18px"><span style="width:58px;height:58px;border-radius:18px;background:rgba(255,255,255,.2);display:grid;place-items:center">' + ic("ach", 30) + '</span><div><h2>' + (t ? "You’re on a roll!" : "Ready when you are") + '</h2><small>' + t + ' lessons completed · ' + ST.points + ' points</small></div></div>' + (nxs ? '<button class="cta" data-a="case" data-i="' + nxs[1] + '" data-s="scrum">Next lesson →</button>' : "") + '</section>' +
    '<div><div class="sh" style="margin-bottom:14px"><h3>Your series progress</h3></div><div style="display:flex;flex-direction:column;gap:14px">' + rows + '</div></div>' +
    '<div><div class="sh" style="margin-bottom:14px"><h3>Achievements</h3></div><div class="s4">' + bl + '</div></div>';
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
