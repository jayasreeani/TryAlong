/* ---- Practical Series layer (appended inside detective.js by app.js) ---- */
var SER = {
  scrum: {
    name: "Scrum Master Survival Series",
    shortName: "Scrum Master Survival",
    word: "Lesson",
    pop: true,
    cover: "#ECE8FF",
    icon: "chal",
    blurb: "Solve real Scrum challenges with AI, from sprint planning to stakeholder updates.",
    mins: "5\u20137 min each",
    lessons: [
      ["Sprint Planning Optimizer", "Turn a messy backlog into a realistic sprint plan with AI.", "Paste your backlog and ask AI which items fit in one sprint.", 6],
      ["The Blocker Detective", "Spot the blockers hiding in stand-up updates before they slow the team down.", "Paste three days of stand-up notes and ask AI to list every blocker.", 5],
      ["Sprint Retrospective Analyzer", "Turn feedback into actionable improvements using AI.", "Analyse the feedback and suggest 3 key improvements.", 5],
      ["Silent Team Member Detector", "Notice who is not speaking up and find gentle ways to bring them in.", "Give AI a meeting summary and ask who was quiet and why it matters.", 6],
      ["Scope Creep Detector", "Compare the original scope with new requests and flag the drift.", "List the original scope and the new requests, then ask AI what has crept in.", 6],
      ["Delivery Health Checker", "Read the signs of a healthy or struggling delivery from simple team data.", "Give AI your sprint numbers and ask for a one-paragraph health check.", 7],
      ["Stakeholder Communication Assistant", "Draft clear, calm updates for stakeholders in minutes.", "Write this week\u2019s facts, then ask AI to turn them into a stakeholder update.", 6]
    ]
  },
  detective: {
    name: "AI Detective Series",
    shortName: "AI Detective Series",
    word: "Case",
    cover: "#E4F2FF",
    icon: "search",
    blurb: "Find one repetitive task in your week and crack it with AI, one case at a time.",
    mins: "5\u20137 min each",
    lessons: CASES
  },
  auto: {
    name: "AI Automation Studio",
    shortName: "AI Automation Studio",
    soon: true,
    cover: "#FFF8E6",
    icon: "set",
    count: 6,
    blurb: "Build small AI helpers that do your repeating work for you."
  }
};

var SORDER = ["scrum", "detective", "auto"];

function sid() {
  return view.s && SER[view.s] && !SER[view.s].soon ? view.s : "scrum";
}

function doneOf(s) {
  if (s === "detective") return ST.solved;
  ST.s = ST.s || {};
  return (ST.s[s] = ST.s[s] || []);
}

function nextIn(s) {
  var d = doneOf(s), L = SER[s].lessons;
  for (var i = 0; i < L.length; i++) if (d.indexOf(i) < 0) return i;
  return -1;
}

function totalDone() {
  return doneOf("scrum").length + doneOf("detective").length;
}

function anyComplete() {
  return ["scrum", "detective"].some(function (s) {
    return doneOf(s).length >= SER[s].lessons.length;
  });
}

badgeList = function () {
  var t = totalDone();
  return [
    ["First lesson", "#FFD84D", t >= 1, "Complete your first lesson"],
    ["Halfway there", "#ECE8FF", t >= 4, "Complete 4 lessons across series"],
    ["Series complete", "#D9F6EA", anyComplete(), "Finish all lessons in any series"],
    ["5 day streak", "#FFE4EC", false, "Practice 5 days in a row"]
  ];
};

function closeCase(i) {
  var s = sid(), d = doneOf(s), last = SER[s].lessons.length - 1;
  if (d.indexOf(i) < 0) {
    d.push(i);
    ST.points += i === last ? 100 : 20;
    save();
  }
  view = i === last ? { n: "prog", c: 0, s: s } : { n: "mission", c: 0, s: s };
  render();
  toast(i === last ? "Series complete! +100 pts earned" : SER[s].word + " " + (i + 1) + " complete \u00B7 +20 pts");
}

/* Rich layered editorial cover artwork for each series card */
function seriesArt(k) {
  if (k === "scrum") {
    return '<svg class="art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="scBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ECE8FF"/><stop offset="100%" stop-color="#DBD4FF"/></linearGradient></defs>' +
      '<rect width="360" height="160" fill="url(#scBg)"/>' +
      '<circle cx="315" cy="24" r="78" fill="#5B3DF5" opacity=".10"/>' +
      '<circle cx="48" cy="148" r="64" fill="#19B38A" opacity=".10"/>' +
      /* Ascending sprint steps */
      '<rect x="74" y="118" width="54" height="22" rx="6" fill="#FFFFFF" stroke="#D5CEFB" stroke-width="1.5"/>' +
      '<rect x="128" y="96" width="58" height="44" rx="6" fill="#FFFFFF" stroke="#D5CEFB" stroke-width="1.5"/>' +
      '<rect x="186" y="74" width="66" height="66" rx="7" fill="#FFFFFF" stroke="#C8BFFA" stroke-width="1.5"/>' +
      '<rect x="86" y="126" width="28" height="5" rx="2.5" fill="#C4BAFA"/>' +
      '<rect x="140" y="106" width="32" height="5" rx="2.5" fill="#5B3DF5" opacity=".55"/>' +
      '<rect x="140" y="116" width="22" height="5" rx="2.5" fill="#C4BAFA"/>' +
      '<rect x="198" y="86" width="40" height="6" rx="3" fill="#5B3DF5"/>' +
      '<rect x="198" y="98" width="28" height="5" rx="2.5" fill="#19B38A"/>' +
      '<rect x="198" y="109" width="36" height="5" rx="2.5" fill="#C4BAFA"/>' +
      /* Bullseye target on top step */
      '<circle cx="219" cy="48" r="24" fill="#15123F"/>' +
      '<circle cx="219" cy="48" r="16" fill="#FFFFFF"/>' +
      '<circle cx="219" cy="48" r="10" fill="#5B3DF5"/>' +
      '<circle cx="219" cy="48" r="4" fill="#FFD84D"/>' +
      /* Floating sticky card */
      '<rect x="268" y="42" width="62" height="46" rx="10" fill="#FFF8E6" stroke="#F0D999" stroke-width="1.5" transform="rotate(4 299 65)"/>' +
      '<path d="M280 58l5 5 10-10" fill="none" stroke="#19B38A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="299" y="57" width="20" height="5" rx="2.5" fill="#1B1740" opacity=".45"/>' +
      '<rect x="280" y="71" width="36" height="5" rx="2.5" fill="#1B1740" opacity=".25"/>' +
    '</svg>';
  }
  if (k === "detective") {
    return '<svg class="art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="dtBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#15123F"/><stop offset="100%" stop-color="#292278"/></linearGradient></defs>' +
      '<rect width="360" height="160" fill="url(#dtBg)"/>' +
      /* Circuit traces */
      '<g stroke="#5B3DF5" stroke-width="2" opacity=".6" fill="none">' +
        '<path d="M24 52h84l14 14"/><path d="M24 108h72l22-22"/>' +
        '<path d="M336 52h-84l-14 14"/><path d="M336 108h-76l-20-20"/>' +
        '<path d="M180 12v32"/><path d="M180 118v32"/>' +
      '</g>' +
      '<circle cx="180" cy="80" r="56" fill="#5B3DF5" opacity=".24"/>' +
      /* AI Chip */
      '<rect x="148" y="48" width="64" height="64" rx="14" fill="#1F1A60" stroke="#7E67FF" stroke-width="2.2"/>' +
      '<text x="180" y="88" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">AI</text>' +
      /* Magnifying glass over chip */
      '<circle cx="180" cy="80" r="44" fill="none" stroke="#FFD84D" stroke-width="5"/>' +
      '<circle cx="180" cy="80" r="39" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.5"/>' +
      '<path d="M213 111l30 28" stroke="#FFD84D" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="294" cy="36" r="4" fill="#FFD84D"/><circle cx="72" cy="34" r="3" fill="#19B38A"/>' +
    '</svg>';
  }
  return '<svg class="art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="auBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF8E6"/><stop offset="100%" stop-color="#F1EFFF"/></linearGradient></defs>' +
    '<rect width="360" height="160" fill="url(#auBg)"/>' +
    '<path d="M76 84h208" stroke="#C8C2EB" stroke-width="3" stroke-dasharray="6 6"/>' +
    '<rect x="58" y="60" width="54" height="48" rx="14" fill="#FFFFFF" stroke="#DFDBF5" stroke-width="1.5"/>' +
    '<circle cx="85" cy="84" r="10" fill="#ECE8FF"/><circle cx="85" cy="84" r="4" fill="#6B6896"/>' +
    '<rect x="153" y="54" width="60" height="60" rx="16" fill="#FFFFFF" stroke="#D5CEFB" stroke-width="1.8"/>' +
    '<circle cx="183" cy="84" r="14" fill="#FFF1BF"/><circle cx="183" cy="84" r="6" fill="#6B6896"/>' +
    '<rect x="254" y="60" width="54" height="48" rx="14" fill="#FFFFFF" stroke="#DFDBF5" stroke-width="1.5"/>' +
    '<path d="M273 84l6 6 12-12" fill="none" stroke="#19B38A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/>' +
  '</svg>';
}

/* ---------- Screen 1: Home ---------- */
function dash() {
  var u = userInfo();
  var sc = SER.scrum, nx = nextIn("scrum"), d = doneOf("scrum"), n = sc.lessons.length, t = totalDone();
  var cur = nx >= 0 ? sc.lessons[nx] : null;
  var totalAll = SER.scrum.lessons.length + SER.detective.lessons.length;
  var pct = Math.round(d.length / n * 100);
  var circ = 2 * Math.PI * 44, off = circ * (1 - pct / 100);
  var earnedBadges = badgeList().filter(function (b) { return b[2]; }).length;

  var greeting = u.first ? "Welcome back, " + u.first : "Welcome back";

  var cards = SORDER.map(function (k) {
    var x = SER[k];
    var dd = x.soon ? 0 : doneOf(k).length;
    var nn = x.soon ? x.count : x.lessons.length;
    var spct = x.soon ? 0 : Math.round(dd / nn * 100);
    var tag = x.pop
      ? '<span class="chip pp">Popular</span>'
      : x.soon
        ? '<span class="pill soon pp">Coming soon</span>'
        : '<span class="pill live pp">Live</span>';
    return '<button type="button" class="sc' + (x.soon ? " soon" : "") + '" ' +
      (x.soon ? 'disabled aria-disabled="true"' : 'data-a="mission" data-s="' + k + '"') + '>' +
      '<span class="cv">' + tag + seriesArt(k) + '</span>' +
      '<span class="bd2">' +
        '<h4>' + esc(x.name) + '</h4>' +
        '<p class="bl">' + esc(x.blurb) + '</p>' +
        '<div class="meta"><span>' + nn + (x.soon ? ' lessons planned' : ' practical lessons') + '</span>' +
        '<span>' + (x.soon ? 'Planned' : dd + ' of ' + nn + ' done') + '</span></div>' +
        (x.soon ? '' : '<div class="bar"><i style="width:' + spct + '%"></i></div>') +
      '</span>' +
    '</button>';
  }).join("");

  var steps = [
    ["01", "The problem", "Start with a real task from your workday.", "#ECE8FF", "#2A1D8F", "search"],
    ["02", "The AI approach", "See how AI tackles it with clear prompts.", "#E4F2FF", "#0B5D9E", "bulb"],
    ["03", "Demonstration", "Follow a concise, practical walkthrough.", "#FFF8E6", "#6B4A00", "play"],
    ["04", "Try it yourself", "Apply it to your own work and log your win.", "#D9F6EA", "#0B6B51", "check"]
  ];

  return topbar(greeting, "Real problems. Real AI. Try along.") +

    /* Hero Banner */
    '<section class="hero" aria-label="Featured practical series">' +
      bgScene() +
      '<div class="cp">' +
        '<span class="chip">' + ic("spark", 14, 2.2) + 'Flagship series \u00B7 Popular</span>' +
        '<h1>Scrum Master <em>Survival</em></h1>' +
        '<p>Real problems a Scrum Master faces, solved with AI. Seven short lessons, each with a challenge you try on your own work.</p>' +
        '<div class="hero-notes">' +
          '<span class="hnote"><i></i>5\u20137 min per lesson</span>' +
          '<span class="hnote"><i></i>7 real challenges</span>' +
          '<span class="hnote"><i></i>Hands-on AI practice</span>' +
        '</div>' +
        '<div class="hero-act">' +
          '<button type="button" class="cta" data-a="mission" data-s="scrum">' + (d.length ? "Continue series" : "Start") + ic("arrow", 18, 2.5) + '</button>' +
          '<span class="hero-meta">' + d.length + ' of ' + n + ' lessons completed</span>' +
        '</div>' +
      '</div>' +
      '<div class="dt">' + det(280) + '</div>' +
    '</section>' +

    /* Your Mission + Your Progress */
    '<section class="g2h" aria-label="Next mission and progress">' +
      '<div class="ym">' +
        '<div class="ym-top">' +
          '<span class="ym-tab">' + ic("chal", 16, 2.2) + 'Your mission</span>' +
          '<div class="ym-steps"><div class="bar v"><i style="width:' + pct + '%"></i></div><span>' + d.length + ' / ' + n + ' lessons</span></div>' +
        '</div>' +
        '<div class="ym-body">' +
          '<div class="ym-emblem">' + ic(cur ? "chal" : "ach", 38, 1.9) + '</div>' +
          '<div class="ym-copy">' +
            (cur
              ? '<div class="ym-meta"><span class="mpill">Lesson ' + (nx + 1) + ' of ' + n + '</span><span>' + ic("clock", 14, 2.2) + ' ' + cur[3] + ' min</span><span>Scrum Master Survival</span></div>' +
                '<h2>' + esc(cur[0]) + '</h2>' +
                '<p>' + esc(cur[1]) + '</p>' +
                '<button type="button" class="cta v" data-a="case" data-i="' + nx + '" data-s="scrum" style="margin-top:6px">Start lesson' + ic("arrow", 17, 2.5) + '</button>'
              : '<div class="ym-meta"><span class="mpill">Series complete</span></div>' +
                '<h2>All 7 lessons done!</h2>' +
                '<p>You finished Scrum Master Survival Series. Explore AI Detective Series next or review your achievements.</p>' +
                '<button type="button" class="cta v" data-a="mission" data-s="detective" style="margin-top:6px">Try AI Detective Series' + ic("arrow", 17, 2.5) + '</button>') +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="card yp">' +
        '<div class="yp-head"><h3>Your progress</h3><button type="button" class="link-btn" data-a="prog">View details' + ic("arrow", 14, 2.4) + '</button></div>' +
        '<div class="rg">' +
          '<svg class="ring" viewBox="0 0 108 108" role="img" aria-label="' + pct + ' percent of current series complete">' +
            '<circle cx="54" cy="54" r="44" fill="none" stroke="#ECE8FF" stroke-width="10"/>' +
            '<circle cx="54" cy="54" r="44" fill="none" stroke="#5B3DF5" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 54 54)"/>' +
            '<text x="54" y="60" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="22" font-weight="800" fill="#1B1740">' + pct + '%</text>' +
          '</svg>' +
          '<div class="rl">' +
            '<div><span>Lessons completed</span><b>' + t + ' / ' + totalAll + '</b></div>' +
            '<div><span>Badges earned</span><b>' + earnedBadges + ' / 4</b></div>' +
            '<div><span>Points</span><b>' + ST.points + '</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="yp-note"><span class="ic">' + ic("bulb", 18, 2.2) + '</span><span>' + (t ? "Great momentum \u2014 keep trying AI on real work." : "Complete your first lesson to earn 20 points and your first badge.") + '</span></div>' +
      '</div>' +
    '</section>' +

    /* Learning Series Row */
    '<section aria-label="Learning series">' +
      '<div class="sec-h"><div><h3>Learning series</h3><p>Real problems. Real AI. Try along.</p></div><button type="button" class="link-btn" data-a="learn">Open Course Library (AI &amp; Python)' + ic("arrow", 14, 2.4) + '</button></div>' +
      '<div class="sg">' + cards + '</div>' +
    '</section>' +

    /* How every lesson works */
    '<section aria-label="How every lesson works">' +
      '<div class="sec-h"><div><h3>How every lesson works</h3></div></div>' +
      '<div class="g4">' +
        steps.map(function (s) {
          return '<div class="card st"><div class="st-top"><span class="tile" style="background:' + s[3] + ';color:' + s[4] + '">' + ic(s[5], 22, 2.2) + '</span><span class="st-num">' + s[0] + '</span></div><b>' + s[1] + '</b><p>' + s[2] + '</p></div>';
        }).join("") +
      '</div>' +
    '</section>';
}

/* ---------- Screen 2: Series Detail ---------- */
function mission() {
  var s = sid(), x = SER[s], L = x.lessons, d = doneOf(s), nx = nextIn(s), n = L.length;
  var pct = Math.round(d.length / n * 100);

  var rows = L.map(function (c, i) {
    var dn = d.indexOf(i) >= 0, isn = i === nx;
    var ccBg = dn ? "#19B38A" : isn ? "#5B3DF5" : "#ECE8FF";
    var ccInk = dn || isn ? "#FFFFFF" : "#2A1D8F";
    var tag = dn
      ? '<span class="pill done">Done</span>'
      : isn
        ? '<span class="pill next">Next</span>'
        : "";
    return '<button type="button" class="cr' + (isn ? " nx" : "") + '" data-a="case" data-i="' + i + '" data-s="' + s + '">' +
      '<span class="cc" style="background:' + ccBg + ';color:' + ccInk + '">' + (dn ? ic("check", 20, 2.8) : (i + 1)) + '</span>' +
      '<span class="tx"><b>' + esc(c[0]) + '</b><span class="d">' + esc(c[1]) + '</span></span>' +
      '<span class="rt"><span class="mn-tag">' + c[3] + ' min</span>' + tag + '</span>' +
    '</button>';
  }).join("");

  var artBox = s === "detective"
    ? '<div class="pic" style="background:radial-gradient(circle at 50% 45%,#2A2378,#15123F);align-items:flex-end;padding-top:14px">' + det(196) + '</div>'
    : '<div class="pic">' + seriesArt(s) + '</div>';

  return '<nav class="crumb" aria-label="Breadcrumb"><button type="button" class="clink" data-a="dash">Home</button><span aria-hidden="true">/</span><span style="color:#1B1740">' + esc(x.name) + '</span></nav>' +
    '<section class="mh">' +
      '<div>' +
        '<span class="chip">' + (x.pop ? "Popular \u00B7 " : "") + 'Try Along series</span>' +
        '<h1>' + esc(x.name) + '</h1>' +
        '<p>' + esc(x.blurb) + '</p>' +
        '<div style="font-size:13.5px;color:#6B6896;font-weight:700;margin-bottom:10px">' + n + ' practical lessons \u00B7 ' + esc(x.mins) + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pmeta"><span>' + d.length + ' of ' + n + ' completed</span><span>' + pct + '%</span></div>' +
      '</div>' +
      artBox +
    '</section>' +
    '<section aria-label="Lessons in this series">' +
      '<div class="sec-h"><div><h3>Your lessons</h3><p>Pick any lesson or continue with the one marked Next.</p></div></div>' +
      '<div class="cs">' + rows + '</div>' +
    '</section>' +
    '<div class="ft">' +
      '<button type="button" class="btn3" data-a="dash">' + ic("back", 16, 2.3) + 'All series</button>' +
      '<span class="r"></span>' +
      (nx >= 0
        ? '<button type="button" class="btn2" data-a="case" data-i="' + nx + '" data-s="' + s + '">Explore a lesson' + ic("arrow", 16, 2.4) + '</button>'
        : '<button type="button" class="btn2" data-a="prog">View My Learning' + ic("arrow", 16, 2.4) + '</button>') +
    '</div>';
}

/* ---------- Screen 3: Lesson ---------- */
function kase(i) {
  var s = sid(), x = SER[s], c = x.lessons[i], n = x.lessons.length;
  var dn = doneOf(s).indexOf(i) >= 0;
  var note = ST.notes[s + i] || "";

  return '<nav class="crumb" aria-label="Breadcrumb">' +
      '<button type="button" class="clink" data-a="dash">Home</button><span aria-hidden="true">/</span>' +
      '<button type="button" class="clink" data-a="mission" data-s="' + s + '">' + esc(x.name) + '</button><span aria-hidden="true">/</span>' +
      '<span style="color:#1B1740">' + x.word + ' ' + (i + 1) + '</span>' +
    '</nav>' +

    '<header class="lhead">' +
      '<div class="ltags">' +
        '<span class="pill next">' + x.word + ' ' + (i + 1) + ' of ' + n + '</span>' +
        '<span class="pill soon">' + ic("clock", 14, 2.2) + c[3] + ' min</span>' +
        (dn ? '<span class="pill done">' + ic("check", 14, 2.8) + 'Completed</span>' : '') +
      '</div>' +
      '<h1>' + esc(c[0]) + '</h1>' +
      '<p>' + esc(c[1]) + '</p>' +
    '</header>' +

    /* Video area placeholder */
    '<section class="vid" aria-label="Lesson video">' +
      '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">' +
        '<circle cx="670" cy="60" r="210" fill="#2A227A" opacity=".55"/>' +
        '<circle cx="110" cy="360" r="160" fill="#5B3DF5" opacity=".18"/>' +
      '</svg>' +
      '<div class="pb">' +
        '<i>' + ic("play", 32) + '</i>' +
        '<b>Video coming soon</b>' +
        '<span>Follow the challenge below and try it directly on your own work.</span>' +
      '</div>' +
    '</section>' +

    /* Challenge + Notes 2-column */
    '<section class="lgrid">' +
      '<div class="chal">' +
        '<span class="chip">' + ic("chal", 14, 2.2) + 'Your challenge</span>' +
        '<p class="cmsg">' + esc(c[2]) + '</p>' +
        '<div class="ch3">' +
          '<div><b>1</b><span>Understand the problem</span></div>' +
          '<div><b>2</b><span>Follow the AI solution</span></div>' +
          '<div><b>3</b><span>Try it yourself</span></div>' +
        '</div>' +
      '</div>' +

      '<div class="card notes-card">' +
        '<div class="notes-head">' +
          '<label for="dxNote">Your notes and result</label>' +
          '<span id="dxSaved" class="notes-saved">' + (note ? 'Saved' : 'Auto-saves') + '</span>' +
        '</div>' +
        '<textarea id="dxNote" placeholder="Write what you tried, the prompt you used, and what worked...">' + esc(note) + '</textarea>' +
        '<div style="font-size:12.5px;color:#6B6896;font-weight:600">Saved in your browser for this lesson. Worth ' + (i === n - 1 ? '100' : '20') + ' points when completed.</div>' +
      '</div>' +
    '</section>' +

    /* Footer navigation */
    '<div class="ft">' +
      (i > 0
        ? '<button type="button" class="btn3" data-a="case" data-i="' + (i - 1) + '" data-s="' + s + '">' + ic("back", 16, 2.3) + 'Previous</button>'
        : '<button type="button" class="btn3" data-a="mission" data-s="' + s + '">' + ic("back", 16, 2.3) + esc(x.shortName || x.name) + '</button>') +
      '<span class="r"></span>' +
      (dn
        ? '<span class="pill done">' + ic("check", 14, 2.8) + 'Completed</span>' +
          (i < n - 1
            ? '<button type="button" class="btn2" data-a="case" data-i="' + (i + 1) + '" data-s="' + s + '">Next' + ic("arrow", 16, 2.4) + '</button>'
            : '<button type="button" class="btn2" data-a="prog">View My Learning' + ic("arrow", 16, 2.4) + '</button>')
        : '<button type="button" class="btn2" data-a="close" data-i="' + i + '">' + ic("check", 17, 2.6) + 'Mark complete</button>') +
    '</div>';
}

/* ---------- Screen 4: My Learning & Achievements ---------- */
function prog() {
  var t = totalDone();
  var scNext = nextIn("scrum");
  var rows = ["scrum", "detective"].map(function (k) {
    var x = SER[k], d = doneOf(k).length, n = x.lessons.length;
    var p = Math.round(d / n * 100);
    return '<button type="button" class="pr" data-a="mission" data-s="' + k + '">' +
      '<span class="pi">' + seriesArt(k) + '</span>' +
      '<span style="flex:1;min-width:0">' +
        '<b style="display:block;font:800 17px/1.2 \'Bricolage Grotesque\',sans-serif;color:#1B1740">' + esc(x.name) + '</b>' +
        '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#6B6896;margin:4px 0 7px"><span>' + d + ' of ' + n + ' completed</span><span style="color:#0B6B51">' + p + '%</span></div>' +
        '<span class="bar" style="max-width:none;display:block"><i style="width:' + p + '%"></i></span>' +
      '</span>' +
      '<span style="color:#5B3DF5;font-weight:800;font-size:13.5px;white-space:nowrap">' + (d >= n ? "Review" : "Continue") + ' \u203A</span>' +
    '</button>';
  }).join("");

  var badgeIcons = ["star", "spark", "ach", "flame"];
  var bl = badgeList().map(function (b, idx) {
    return '<div class="card ach-card' + (b[2] ? "" : " off") + '">' +
      '<span class="ach-orb" style="background:' + b[1] + '">' + ic(badgeIcons[idx] || "star", 26, 2.1) + '</span>' +
      '<b style="font:800 16px \'Bricolage Grotesque\',sans-serif;color:#1B1740">' + esc(b[0]) + '</b>' +
      '<div style="font-size:12.5px;color:#6B6896;font-weight:600">' + esc(b[3]) + '</div>' +
      '<span class="pill ' + (b[2] ? "done" : "soon") + '" style="margin-top:4px">' + (b[2] ? "Earned" : "Locked") + '</span>' +
    '</div>';
  }).join("");

  return topbar("My Learning", "Real problems. Real AI. Try along.") +
    '<section class="roll">' +
      '<div class="roll-l">' +
        '<span class="rtro">' + ic("ach", 32, 2.1) + '</span>' +
        '<div>' +
          '<h2>You\u2019re on a roll!</h2>' +
          '<small>' + t + ' ' + (t === 1 ? 'lesson' : 'lessons') + ' completed \u00B7 ' + ST.points + ' points earned</small>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="cta" ' + (scNext >= 0 ? 'data-a="case" data-i="' + scNext + '" data-s="scrum"' : 'data-a="dash"') + '>' +
        (scNext >= 0 ? 'Continue next lesson' : 'Browse series') + ic("arrow", 17, 2.5) +
      '</button>' +
    '</section>' +

    '<section aria-label="Your series progress">' +
      '<div class="sec-h"><div><h3>Your series progress</h3></div></div>' +
      '<div class="card" style="padding:10px 22px">' + rows + '</div>' +
    '</section>' +

    '<section aria-label="Achievements">' +
      '<div class="sec-h"><div><h3>Achievements</h3><p>Unlock badges as you complete practical lessons and finish series.</p></div></div>' +
      '<div class="g4">' + bl + '</div>' +
    '</section>';
}

/* ---------- Entry banner inside the Course Library ---------- */
function banner() {
  var m = document.getElementById("main");
  if (!m || m.querySelector("#dxBanner")) return;
  var cards = m.querySelectorAll(".tcard");
  if (!cards.length) return;
  var host = cards[cards.length - 1].parentNode;
  var b = document.createElement("button");
  b.id = "dxBanner";
  b.type = "button";
  b.innerHTML = '<div class="t"><span class="chip">Practical series \u00B7 Popular</span><b>Scrum Master Survival Series</b><span class="s">Real problems. Real AI. Try along. Seven short lessons with a hands-on challenge in each.</span></div><span class="go">Explore series' + ic("arrow", 16, 2.5) + '</span>';
  b.onclick = function () { open("dash"); };
  host.parentNode.insertBefore(b, host.nextSibling);
}

startApp();
