/* ---- Practical Series layer (appended inside detective.js by app.js) ---- */
var SER = {
  scrum: {
    name: "Scrum Master Survival Series",
    shortName: "Scrum Master Survival",
    word: "Challenge",
    pop: true,
    cover: "#ECE8FF",
    icon: "chal",
    blurb: "Solve real Scrum challenges with AI, from sprint planning to stakeholder updates.",
    mins: "5\u20137 min each",
    lessons: [
      ["Sprint Planning Optimizer", "When the Product Owner wants more than the team can deliver, use data to make the case.", "Your Product Owner wants the whole backlog in this sprint. Your team can honestly deliver about half of it. Make the case with data.", 6, { sit: "The backlog totals 34 points. Two people are on leave and one is on production support. Last sprint the team finished 26 of 38 points (3-sprint average: 27 pts).", data: "Run the planner below with these numbers. It shows what fits, what is left out and why.", out: "A short message to your Product Owner: what you can commit to, what you cannot, and two options to close the gap." }],
      ["The Blocker Detective", "Spot the blockers hiding in stand-up updates before they slow the team down.", "Paste three days of stand-up notes and ask AI to list every blocker.", 5],
      ["Sprint Retrospective Analyzer", "When the same problems come up in every retro, use the pattern to make one change that sticks.", "Your retros keep raising the same problems and nothing changes. Find what keeps coming back, and which actions are stuck.", 6, { sit: "Over 12 sprints the team keeps saying \u201Ctesting started late\u201D and \u201Crequirements were vague\u201D. Action items get written, then forgotten. Your manager asks why the retros are not working.", data: "Browse the retro board below, then open Review across sprints. It shows which problems keep coming back and how long each action has been open.", out: "A short message for the next retro: the two problems that keep coming back, the oldest open action, and one change for next sprint with an owner." }],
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
    ["First challenge", "#FFD84D", t >= 1, "Complete your first challenge"],
    ["Halfway there", "#ECE8FF", t >= 4, "Complete 4 challenges across series"],
    ["Series complete", "#D9F6EA", anyComplete(), "Finish all challenges in any series"],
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

/* Studio artwork covers matching the Try Along HTML preview */
var SER_IMG = {
  scrum: "assets/thumb_scrum_master.jpg",
  detective: "assets/thumb_ai_detective.jpg",
  auto: "assets/thumb_automation.jpg"
};
function seriesArt(k, alt) {
  var src = SER_IMG[k] || SER_IMG.scrum;
  return '<img class="art" src="' + src + '" alt="' + esc(alt || "") + '" loading="lazy">';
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
        '<div class="meta"><span>' + nn + (x.soon ? ' challenges planned' : ' practical ' + (x.word === "Case" ? "cases" : "challenges")) + '</span>' +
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

    /* Hero Banner (Matching tryalong_redesign_preview.html) */
    '<section class="hero" aria-label="Featured practical series">' +
      '<img class="hbg" src="assets/hero_detective.jpg" alt="" aria-hidden="true">' +
      '<div class="hscrim" aria-hidden="true"></div>' +
      '<div class="cp">' +
        '<span class="chip">' + ic("spark", 14, 2.2) + 'Flagship series \u00B7 Popular</span>' +
        '<h1>Scrum Master <em>Survival</em></h1>' +
        '<p>Real problems a Scrum Master faces, solved with AI. Seven short challenges, each a real situation you work through with AI.</p>' +
        '<div class="sticky-row">' +
          '<span class="stnote">Spot the Problem</span>' +
          '<span class="stnote">Explore AI</span>' +
          '<span class="stnote">Try &amp; Solve</span>' +
        '</div>' +
      '</div>' +
      '<div class="paper-col">' +
        '<div class="paper-note">' +
          '<h4>Your Mission:</h4>' +
          '<div class="paper-item"><span class="check-gold">\u2713</span> Pick a real work problem</div>' +
          '<div class="paper-item"><span class="check-gold">\u2713</span> Follow the AI approach</div>' +
          '<div class="paper-item"><span class="check-gold">\u2713</span> Try it on your own work</div>' +
        '</div>' +
        '<button type="button" class="cta" style="width:100%" data-a="mission" data-s="scrum">' + (d.length ? "Continue series" : "Start") + ic("arrow", 18, 2.5) + '</button>' +
      '</div>' +
    '</section>' +

    /* Your Mission + Your Progress */
    '<section class="g2h" aria-label="Next mission and progress">' +
      '<div class="ym">' +
        '<div class="ym-top">' +
          '<span class="ym-tab">' + ic("chal", 16, 2.2) + 'Your mission</span>' +
          '<div class="ym-steps"><div class="bar v"><i style="width:' + pct + '%"></i></div><span>' + d.length + ' / ' + n + ' challenges</span></div>' +
        '</div>' +
        '<div class="ym-body">' +
          '<div class="ym-emblem"><img src="' + (cur ? 'assets/thumb_scrum_master.jpg' : 'assets/thumb_ai_detective.jpg') + '" alt=""></div>' +
          '<div class="ym-copy">' +
            (cur
              ? '<div class="ym-meta"><span class="mpill">Challenge ' + (nx + 1) + ' of ' + n + '</span><span>' + ic("clock", 14, 2.2) + ' ' + cur[3] + ' min</span><span>Scrum Master Survival</span></div>' +
                '<h2>' + esc(cur[0]) + '</h2>' +
                '<p>' + esc(cur[1]) + '</p>' +
                '<button type="button" class="cta v" data-a="case" data-i="' + nx + '" data-s="scrum" style="margin-top:6px">Start challenge' + ic("arrow", 17, 2.5) + '</button>'
              : '<div class="ym-meta"><span class="mpill">Series complete</span></div>' +
                '<h2>All 7 challenges done!</h2>' +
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
            '<div><span>Challenges completed</span><b>' + t + ' / ' + totalAll + '</b></div>' +
            '<div><span>Badges earned</span><b>' + earnedBadges + ' / 4</b></div>' +
            '<div><span>Points</span><b>' + ST.points + '</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="yp-note"><span class="ic">' + ic("bulb", 18, 2.2) + '</span><span>' + (t ? "Great momentum \u2014 keep trying AI on real work." : "Complete your first challenge to earn 20 points and your first badge.") + '</span></div>' +
      '</div>' +
    '</section>' +

    /* Learning Series Row */
    '<section aria-label="Learning series">' +
      '<div class="sec-h"><div><h3>Learning series</h3><p>Real problems. Real AI. Try along.</p></div><button type="button" class="link-btn" data-a="learn">Open Course Library (AI &amp; Python)' + ic("arrow", 14, 2.4) + '</button></div>' +
      '<div class="sg">' + cards + '</div>' +
    '</section>' +

    /* How It Works (Connected 4-Step Flow from tryalong_redesign_preview.html) */
    '<section aria-label="How every challenge works">' +
      '<div class="sec-h"><div><h3>How every challenge works</h3></div></div>' +
      '<div class="how-card">' +
        steps.map(function (s, idx) {
          return '<div class="how-step"><span class="how-circle" style="background:' + s[3] + ';color:' + s[4] + '">' + ic(s[5], 24, 2.2) + '</span><b>' + (idx + 1) + '. ' + s[1] + '</b><p>' + s[2] + '</p></div>' +
            (idx < steps.length - 1 ? '<div class="how-arrow" aria-hidden="true">\u2192</div>' : '');
        }).join("") +
      '</div>' +
    '</section>';
}

/* ---------- Screen 2: Series Detail ---------- */
function mission() {
  var s = sid(), x = SER[s], L = x.lessons, d = doneOf(s), nx = nextIn(s), n = L.length, wl = x.word.toLowerCase();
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

  var artBox = '<div class="pic">' + seriesArt(s, x.name) + '</div>';

  return '<nav class="crumb" aria-label="Breadcrumb"><button type="button" class="clink" data-a="dash">Home</button><span aria-hidden="true">/</span><span style="color:#1B1740">' + esc(x.name) + '</span></nav>' +
    '<section class="mh">' +
      '<div>' +
        '<span class="chip">' + (x.pop ? "Popular \u00B7 " : "") + 'Try Along series</span>' +
        '<h1>' + esc(x.name) + '</h1>' +
        '<p>' + esc(x.blurb) + '</p>' +
        '<div style="font-size:13.5px;color:#6B6896;font-weight:700;margin-bottom:10px">' + n + ' practical ' + wl + 's \u00B7 ' + esc(x.mins) + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pmeta"><span>' + d.length + ' of ' + n + ' completed</span><span>' + pct + '%</span></div>' +
      '</div>' +
      artBox +
    '</section>' +
    '<section aria-label="In this series">' +
      '<div class="sec-h"><div><h3>Your ' + wl + 's</h3><p>Pick any ' + wl + ' or continue with the one marked Next.</p></div></div>' +
      '<div class="cs">' + rows + '</div>' +
    '</section>' +
    '<div class="ft">' +
      '<button type="button" class="btn3" data-a="dash">' + ic("back", 16, 2.3) + 'All series</button>' +
      '<span class="r"></span>' +
      (nx >= 0
        ? '<button type="button" class="btn2" data-a="case" data-i="' + nx + '" data-s="' + s + '">Explore a ' + wl + ic("arrow", 16, 2.4) + '</button>'
        : '<button type="button" class="btn2" data-a="prog">View My Learning' + ic("arrow", 16, 2.4) + '</button>') +
    '</div>';
}

/* ---------- Screen 3: Lesson ---------- */
function kase(i) {
  var s = sid(), x = SER[s], c = x.lessons[i], n = x.lessons.length, wl = x.word.toLowerCase();
  var dn = doneOf(s).indexOf(i) >= 0;
  var note = ST.notes[s + i] || "";
  var hasPlanner = s === "scrum" && i === 0;
  var hasRetro = s === "scrum" && i === 2;
  var hasTool = hasPlanner || hasRetro;

  var vidSrc = s === "scrum" && i === 0 ? "assets/videos/challenge1.mp4" : s === "scrum" && i === 2 ? "assets/videos/challenge3.mp4" : "";
  var vidLen = i === 2 ? "1:28" : "1:33";
  var videoSection = vidSrc
    ? '<section class="vid-real" aria-label="Video walkthrough">' +
        '<video controls preload="metadata" playsinline poster="' + vidSrc.replace(".mp4", "_poster.jpg") + '"><source src="' + vidSrc + '" type="video/mp4">Your browser cannot play this video.</video>' +
        '<p class="vr-cap">' + ic("play", 14) + 'Watch first: the real situation, how AI helped, and how to keep it safe (' + vidLen + ').</p>' +
      '</section>'
    : hasTool
    ? '<section class="vid-slim" aria-label="Video walkthrough">' +
        '<div class="vs-thumb"><img src="assets/lesson_retro.jpg" alt="" aria-hidden="true"><span class="vs-play">' + ic("play", 18) + '</span></div>' +
        (hasRetro
          ? '<div class="vs-copy"><span class="vs-tag">Video walkthrough coming soon</span><b>Jump straight into the real scenario and retro board below</b><span>Find what keeps coming back, check the counts, then draft your message for the next retro.</span></div>'
          : '<div class="vs-copy"><span class="vs-tag">Video walkthrough coming soon</span><b>Jump straight into the real scenario and interactive planner below</b><span>Work through the numbers, check the math, then draft your Product Owner message.</span></div>') +
      '</section>'
    : '<section class="vid" aria-label="Video">' +
        '<img class="vbg" src="' + (s === "detective" ? 'assets/thumb_ai_detective.jpg' : 'assets/lesson_retro.jpg') + '" alt="" aria-hidden="true">' +
        '<div class="vscrim" aria-hidden="true"></div>' +
        '<div class="pb">' +
          '<i>' + ic("play", 32) + '</i>' +
          '<b>Video coming soon</b>' +
          '<span>Follow the challenge below and try it directly on your own work.</span>' +
        '</div>' +
      '</section>';

  var notesCard = '<div class="card notes-card' + (hasTool ? ' notes-wide' : '') + '">' +
      '<div class="notes-head">' +
        '<label for="dxNote">' + (hasPlanner ? 'Your deliverable \u2014 message to the Product Owner' : hasRetro ? 'Your deliverable \u2014 message for the next retro' : 'Your notes and result') + '</label>' +
        '<span id="dxSaved" class="notes-saved">' + (note ? 'Saved' : 'Auto-saves') + '</span>' +
      '</div>' +
      (hasPlanner ? '<p class="notes-lead">Use the numbers from your sprint plan above to write what your team can commit to, what stays out and why, and two options to close the gap.</p>' : hasRetro ? '<p class="notes-lead">Use the review above to name the two problems that keep coming back, the action item that has waited longest, and one change for next sprint with an owner.</p>' : '') +
      '<textarea id="dxNote" placeholder="' + (hasPlanner ? 'Hi [PO], based on our 39 available person-days and 18-point limit this sprint, we can commit to PAY-1, PAY-2, and PAY-4 (18 pts)...' : hasRetro ? 'Team, over the last 6 sprints late testing came up in all 6 and vague requirements in 3. The test handover action has been open since sprint 5...' : 'Write what you tried, the prompt you used, and what worked...') + '">' + esc(note) + '</textarea>' +
      '<div style="font-size:12.5px;color:#6B6896;font-weight:600">Saved in your browser for this ' + wl + '. Worth ' + (i === n - 1 ? '100' : '20') + ' points when completed.</div>' +
    '</div>';

  var challengeSection = hasTool
    ? '<section class="chal chal-wide" aria-label="Your challenge">' +
        '<div class="chal-head"><span class="chip">' + ic("chal", 14, 2.2) + 'Your challenge</span><p class="cmsg">' + esc(c[2]) + '</p></div>' +
        chReal(c[4]) +
      '</section>' +
      (hasRetro ? retroHTML() : plannerHTML()) +
      notesCard
    : '<section class="lgrid">' +
        '<div class="chal">' +
          '<span class="chip">' + ic("chal", 14, 2.2) + 'Your challenge</span>' +
          '<p class="cmsg">' + esc(c[2]) + '</p>' +
          (c[4] ? chReal(c[4]) : ('<div class="ch3">' +
            '<div><b>1</b><span>Understand the problem</span></div>' +
            '<div><b>2</b><span>Follow the AI solution</span></div>' +
            '<div><b>3</b><span>Try it yourself</span></div>' +
          '</div>')) +
        '</div>' +
        notesCard +
      '</section>';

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

    videoSection +
    challengeSection +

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
          '<small>' + t + ' ' + (t === 1 ? 'challenge' : 'challenges') + ' completed \u00B7 ' + ST.points + ' points earned</small>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="cta" ' + (scNext >= 0 ? 'data-a="case" data-i="' + scNext + '" data-s="scrum"' : 'data-a="dash"') + '>' +
        (scNext >= 0 ? 'Continue next challenge' : 'Browse series') + ic("arrow", 17, 2.5) +
      '</button>' +
    '</section>' +

    '<section aria-label="Your series progress">' +
      '<div class="sec-h"><div><h3>Your series progress</h3></div></div>' +
      '<div class="card" style="padding:10px 22px">' + rows + '</div>' +
    '</section>' +

    '<section aria-label="Achievements">' +
      '<div class="sec-h"><div><h3>Achievements</h3><p>Unlock badges as you complete practical challenges and finish series.</p></div></div>' +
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
  b.innerHTML = '<div class="t"><span class="chip">Practical series \u00B7 Popular</span><b>Scrum Master Survival Series</b><span class="s">Real problems. Real AI. Try along. Seven short challenges, each a real situation to work through.</span></div><span class="go">Explore series' + ic("arrow", 16, 2.5) + '</span>';
  b.onclick = function () { open("dash"); };
  host.parentNode.insertBefore(b, host.nextSibling);
}

/* ---------- Lesson 1 planner tool (Scrum Master Survival, lesson 1) ---------- */
var PL_SAMPLE = [["PAY-1", "Reset password flow", 5, "High"], ["PAY-2", "Statement download", 8, "High"], ["PAY-3", "Dark mode", 3, "Low"], ["PAY-4", "Contact form spam filter", 5, "Medium"], ["PAY-5", "Rebuild search", 13, "Medium"]];
var PL_RANK = { High: 0, Medium: 1, Low: 2 };

function plState() {
  if (!ST.pl) ST.pl = { mem: 5, days: 10, leave: 6, sup: 5, vel: 27, buf: 10, items: PL_SAMPLE.map(function (r) { return r.slice(); }), ran: false, tab: "plan" };
  return ST.pl;
}

function plPlan(d) {
  var num = function (v) { return parseFloat(v) || 0; };
  var mem = num(d.mem), days = num(d.days), leave = num(d.leave), sup = num(d.sup), vel = num(d.vel), buf = num(d.buf);
  if (!(mem > 0 && days > 0 && vel > 0)) return { err: "Enter the number of developers, the days in the sprint and your average velocity." };
  var full = mem * days, cap = full - leave - sup;
  if (cap <= 0) return { err: "Leave and support take all the days. Check the numbers." };
  var scaled = vel * cap / full, ceil = Math.floor(scaled * (1 - buf / 100));
  var items = d.items.map(function (r, i) { return { id: (r[0] || "").trim() || "Item " + (i + 1), name: (r[1] || "").trim(), pts: num(r[2]), pri: r[3], ord: i }; })
    .filter(function (x) { return x.name || x.pts; });
  items.sort(function (a, b) { return PL_RANK[a.pri] - PL_RANK[b.pri] || a.ord - b.ord; });
  var total = 0, inn = [], out = [];
  items.forEach(function (x) {
    if (x.pts > 8) { out.push([x, "Over 8 points, too big to plan as one item. Split it into smaller stories first."]); return; }
    if (total + x.pts <= ceil) { total += x.pts; inn.push([x, total]); }
    else out.push([x, x.pri + " priority, and no room left: adding it would make " + (total + x.pts) + " points, above the " + ceil + "-point limit."]);
  });
  return { d: d, mem: mem, days: days, leave: leave, sup: sup, vel: vel, buf: buf, full: full, cap: cap, scaled: scaled, ceil: ceil, total: total, inn: inn, out: out, items: items };
}

function plBacklogSummary(P) {
  var cnt = 0, pts = 0;
  (P.items || []).forEach(function (r) {
    var v = parseFloat(r[2]) || 0;
    if ((r[1] || "").trim() || v) { cnt++; pts += v; }
  });
  return cnt + (cnt === 1 ? " item" : " items") + " \u00B7 " + pts + " pts total";
}

function plPromptText(p) {
  var lines = p.d.items.filter(function (r) { return r[1] || r[2]; }).map(function (r) { return (r[0] || "") + " " + (r[1] || "") + ", " + (parseFloat(r[2]) || 0) + " pts, " + r[3]; }).join("\n");
  return "You are helping a Scrum Master plan a " + p.days + "-day sprint.\n\nTeam capacity: " + p.mem + " developers \u00D7 " + p.days + " days = " + p.full + " person-days. Subtract " + p.leave + " days leave and " + p.sup + " days production support, leaving " + p.cap + " person-days.\nOur average velocity over the last 3 sprints is " + p.vel + " points. Keep about " + p.buf + "% spare room for bugs.\n\nBacklog (ID, item, story points, priority):\n" + lines + "\n\nPick the items that fit one sprint, show your arithmetic, and list what you left out and why. Flag any item over 8 points as too big. Do not guess facts that are not above.";
}

function plRowsHTML() {
  var P = plState();
  return P.items.map(function (r, i) {
    var pri = r[3] || "Medium";
    return '<tr>' +
      '<td style="width:76px"><input aria-label="ID" data-pl="row" data-r="' + i + '" data-k="0" value="' + esc(r[0]) + '"></td>' +
      '<td><input aria-label="Item" data-pl="row" data-r="' + i + '" data-k="1" value="' + esc(r[1]) + '"></td>' +
      '<td style="width:68px"><input aria-label="Points" type="number" min="0" data-pl="row" data-r="' + i + '" data-k="2" value="' + esc(r[2]) + '"></td>' +
      '<td style="width:104px"><select class="pl-pri" data-pri="' + esc(pri) + '" aria-label="Priority" data-pl="row" data-r="' + i + '" data-k="3">' + ["High", "Medium", "Low"].map(function (o) { return '<option' + (o === pri ? " selected" : "") + '>' + o + '</option>'; }).join("") + '</select></td>' +
      '<td style="width:32px"><button type="button" class="pl-x" aria-label="Remove item" data-pla="rm" data-r="' + i + '">\u00D7</button></td>' +
      '</tr>';
  }).join("");
}

function plOutHTML() {
  var P = plState();
  var tab = P.tab || "plan";
  var tabs = '<div class="pl-tabs" role="tablist">' +
    '<button type="button" class="pl-tab" role="tab" data-pla="tab" data-t="plan" aria-selected="' + (tab === "plan") + '">Your sprint plan</button>' +
    '<button type="button" class="pl-tab" role="tab" data-pla="tab" data-t="prompt" aria-selected="' + (tab === "prompt") + '">AI chat prompt</button>' +
    '<button type="button" class="pl-tab" role="tab" data-pla="tab" data-t="build" aria-selected="' + (tab === "build") + '">Build your own</button>' +
  '</div>';

  if (tab === "build") {
    return tabs + plBuildHTML();
  }

  if (!P.ran) {
    return tabs + '<div class="pl-empty"><div class="pl-empty-ic">' + ic("chal", 24, 2.2) + '</div><b>Your sprint plan appears here</b><p>Press <strong>Plan my sprint</strong> on the left to calculate capacity, see what fits, and inspect every sum. Then tweak a number—like leave days—to test scenarios.</p></div>';
  }

  var p = plPlan(P);
  if (p.err) return tabs + '<div class="pl-warn">' + esc(p.err) + '</div>';

  if (tab === "prompt") {
    return tabs + '<h3 class="pl-h">Copy this into Claude, ChatGPT or Copilot</h3><p class="pl-sub">Built live from your numbers on the left—the same job the planner just did, ready for any AI chat.</p>' +
      '<textarea class="pl-pr" id="dxPlPrompt" readonly>' + esc(plPromptText(p)) + '</textarea>' +
      '<div class="pl-row"><button type="button" class="pl-btn" data-pla="copy">Copy prompt</button><span id="dxPlCopied" class="pl-ok"></span></div>';
  }

  var usedPct = p.ceil > 0 ? Math.min(100, Math.round(p.total / p.ceil * 100)) : 0;
  var leftPts = 0;
  p.out.forEach(function (a) { leftPts += a[0].pts; });

  return tabs +
    '<div class="pl-chips">' +
      '<div class="pl-chip c-cap"><b>' + p.cap + '</b><span>person-days available</span></div>' +
      '<div class="pl-chip c-lim"><b>' + p.ceil + '</b><span>point limit</span></div>' +
      '<div class="pl-chip c-pln"><b>' + p.total + '</b><span>points planned</span></div>' +
    '</div>' +
    '<div class="pl-meter">' +
      '<div class="pl-meter-top"><span>Sprint capacity used: <b>' + p.total + ' / ' + p.ceil + ' pts</b> (' + usedPct + '%)</span><span class="pl-meter-out">' + leftPts + ' pts deferred</span></div>' +
      '<div class="pl-meter-bar"><i style="width:' + usedPct + '%"></i></div>' +
    '</div>' +
    '<div class="pl-math">' +
      '<div><span>Full capacity</span><span>' + p.mem + ' \u00D7 ' + p.days + ' = ' + p.full + ' days</span></div>' +
      '<div><span>Less leave and support</span><span>\u2212 ' + (p.leave + p.sup) + ' days</span></div>' +
      '<div class="t"><span>Available</span><span>' + p.cap + ' days</span></div>' +
      '<div><span>Velocity scaled to capacity</span><span>' + p.vel + ' \u00D7 ' + p.cap + ' \u00F7 ' + p.full + ' = ' + p.scaled.toFixed(1) + '</span></div>' +
      '<div class="t"><span>After ' + p.buf + '% spare room</span><span>limit ' + p.ceil + ' points</span></div>' +
    '</div>' +
    '<div class="pl-sec"><span class="pl-dot ok"></span>In the sprint (' + p.inn.length + ')</div>' +
    (p.inn.length ? p.inn.map(function (a) {
      var x = a[0];
      return '<div class="pl-item pl-inc"><span class="id">' + esc(x.id) + '</span><span class="m"><b>' + esc(x.name) + '</b><small>' + x.pri + ' priority \u00B7 running total ' + a[1] + ' pts</small></span><span class="p">' + x.pts + ' pts</span></div>';
    }).join("") : '<p class="pl-sub">Nothing fits. Check the limit above.</p>') +
    '<div class="pl-sec"><span class="pl-dot bad"></span>Left out (' + p.out.length + ')</div>' +
    (p.out.length ? p.out.map(function (a) {
      var x = a[0];
      return '<div class="pl-item pl-exc"><span class="id">' + esc(x.id) + '</span><span class="m"><b>' + esc(x.name) + '</b><small>' + esc(a[1]) + '</small></span><span class="p">' + x.pts + ' pts</span></div>';
    }).join("") : '<p class="pl-sub">Everything fits.</p>') +
    '<div class="pl-chk"><label for="dxPlMine"><b>Check the sums:</b> add the green items yourself</label><div class="pl-row" style="margin-top:8px"><input id="dxPlMine" type="number" placeholder="?"><button type="button" class="pl-btn alt" data-pla="check">Check</button></div><div id="dxPlRes" class="pl-res" aria-live="polite"></div><div class="pl-sub" style="margin:6px 0 0">Always verify the arithmetic a tool or AI gives you.</div></div>';
}

var PL_BUILD_PROMPT = "Build a single-page sprint planning tool as one HTML file, with no external libraries.\n\nInputs: number of developers, days in the sprint, days of leave, days of production support, average velocity of the last 3 sprints, percentage of spare room for bugs, and a backlog table (ID, item, story points, priority High, Medium or Low) where I can add and remove rows.\n\nRules:\n- Available days = developers \u00D7 sprint days \u2212 leave \u2212 support.\n- Point limit = velocity \u00D7 available days \u00F7 full capacity days, reduced by the spare-room percentage, rounded down.\n- Sort the backlog by priority, then by the order I entered it. Add items one by one while the running total stays within the limit.\n- Items over 8 points go to Left out: too big, split first. Any other item that does not fit goes to Left out: no room, with the reason.\n\nOutput: show the arithmetic step by step, the items in the sprint with a running total, the items left out with reasons, and a box where I type my own total and the page tells me whether it matches.\n\nPre-fill it with a made-up sample project. Keep the design simple and clean. Do not guess anything that is not listed above.";

function plBuildHTML() {
  return '<div class="pl-build-in">' +
    '<h3 class="pl-h">How this planner was made \u2014 and how to build yours</h3>' +
    '<p class="pl-sub">This tool was created by describing it to an AI assistant, not by writing code. You can build one for your own team\u2019s workflow using Claude, ChatGPT, Gemini or Copilot (whichever your company approves).</p>' +
    '<ul class="pl-ul">' +
      '<li><b>Claude:</b> paste the prompt and ask for an artifact to run it right next to the chat.</li>' +
      '<li><b>ChatGPT:</b> paste the prompt and ask it to use canvas or show a live preview.</li>' +
      '<li><b>Any other chat:</b> save the HTML response as a <code>.html</code> file and open it in your browser.</li>' +
    '</ul>' +
    '<textarea class="pl-pr" id="dxPlBuild" readonly style="min-height:220px">' + esc(PL_BUILD_PROMPT) + '</textarea>' +
    '<div class="pl-row"><button type="button" class="pl-btn" data-pla="copybuild">Copy build prompt</button><span id="dxPlBuildCopied" class="pl-ok"></span></div>' +
    '<p class="pl-sub" style="margin-top:10px;margin-bottom:0">Verify the numbers before relying on it, and never paste confidential company data into a public AI tool.</p>' +
  '</div>';
}

function chReal(o) {
  return '<div class="chr">' +
    '<div><span class="chr-n">1</span><b>The situation</b><span>' + esc(o.sit) + '</span></div>' +
    '<div><span class="chr-n">2</span><b>Your data</b><span>' + esc(o.data) + '</span></div>' +
    '<div><span class="chr-n">3</span><b>What to deliver</b><span>' + esc(o.out) + '</span></div>' +
  '</div>';
}

function plannerHTML() {
  var P = plState();
  var f = function (label, k, sub) {
    return '<div class="pl-fld"><label for="dxPl_' + k + '">' + label + (sub ? ' <em>' + sub + '</em>' : '') + '</label><input id="dxPl_' + k + '" type="number" min="0" data-pl="f" data-k="' + k + '" value="' + esc(P[k]) + '"></div>';
  };
  return '<section class="card pl" id="dxPlanner" aria-label="Sprint Planning Optimizer">' +
    '<div class="pl-top">' +
      '<div><span class="chip">' + ic("chal", 14, 2.2) + 'Try it here</span><h2>Sprint Planning Optimizer</h2>' +
      '<p class="pl-sub" style="margin-bottom:0">Adjust team capacity or backlog items to see what fits, every calculation, and what gets deferred.</p></div>' +
      '<span id="dxPlBadge" class="pl-tot-badge">' + plBacklogSummary(P) + '</span>' +
    '</div>' +
    '<div class="pl-grid">' +
      '<div class="pl-left">' +
        '<div class="pl-sec-lbl">Team capacity &amp; velocity</div>' +
        '<div class="pl-f">' +
          f("Developers", "mem") +
          f("Sprint length", "days", "(days)") +
          f("Leave", "leave", "(all people, days)") +
          f("Prod support", "sup", "(days)") +
          f("Avg velocity", "vel", "(last 3 sprints)") +
          f("Bug buffer", "buf", "(%)") +
        '</div>' +
        '<div class="pl-bl-head"><h3 class="pl-h" style="margin:0">Backlog</h3><span id="dxPlBlMeta" class="pl-bl-meta">' + plBacklogSummary(P) + '</span></div>' +
        '<table class="pl-t" aria-label="Backlog items"><thead><tr><th>ID</th><th>Item</th><th>Pts</th><th>Priority</th><th></th></tr></thead><tbody id="dxPlRows">' + plRowsHTML() + '</tbody></table>' +
        '<div class="pl-row"><button type="button" class="pl-btn alt" data-pla="add">+ Add item</button><button type="button" class="pl-btn ghost" data-pla="sample">Load sample</button><button type="button" class="pl-btn ghost" data-pla="clear">Clear</button></div>' +
        '<button type="button" class="pl-btn big" data-pla="go">Plan my sprint ' + ic("arrow", 16, 2.5) + '</button>' +
      '</div>' +
      '<div id="dxPlOut" class="pl-out">' + plOutHTML() + '</div>' +
    '</div>' +
    '<p class="pl-foot">This planner uses transparent rules, not AI. Switch to the <b>AI chat prompt</b> tab to run the same task in Claude or ChatGPT, or <b>Build your own</b> to see how this tool was made.</p>' +
  '</section>';
}

(function () {
  if (document.getElementById("dxPlCss")) return;
  var s = document.createElement("style");
  s.id = "dxPlCss";
  s.textContent = [
    /* Slim video strip for interactive challenges */
    '#dx .vid-slim{display:flex;align-items:center;gap:16px;background:linear-gradient(115deg,#15123F,#261E6B);color:#fff;border-radius:18px;padding:12px 18px;box-shadow:0 10px 26px rgba(21,18,63,.12)}',
    '#dx .vs-thumb{position:relative;width:112px;height:66px;border-radius:12px;overflow:hidden;flex:none;border:1px solid rgba(255,255,255,.18)}',
    '#dx .vs-thumb img{width:100%;height:100%;object-fit:cover;opacity:.62;display:block}',
    '#dx .vs-play{position:absolute;inset:0;margin:auto;width:36px;height:36px;border-radius:50%;background:#FFD84D;color:#15123F;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.3)}',
    '#dx .vs-copy{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '#dx .vs-tag{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#FFD84D}',
    '#dx .vs-copy b{font:800 15.5px/1.25 "Bricolage Grotesque",Manrope,sans-serif;color:#fff}',
    '#dx .vs-copy span:last-child{font-size:13px;color:rgba(255,255,255,.78);font-weight:500}',

    /* Full-width Challenge brief (3 columns on desktop) */
    '#dx .chal-wide{padding:22px 24px}',
    '#dx .chal-head{display:flex;flex-direction:column;align-items:flex-start;gap:10px}',
    '#dx .chal-wide .cmsg{margin:0;max-width:860px}',
    '#dx .chr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:16px}',
    '#dx .chr div{background:#fff;border:1px solid #EFE0B4;border-radius:14px;padding:14px 15px;display:flex;flex-direction:column;gap:4px}',
    '#dx .chr-n{width:22px;height:22px;border-radius:50%;background:#FFF2C6;color:#6B4A00;display:inline-grid;place-items:center;font:800 11.5px "Bricolage Grotesque",sans-serif;margin-bottom:2px}',
    '#dx .chr b{display:block;font:800 12.5px Manrope,sans-serif;color:#6B4A00}',
    '#dx .chr span:last-child{font-weight:600;font-size:13.5px;color:#1B1740;line-height:1.5}',

    /* Wide deliverable notes card below planner */
    '#dx .notes-wide{padding:22px 24px}',
    '#dx .notes-lead{margin:0;font-size:13.5px;color:#4B4778;font-weight:600;line-height:1.45}',
    '#dx .notes-wide textarea{min-height:110px}',

    /* Planner card */
    '#dx .pl{padding:24px}',
    '#dx .pl-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-bottom:16px;border-bottom:1.5px solid #ECE8FF}',
    '#dx .pl h2{font:800 24px/1.2 "Bricolage Grotesque",Manrope,sans-serif;margin:8px 0 4px;color:#1B1740}',
    '#dx .pl-tot-badge{background:#ECE8FF;color:#2A1D8F;font:800 12.5px Manrope,sans-serif;padding:7px 14px;border-radius:999px;white-space:nowrap;align-self:center}',
    '#dx .pl-h{font:800 16.5px/1.3 "Bricolage Grotesque",Manrope,sans-serif;margin:0 0 6px;color:#1B1740}',
    '#dx .pl-sub{color:#6B6896;font-size:13.5px;font-weight:600;margin:0 0 12px;line-height:1.45}',
    '#dx .pl-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:22px;align-items:start;margin-top:18px}',
    '#dx .pl-sec-lbl{font:800 12px Manrope,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#6B6896;margin-bottom:10px}',
    '#dx .pl-f{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:end}',
    '#dx .pl-fld label{display:block;font-size:12.5px;font-weight:800;color:#4B4778;margin-bottom:5px}',
    '#dx .pl-fld label em{font-style:normal;font-weight:600;color:#6B6896;font-size:11.5px}',
    '#dx .pl input,#dx .pl select{width:100%;border:1.5px solid #DDD8F5;border-radius:10px;padding:9px 10px;background:#fff;font:700 13.5px Manrope,sans-serif;color:#1B1740;transition:border-color .15s}',
    '#dx .pl input:hover,#dx .pl select:hover{border-color:#B7ADF0}',
    '#dx .pl input:focus,#dx .pl select:focus,#dx .pl button:focus-visible,#dx .pl textarea:focus{outline:3px solid rgba(91,61,245,.3);outline-offset:1px;border-color:#5B3DF5}',
    '#dx .pl-bl-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:20px 0 8px}',
    '#dx .pl-bl-meta{font:800 12px Manrope,sans-serif;color:#5B3DF5;background:#F3F0FF;padding:4px 10px;border-radius:999px}',
    '#dx .pl-t{width:100%;border-collapse:collapse}',
    '#dx .pl-t th{text-align:left;font-size:11.5px;text-transform:uppercase;letter-spacing:.04em;color:#6B6896;font-weight:800;padding:0 4px 6px}',
    '#dx .pl-t td{padding:3px 3px}',
    '#dx .pl select.pl-pri[data-pri="High"]{background:#FFF1F2;border-color:#FECDD3;color:#BE123C}',
    '#dx .pl select.pl-pri[data-pri="Medium"]{background:#EEF2FF;border-color:#C7D2FE;color:#3730A3}',
    '#dx .pl select.pl-pri[data-pri="Low"]{background:#F1F5F9;border-color:#CBD5E1;color:#475569}',
    '#dx .pl-x{border:0;background:none;color:#6B6896;font-size:18px;cursor:pointer;border-radius:8px;padding:4px 8px;line-height:1}',
    '#dx .pl-x:hover{background:#FFE4EC;color:#C93A52}',
    '#dx .pl-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px}',
    '#dx .pl-btn{border:0;border-radius:12px;padding:10px 16px;font:800 13.5px Manrope,sans-serif;cursor:pointer;background:#5B3DF5;color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:transform .12s,filter .12s}',
    '#dx .pl-btn:hover{filter:brightness(1.07)}',
    '#dx .pl-btn.alt{background:#ECE8FF;color:#2A1D8F}',
    '#dx .pl-btn.ghost{background:none;color:#6B6896;padding:10px 8px}',
    '#dx .pl-btn.ghost:hover{color:#1B1740;background:#F6F5FF}',
    '#dx .pl-btn.big{width:100%;margin-top:14px;padding:13px 18px;font-size:14.5px;box-shadow:0 10px 22px rgba(91,61,245,.24)}',

    /* Output panel */
    '#dx .pl-out{background:#F6F5FF;border:1px solid #E4E1F7;border-radius:18px;padding:18px;min-height:240px}',
    '#dx .pl-empty{color:#6B6896;text-align:center;padding:44px 18px;display:flex;flex-direction:column;align-items:center;gap:8px}',
    '#dx .pl-empty-ic{width:52px;height:52px;border-radius:16px;background:#ECE8FF;color:#5B3DF5;display:grid;place-items:center;margin-bottom:4px}',
    '#dx .pl-empty b{color:#1B1740;font:800 17px "Bricolage Grotesque",sans-serif}',
    '#dx .pl-empty p{margin:0;max-width:340px;font-size:13.5px;line-height:1.5}',
    '#dx .pl-tabs{display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap;background:#ECE8FF;padding:4px;border-radius:999px;width:fit-content;max-width:100%}',
    '#dx .pl-tab{border:0;background:transparent;color:#4B4778;font:800 12.5px Manrope,sans-serif;border-radius:999px;padding:7px 13px;cursor:pointer;transition:background .15s,color .15s}',
    '#dx .pl-tab:hover{color:#1B1740}',
    '#dx .pl-tab[aria-selected=true]{background:#5B3DF5;color:#fff;box-shadow:0 4px 10px rgba(91,61,245,.25)}',

    /* KPI tiles + Capacity bar */
    '#dx .pl-chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:12px}',
    '#dx .pl-chip{background:#fff;border:1px solid #E4E1F7;border-top:3px solid #5B3DF5;border-radius:12px;padding:10px 12px}',
    '#dx .pl-chip.c-cap{border-top-color:#5B3DF5}',
    '#dx .pl-chip.c-lim{border-top-color:#8B6CFF}',
    '#dx .pl-chip.c-pln{border-top-color:#19B38A}',
    '#dx .pl-chip b{display:block;font:800 24px/1.1 "Bricolage Grotesque",sans-serif;color:#1B1740}',
    '#dx .pl-chip span{font-size:11.5px;color:#6B6896;font-weight:700;display:block;margin-top:3px}',
    '#dx .pl-meter{background:#fff;border:1px solid #E4E1F7;border-radius:12px;padding:10px 12px;margin-bottom:10px}',
    '#dx .pl-meter-top{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;font-weight:700;color:#4B4778;margin-bottom:6px;flex-wrap:wrap}',
    '#dx .pl-meter-top b{color:#0B6B51}',
    '#dx .pl-meter-out{color:#BE123C;font-weight:800}',
    '#dx .pl-meter-bar{height:8px;background:#ECE8FF;border-radius:99px;overflow:hidden}',
    '#dx .pl-meter-bar i{display:block;height:100%;background:linear-gradient(90deg,#19B38A,#5B3DF5);border-radius:99px;transition:width .25s}',

    /* Math receipt */
    '#dx .pl-math{background:#fff;border:1px solid #E4E1F7;border-radius:12px;padding:12px 14px;font-size:13px;margin-bottom:6px;font-weight:600;color:#4B4778}',
    '#dx .pl-math div{display:flex;justify-content:space-between;gap:10px;padding:3px 0}',
    '#dx .pl-math .t{border-top:1px solid #ECE8FF;margin-top:4px;padding-top:6px;font-weight:800;color:#1B1740}',

    /* Section labels + FIXED horizontal item rows (pl-in / pl-out avoid #dx .in collision!) */
    '#dx .pl-sec{font:800 14.5px "Bricolage Grotesque",sans-serif;margin:14px 0 8px;color:#1B1740;display:flex;align-items:center;gap:7px}',
    '#dx .pl-dot{width:8px;height:8px;border-radius:50%;display:inline-block}',
    '#dx .pl-dot.ok{background:#19B38A}',
    '#dx .pl-dot.bad{background:#E11D48}',
    '#dx .pl-item{display:flex;flex-direction:row;gap:10px;align-items:center;border-radius:12px;padding:10px 12px;margin-bottom:7px;font-weight:700;border:1px solid transparent}',
    '#dx .pl-item.pl-inc{background:#D9F6EA;border-color:#B5EBD5}',
    '#dx .pl-item.pl-exc{background:#FFE4EC;border-color:#FBC8D8}',
    '#dx .pl-item .id{font:800 12px Manrope,sans-serif;background:rgba(255,255,255,.78);color:#1B1740;padding:4px 8px;border-radius:8px;white-space:nowrap;flex:none}',
    '#dx .pl-item .m{flex:1;min-width:0}',
    '#dx .pl-item .m b{display:block;font-size:13.5px;color:#1B1740;line-height:1.3}',
    '#dx .pl-item small{display:block;color:#4B4778;font-weight:600;font-size:12px;margin-top:2px;line-height:1.35}',
    '#dx .pl-item .p{font:800 13px "Bricolage Grotesque",sans-serif;color:#1B1740;background:rgba(255,255,255,.75);padding:4px 9px;border-radius:999px;white-space:nowrap;flex:none}',

    /* Self-check & tabs */
    '#dx .pl-chk{background:#FFF8E6;border:1.5px solid #EFE0B4;border-radius:14px;padding:14px;margin-top:14px}',
    '#dx .pl-chk label{font-size:13.5px;color:#1B1740;display:block}',
    '#dx .pl-chk input{width:96px}',
    '#dx .pl-res{margin-top:8px;font-weight:700;font-size:13.5px}',
    '#dx .pl-ok{color:#0B6B51;font-weight:800}',
    '#dx .pl-bad{color:#C93A52}',
    '#dx .pl-warn{background:#FFE4EC;color:#C93A52;border-radius:12px;padding:10px 14px;font-weight:700}',
    '#dx .pl-pr{width:100%;min-height:260px;border:1.5px solid #DDD8F5;border-radius:12px;padding:12px;background:#fff;font:600 12px/1.55 ui-monospace,Menlo,Consolas,monospace;color:#1B1740;resize:vertical}',
    '#dx .pl-build-in{padding-top:2px}',
    '#dx .pl-ul{margin:0 0 12px;padding-left:18px;font-size:13px;font-weight:600;color:#1B1740;line-height:1.55}',
    '#dx .pl-ul li{margin-bottom:4px}',
    '#dx .pl-foot{margin:16px 0 0;padding-top:12px;border-top:1px solid #ECE8FF;font-size:12.5px;color:#6B6896;font-weight:600}',
    '@media (max-width:960px){#dx .pl-grid{grid-template-columns:minmax(0,1fr)}#dx .chr{grid-template-columns:minmax(0,1fr)}}',
    '@media (max-width:600px){#dx .vid-slim{flex-direction:column;align-items:flex-start}#dx .vs-thumb{width:100%;height:110px}#dx .pl-f{grid-template-columns:minmax(0,1fr)}#dx .pl-chips{grid-template-columns:repeat(3,minmax(0,1fr))}}'
  ].join("\n");
  document.head.appendChild(s);
})();

(function () {
  var rootEl = document.getElementById("dx");
  if (!rootEl) return;
  function refreshOut() { var o = document.getElementById("dxPlOut"); if (o) o.innerHTML = plOutHTML(); }
  function refreshRows() { var o = document.getElementById("dxPlRows"); if (o) o.innerHTML = plRowsHTML(); refreshMeta(); }
  function refreshMeta() {
    var txt = plBacklogSummary(plState());
    var b1 = document.getElementById("dxPlBadge"), b2 = document.getElementById("dxPlBlMeta");
    if (b1) b1.textContent = txt;
    if (b2) b2.textContent = txt;
  }
  rootEl.addEventListener("input", function (e) {
    var t = e.target, kind = t.dataset && t.dataset.pl;
    if (!kind) return;
    var P = plState();
    if (kind === "f") P[t.dataset.k] = t.value;
    else if (kind === "row") P.items[+t.dataset.r][+t.dataset.k] = t.value;
    save();
    refreshMeta();
    if (P.ran && P.tab !== "build") refreshOut();
  });
  rootEl.addEventListener("change", function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.pl === "row") {
      var P = plState();
      P.items[+t.dataset.r][+t.dataset.k] = t.value;
      if (t.classList.contains("pl-pri")) t.setAttribute("data-pri", t.value);
      save();
      refreshMeta();
      if (P.ran && P.tab !== "build") refreshOut();
    }
  });
  rootEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-pla]");
    if (!b) return;
    var P = plState(), a = b.dataset.pla;
    if (a === "add") { P.items.push(["", "", 3, "Medium"]); save(); refreshRows(); if (P.ran && P.tab !== "build") refreshOut(); }
    else if (a === "rm") { P.items.splice(+b.dataset.r, 1); save(); refreshRows(); if (P.ran && P.tab !== "build") refreshOut(); }
    else if (a === "sample") { P.items = PL_SAMPLE.map(function (r) { return r.slice(); }); save(); refreshRows(); if (P.ran && P.tab !== "build") refreshOut(); }
    else if (a === "clear") { P.items = []; save(); refreshRows(); if (P.ran && P.tab !== "build") refreshOut(); }
    else if (a === "go") { P.ran = true; P.tab = "plan"; save(); refreshOut(); }
    else if (a === "tab") { P.tab = b.dataset.t; save(); refreshOut(); }
    else if (a === "check") {
      var p = plPlan(P), v = parseFloat((document.getElementById("dxPlMine") || {}).value), r = document.getElementById("dxPlRes");
      if (!r || p.err) return;
      if (isNaN(v)) r.textContent = "Type your total first.";
      else if (v === p.total) r.innerHTML = '<span class="pl-ok">Correct. You and the planner both get ' + p.total + '.</span>';
      else r.innerHTML = '<span class="pl-bad">Not a match. The planner says ' + p.total + '. Add the green items again.</span>';
    } else if (a === "copybuild") {
      var tb = document.getElementById("dxPlBuild"), cb = document.getElementById("dxPlBuildCopied");
      if (!tb) return;
      tb.select();
      var doneB = function (m) { if (cb) cb.textContent = m; };
      try { navigator.clipboard.writeText(tb.value).then(function () { doneB("Copied"); }, function () { doneB("Select the text and copy it"); }); } catch (err2) { doneB("Select the text and copy it"); }
    } else if (a === "copy") {
      var ta = document.getElementById("dxPlPrompt"), c = document.getElementById("dxPlCopied");
      if (!ta) return;
      ta.select();
      var done = function (m) { if (c) c.textContent = m; };
      try { navigator.clipboard.writeText(ta.value).then(function () { done("Copied"); }, function () { done("Select the text and copy it"); }); } catch (err) { done("Select the text and copy it"); }
    }
  });
})();

/* ---------- Challenge 3 retro board (Scrum Master Survival, challenge 3) ---------- */
var RT_THEMES = ["Unclear requirements", "Late testing", "Deploy delays", "Too many meetings", "Teamwork", "Other"];
var RT_TCOL = { "Unclear requirements": "#7B5CFF", "Late testing": "#E5546D", "Deploy delays": "#F2A100", "Too many meetings": "#2A9DF4" };
var RT_COLS = [
  { k: "well", t: "Went well", d: "What should we keep doing?", c: "#19B38A", cb: "#D9F6EA", ct: "#0B6B51" },
  { k: "wrong", t: "Went wrong", d: "What got in our way?", c: "#E5546D", cb: "#FFE4EC", ct: "#C93A52" },
  { k: "imp", t: "To improve", d: "What could we do better?", c: "#F2B705", cb: "#FFF8E6", ct: "#6B4A00" },
  { k: "act", t: "Action items", d: "Who does what, and is it done?", c: "#5B3DF5", cb: "#ECE8FF", ct: "#5B3DF5" }
];

function rtSample() {
  var U = "Unclear requirements", L = "Late testing", D = "Deploy delays", M = "Too many meetings", T = "Teamwork", O = "Other";
  return {
    1: { well: [["Kick-off went smoothly", T]], wrong: [["Scope of the first stories was unclear", U], ["Daily syncs ran long", M]], imp: [["Keep stand-ups to 15 minutes", M]], act: [["Timebox stand-ups to 15 minutes", "Dev", 1, M]] },
    2: { well: [["Good hand-offs between dev and QA", T]], wrong: [["One story had two meanings", U], ["Test environment was down for a day", D]], imp: [["Fix the test environment", D]], act: [["Fix the flaky test environment", "Ravi", 1, D]] },
    3: { well: [["Client demo went well", O]], wrong: [["Testing started on day 8", L]], imp: [["Test earlier", L]], act: [] },
    4: { well: [["Pairing cut review time", T]], wrong: [["Stories lacked acceptance criteria", U], ["QA waited for builds", L]], imp: [["Clarify requirements at planning", U]], act: [] },
    5: { well: [["Pairing on the payment bug sped things up", T]], wrong: [["Stories changed after planning", U], ["QA got the build on the last day", L]], imp: [["Write acceptance criteria before planning", U]], act: [["Add acceptance criteria to every story", "Priya", 1, U], ["Agree a test handover by day 7", "Sam", 0, L]] },
    6: { well: [["Daily stand-ups stayed short", T]], wrong: [["Two stories had no acceptance criteria", U], ["Testing started on day 9", L], ["Release waited for a manual approval", D]], imp: [["Start testing as soon as a story is done", L]], act: [["Add a pull request checklist", "Dev", 1, O]] },
    7: { well: [["Bug count dropped", O]], wrong: [["Requirements still vague on three stories", U], ["Testing squeezed into the last two days", L], ["Three planning meetings in one week", M]], imp: [["Refine the backlog before planning day", U]], act: [["Product Owner refines backlog two days before planning", "Maya", 0, U]] },
    8: { well: [["Team swapped tasks to cover leave", T]], wrong: [["Testing started too late again", L], ["Release waited two days for approval", D]], imp: [["Automate the approval step", D]], act: [] },
    9: { well: [["Demo prep was calm", O]], wrong: [["Testing waited for the last two days", L], ["Release approval slowed us again", D]], imp: [["Automate release approval", D]], act: [["Automate the release approval step", "Ravi", 0, D]] },
    10: { well: [["Cross-team help on the report bug", T]], wrong: [["New stories arrived without criteria", U], ["Late handover to QA", L]], imp: [["Test handover by day 7", L]], act: [] },
    11: { well: [["Short planning for the first time", O]], wrong: [["Testing late again", L], ["Planning ran three hours", M]], imp: [["Shorten planning", M]], act: [["Cap planning at 90 minutes", "Maya", 0, M]] },
    12: { well: [["Team covered two sick days", T]], wrong: [["Test handover happened on day 9", L], ["Two stories still vague", U]], imp: [["Make the test handover a hard rule", L]], act: [] }
  };
}

function rtState() {
  if (!ST.rt || !ST.rt.sprints) ST.rt = { sprints: rtSample(), cur: 12, tab: "board", rng: "6" };
  return ST.rt;
}
function rtIds() { return Object.keys(rtState().sprints).map(Number).sort(function (a, b) { return a - b; }); }
function rtSp(n) { var s = rtState().sprints[n]; ["well", "wrong", "imp", "act"].forEach(function (k) { s[k] = s[k] || []; }); return s; }
function rtOpts(sel) { return RT_THEMES.map(function (t) { return '<option' + (t === sel ? ' selected' : '') + '>' + t + '</option>'; }).join(""); }

function rtBoardHTML() {
  var R = rtState(), I = rtIds(), last = I[I.length - 1];
  if (I.indexOf(R.cur) < 0) R.cur = last;
  var s = rtSp(R.cur);
  var sel = I.slice().reverse().map(function (n) {
    var x = rtSp(n), c = x.well.length + x.wrong.length + x.imp.length + x.act.length;
    return '<option value="' + n + '"' + (n === R.cur ? " selected" : "") + '>Sprint ' + n + (n === last ? " (latest)" : "") + ' \u00B7 ' + c + ' points</option>';
  }).join("");
  var cols = RT_COLS.map(function (c) {
    var items = s[c.k];
    var list = items.length ? items.map(function (it, i) {
      var del = '<button type="button" class="rt-x" data-rta="del" data-k="' + c.k + '" data-r="' + i + '" aria-label="Remove">\u00D7</button>';
      if (c.k === "act") return '<div class="rt-card"><p>' + esc(it[0]) + '</p><div class="rt-tags"><span class="rt-th">' + esc(it[1] || "No owner") + '</span><span class="rt-th">' + esc(it[3] || "Other") + '</span><button type="button" class="rt-stat ' + (it[2] ? "done" : "open") + '" data-rta="tog" data-r="' + i + '" aria-label="Mark done or open">' + (it[2] ? "Done" : "Open") + '</button></div>' + del + '</div>';
      return '<div class="rt-card"><p>' + esc(it[0]) + '</p><div class="rt-tags"><span class="rt-th">' + esc(it[1]) + '</span></div>' + del + '</div>';
    }).join("") : '<div class="rt-empty">Nothing yet.</div>';
    var form = c.k === "act"
      ? '<div class="rt-add" data-col="act"><input data-rtin placeholder="New action item" aria-label="New action item"><input data-rtown placeholder="Owner" aria-label="Owner"><select data-rtth aria-label="Problem it fixes">' + rtOpts("Other") + '</select><button type="button" class="pl-btn" data-rta="add" data-k="act">Add</button></div>'
      : '<div class="rt-add" data-col="' + c.k + '"><input data-rtin placeholder="Add a point" aria-label="Add a point to ' + c.t + '"><select data-rtth aria-label="Theme">' + rtOpts("Unclear requirements") + '</select><button type="button" class="pl-btn" data-rta="add" data-k="' + c.k + '">Add</button></div>';
    return '<div class="rt-col" style="--c:' + c.c + ';--cb:' + c.cb + ';--ct:' + c.ct + '"><h3>' + c.t + '<span>' + items.length + '</span></h3><p>' + c.d + '</p>' + list + form + '</div>';
  }).join("");
  return '<div class="rt-bar">' +
      '<label for="dxRtSel">Sprint</label>' +
      '<button type="button" class="rt-nav" data-rta="prev" aria-label="Older sprint"' + (R.cur <= I[0] ? ' disabled' : '') + '>\u2039</button>' +
      '<select class="rt-sel" id="dxRtSel" data-rtsel="sp" aria-label="Choose a sprint">' + sel + '</select>' +
      '<button type="button" class="rt-nav" data-rta="next" aria-label="Newer sprint"' + (R.cur >= last ? ' disabled' : '') + '>\u203A</button>' +
      '<span class="rt-cnt">' + I.length + ' sprints saved</span>' +
      '<span class="rt-r"><button type="button" class="pl-btn ghost" data-rta="new">+ New sprint</button><button type="button" class="pl-btn ghost" data-rta="reset">Reset sample data</button></span>' +
    '</div>' +
    '<div class="rt-grid">' + cols + '</div>';
}

function rtRange() { var I = rtIds(), n = +rtState().rng; return n ? I.slice(-n) : I; }

function rtReviewHTML() {
  var R = rtRange(), I = rtIds(), N = R.length, last = R[N - 1];
  var T = {};
  R.forEach(function (n) { var s = rtSp(n); s.wrong.concat(s.imp).forEach(function (it) { var t = it[1]; if (t === "Teamwork" || t === "Other") return; (T[t] = T[t] || {})[n] = 1; }); });
  var acts = []; I.forEach(function (n) { rtSp(n).act.forEach(function (a) { acts.push({ n: n, t: a[0], o: a[1], d: a[2], th: a[3] }); }); });
  var rows = Object.keys(T).map(function (t) { return { t: t, n: Object.keys(T[t]).length, m: T[t] }; }).sort(function (a, b) { return b.n - a.n; });
  var open = acts.filter(function (a) { return !a.d; }).sort(function (a, b) { return a.n - b.n; });
  var maxAge = open.length ? last - open[0].n + 1 : 0;
  var rng = rtState().rng;
  var kpis = '<div class="rt-kpi v"><b>' + N + '</b><span>sprints reviewed</span></div>' +
    '<div class="rt-kpi r"><b>' + rows.filter(function (r) { return r.n >= 2; }).length + '</b><span>problems raised in 2 or more sprints</span></div>' +
    '<div class="rt-kpi a"><b>' + open.length + '</b><span>action items still open</span></div>' +
    '<div class="rt-kpi r"><b>' + maxAge + '</b><span>sprints the oldest open action has waited</span></div>';
  var themes = rows.length ? rows.map(function (r) {
    var c = RT_TCOL[r.t] || "#5B3DF5", pct = Math.round(r.n / N * 100);
    var strip = R.map(function (n) { return '<em class="' + (r.m[n] ? "on" : "") + '" title="Sprint ' + n + '">' + n + '</em>'; }).join("");
    var rel = acts.filter(function (a) { return a.th === r.t; }), op = rel.filter(function (a) { return !a.d; }), dn = rel.filter(function (a) { return a.d; }), fix;
    if (!rel.length) fix = '<span class="rt-fx none">No action item yet</span>';
    else if (op.length) fix = '<span class="rt-fx bad">Action open since sprint ' + Math.min.apply(null, op.map(function (a) { return a.n; })) + '</span>';
    else if (r.m[last] && last > Math.max.apply(null, dn.map(function (a) { return a.n; }))) fix = '<span class="rt-fx bad">Action done, but it came back</span>';
    else fix = '<span class="rt-fx ok">Action done</span>';
    return '<div class="rt-pr" style="--c:' + c + '"><div class="rt-ph"><b>' + esc(r.t) + '</b><span>Raised in ' + r.n + ' of ' + N + ' sprints</span></div><div class="rt-trk"><i style="width:' + pct + '%"></i></div><div class="rt-strip">' + strip + '</div>' + fix + '</div>';
  }).join("") : '<p class="rt-empty">Add points under Went wrong or To improve to see patterns.</p>';
  var openActs = open.length ? open.map(function (a) {
    var age = last - a.n + 1, col = age >= 5 ? "#E5546D" : age >= 3 ? "#F2B705" : "#19B38A", w = Math.min(100, Math.round(age / Math.max(N, age) * 100));
    return '<div class="rt-ag"><p>' + esc(a.t) + '</p><div class="rt-trk" style="--c:' + col + '"><i style="width:' + w + '%"></i></div><small>' + esc(a.o || "No owner") + ' \u00B7 ' + esc(a.th || "Other") + ' \u00B7 from sprint ' + a.n + ' \u00B7 open ' + age + (age === 1 ? " sprint" : " sprints") + '</small></div>';
  }).join("") : '<p class="rt-empty">No open action items.</p>';
  var lines = [];
  R.forEach(function (n) {
    var s = rtSp(n); lines.push("Sprint " + n + ":");
    [["Went well", s.well], ["Went wrong", s.wrong], ["To improve", s.imp]].forEach(function (g) { g[1].forEach(function (it) { lines.push("- " + g[0] + ": " + it[0]); }); });
    s.act.forEach(function (a) { lines.push("- Action: " + a[0] + " (" + (a[2] ? "done" : "open") + ")"); });
  });
  var prompt = "You are helping a Scrum Master review team retrospectives.\n\nBelow are the retro points from " + N + " sprints. Group the Went wrong and To improve points into themes, even when the wording differs. For each theme, list which sprints raised it and how many times. Then list the action items that are still open and how many sprints each has been open. Do not invent points that are not listed.\n\n" + lines.join("\n");
  var o = function (v, t) { return '<option value="' + v + '"' + (rng === v ? " selected" : "") + '>' + t + '</option>'; };
  return '<div class="rt-ctl"><label for="dxRtRng">Review</label>' +
      '<select class="rt-sel" id="dxRtRng" data-rtsel="rng" aria-label="Sprints to review">' + o("3", "The last 3 sprints") + o("6", "The last 6 sprints") + o("12", "The last 12 sprints") + o("0", "All sprints") + '</select>' +
      '<span class="rt-cnt">Sprints ' + R[0] + ' to ' + last + ' (' + N + ' sprints)</span></div>' +
    '<div class="rt-kpis">' + kpis + '</div>' +
    '<div class="rt-rv">' +
      '<div class="rt-panel"><h3>Problems that keep coming back</h3><p class="pl-sub">Longest bar first. Each square is one sprint; a coloured square means the team raised it that sprint.</p>' + themes + '</div>' +
      '<div>' +
        '<div class="rt-panel"><h3>Action items still open</h3><p class="pl-sub">The longer the bar, the longer it has been open.</p>' + openActs +
          '<div class="rt-leg"><span><i style="background:#19B38A"></i>1 to 2 sprints</span><span><i style="background:#F2B705"></i>3 to 4 sprints</span><span><i style="background:#E5546D"></i>5 or more</span></div></div>' +
        '<div class="rt-ai"><h3>Let an AI group the points</h3><p>In a real team the wording differs each sprint (\u201CQA got the build late\u201D, \u201Ctesting started on day 9\u201D). Paste this into Claude or ChatGPT to group the points into themes, then check its counts against the chart.</p>' +
          '<textarea class="pl-pr" id="dxRtPrompt" readonly aria-label="AI prompt">' + esc(prompt) + '</textarea>' +
          '<div class="pl-row"><button type="button" class="pl-btn" data-rta="copy">Copy prompt</button><span id="dxRtCopied" class="pl-ok"></span></div></div>' +
      '</div>' +
    '</div>';
}

function rtInnerHTML() {
  var tab = rtState().tab;
  return '<div class="pl-tabs rt-tabs" role="tablist" aria-label="Retro views">' +
      '<button type="button" class="pl-tab" role="tab" data-rta="tab" data-t="board" aria-selected="' + (tab === "board") + '">Retro board</button>' +
      '<button type="button" class="pl-tab" role="tab" data-rta="tab" data-t="review" aria-selected="' + (tab === "review") + '">Review across sprints</button>' +
    '</div>' +
    (tab === "review" ? rtReviewHTML() : rtBoardHTML());
}

function retroHTML() {
  return '<section class="card pl rt" id="dxRetro" aria-label="Sprint Retrospective Analyzer">' +
    '<div class="pl-top">' +
      '<div><span class="chip">' + ic("chal", 14, 2.2) + 'Try it here</span><h2>Sprint Retrospective Analyzer</h2>' +
      '<p class="pl-sub" style="margin-bottom:0">Browse 12 sprints of retro points, then open the review to see which problems keep coming back and which actions are stuck.</p></div>' +
      '<span class="pl-tot-badge">Sample team \u00B7 Project Harbor</span>' +
    '</div>' +
    '<div id="dxRtBody">' + rtInnerHTML() + '</div>' +
    '<p class="pl-foot">The board and review use simple counting rules, not AI. Theme tags on the sample points were set by hand. Your changes are saved in this browser only, and <b>Reset sample data</b> brings the sample back.</p>' +
  '</section>';
}

(function () {
  if (document.getElementById("dxRtCss")) return;
  var s = document.createElement("style");
  s.id = "dxRtCss";
  s.textContent = [
    '#dx .rt-tabs{margin:4px 0 14px}',
    '#dx .vid-real{background:#15123F;border-radius:20px;padding:10px;box-shadow:0 16px 36px rgba(21,18,63,.16)}',
    '#dx .vid-real video{display:block;width:100%;aspect-ratio:16/9;border-radius:14px;background:#000}',
    '#dx .vid-real .vr-cap{display:flex;align-items:center;gap:8px;margin:10px 6px 4px;color:#FFD84D;font:700 13.5px Manrope,sans-serif}',
    '#dx .rt-bar{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin:0 0 14px;background:#F6F5FF;border:1px solid #E4E1F7;border-radius:14px;padding:9px 12px}',
    '#dx .rt-bar label,#dx .rt-ctl label{font-weight:800;color:#6B6896;font-size:13.5px}',
    '#dx .pl .rt-sel{border:1.5px solid #DDD8F5;border-radius:10px;padding:8px 10px;background:#fff;font:800 13.5px Manrope,sans-serif;color:#1B1740;min-width:220px;width:auto;flex:0 0 auto}',
    '#dx .rt-nav{border:1.5px solid #DDD8F5;border-radius:10px;width:36px;height:36px;font:800 18px Manrope,sans-serif;color:#5B3DF5;background:#fff;cursor:pointer}',
    '#dx .rt-nav:disabled{opacity:.35;cursor:default}',
    '#dx .rt-nav:not(:disabled):hover{background:#ECE8FF}',
    '#dx .rt-cnt{color:#6B6896;font-weight:700;font-size:13px}',
    '#dx .rt-r{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}',
    '#dx .rt-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;align-items:start}',
    '#dx .rt-col{background:#fff;border:1px solid #E4E1F7;border-top:5px solid var(--c);border-radius:16px;padding:14px;min-width:0}',
    '#dx .rt-col h3{font:800 16.5px/1.25 "Bricolage Grotesque",Manrope,sans-serif;margin:0;display:flex;justify-content:space-between;align-items:center;gap:8px;color:#1B1740}',
    '#dx .rt-col h3 span{font:800 12px Manrope,sans-serif;background:var(--cb);color:var(--ct);border-radius:99px;padding:2px 9px}',
    '#dx .rt-col>p{margin:2px 0 10px;color:#6B6896;font-size:12.5px;font-weight:600}',
    '#dx .rt-card{background:var(--cb);border-radius:12px;padding:9px 11px;margin-bottom:7px;position:relative}',
    '#dx .rt-card p{margin:0 26px 6px 0;font-weight:700;font-size:13.5px;color:#1B1740;line-height:1.4}',
    '#dx .rt-tags{display:flex;flex-wrap:wrap;gap:5px;align-items:center;font-size:11.5px}',
    '#dx .rt-th{background:#fff;border:1px solid #E4E1F7;border-radius:99px;padding:1px 8px;font-weight:800;color:#6B6896}',
    '#dx .rt-x{position:absolute;top:5px;right:5px;width:24px;height:24px;border:0;background:none;border-radius:8px;color:#6B6896;font-size:17px;line-height:1;cursor:pointer}',
    '#dx .rt-x:hover{background:#fff;color:#C93A52}',
    '#dx .rt-stat{border:0;cursor:pointer;font:800 11.5px Manrope,sans-serif;border-radius:99px;padding:2px 9px}',
    '#dx .rt-stat.open{background:#FFF8E6;color:#6B4A00;border:1px solid #EFE0B4}',
    '#dx .rt-stat.done{background:#D9F6EA;color:#0B6B51}',
    '#dx .rt-add{display:grid;gap:6px;margin-top:8px}',
    '#dx .rt-add input,#dx .rt-add select{width:100%;border:1.5px solid #DDD8F5;border-radius:10px;padding:8px 9px;background:#fff;font:600 13px Manrope,sans-serif;color:#1B1740}',
    '#dx .rt-add .pl-btn{padding:8px 12px}',
    '#dx .rt-empty{color:#6B6896;font-size:13px;font-weight:600;padding:4px 2px;margin:0}',
    '#dx .rt-ctl{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:14px}',
    '#dx .rt-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:14px}',
    '#dx .rt-kpi{background:#fff;border:1px solid #E4E1F7;border-radius:16px;padding:14px 16px}',
    '#dx .rt-kpi b{display:block;font:800 30px/1.1 "Bricolage Grotesque",sans-serif;letter-spacing:-.03em}',
    '#dx .rt-kpi span{color:#6B6896;font-weight:700;font-size:12.5px}',
    '#dx .rt-kpi.r b{color:#C93A52}#dx .rt-kpi.a b{color:#B07A00}#dx .rt-kpi.v b{color:#5B3DF5}',
    '#dx .rt-rv{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px;align-items:start}',
    '#dx .rt-panel{background:#fff;border:1px solid #E4E1F7;border-radius:16px;padding:18px}',
    '#dx .rt-panel h3,#dx .rt-ai h3{font:800 18px/1.25 "Bricolage Grotesque",Manrope,sans-serif;margin:0 0 4px;color:#1B1740}',
    '#dx .rt-pr{padding:12px 0;border-top:1px solid #E4E1F7}',
    '#dx .rt-pr:first-of-type{border-top:0;padding-top:0}',
    '#dx .rt-ph{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}',
    '#dx .rt-ph b{font-size:15px;color:#1B1740}',
    '#dx .rt-ph span{color:#6B6896;font-weight:800;font-size:12.5px}',
    '#dx .rt-trk{height:16px;background:#F6F5FF;border-radius:99px;overflow:hidden;margin:7px 0}',
    '#dx .rt-trk i{display:block;height:100%;border-radius:99px;background:var(--c)}',
    '#dx .rt-strip{display:flex;gap:3px}',
    '#dx .rt-strip em{flex:1;max-width:30px;height:22px;border-radius:6px;background:#F6F5FF;font:800 10.5px/22px Manrope,sans-serif;text-align:center;color:#B2AED6;font-style:normal}',
    '#dx .rt-strip em.on{background:var(--c);color:#fff}',
    '#dx .rt-fx{display:inline-block;margin-top:8px;font-size:12px;font-weight:800;border-radius:99px;padding:3px 10px}',
    '#dx .rt-fx.bad{background:#FFE4EC;color:#C93A52}#dx .rt-fx.ok{background:#D9F6EA;color:#0B6B51}#dx .rt-fx.none{background:#FFF8E6;color:#6B4A00}',
    '#dx .rt-ag{padding:11px 0;border-top:1px solid #E4E1F7}',
    '#dx .rt-ag:first-of-type{border-top:0;padding-top:0}',
    '#dx .rt-ag p{margin:0;font-weight:700;font-size:13.5px;color:#1B1740}',
    '#dx .rt-ag small{color:#6B6896;font-weight:700;font-size:12px}',
    '#dx .rt-ag .rt-trk{height:11px;margin:6px 0 2px}',
    '#dx .rt-leg{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#6B6896;font-weight:700;margin-top:10px}',
    '#dx .rt-leg i{display:inline-block;width:11px;height:11px;border-radius:4px;margin-right:5px;vertical-align:-1px}',
    '#dx .rt-ai{margin-top:14px;background:#ECE8FF;border-radius:14px;padding:14px}',
    '#dx .rt-ai p{margin:0 0 10px;color:#4B4778;font-size:13px;font-weight:600;line-height:1.45}',
    '#dx .rt-ai .pl-pr{min-height:120px}',
    '@media (max-width:1100px){#dx .rt-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#dx .rt-rv{grid-template-columns:minmax(0,1fr)}}',
    '@media (max-width:700px){#dx .rt-grid,#dx .rt-kpis{grid-template-columns:minmax(0,1fr)}#dx .rt-r{margin-left:0}}'
  ].join("\n");
  document.head.appendChild(s);
})();

(function () {
  var rootEl = document.getElementById("dx");
  if (!rootEl) return;
  function redraw() { var b = document.getElementById("dxRtBody"); if (b) b.innerHTML = rtInnerHTML(); }
  rootEl.addEventListener("change", function (e) {
    var t = e.target, k = t.dataset && t.dataset.rtsel;
    if (!k) return;
    var R = rtState();
    if (k === "sp") R.cur = +t.value; else R.rng = t.value;
    save(); redraw();
  });
  rootEl.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || !e.target.matches("[data-rtin],[data-rtown]")) return;
    e.preventDefault();
    var btn = e.target.closest(".rt-add").querySelector("[data-rta='add']");
    if (btn) btn.click();
  });
  rootEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-rta]");
    if (!b || b.disabled) return;
    var R = rtState(), a = b.dataset.rta, I = rtIds();
    if (a === "tab") { R.tab = b.dataset.t; }
    else if (a === "prev") { var i = I.indexOf(R.cur); if (i > 0) R.cur = I[i - 1]; }
    else if (a === "next") { var j = I.indexOf(R.cur); if (j < I.length - 1) R.cur = I[j + 1]; }
    else if (a === "new") { var n = I[I.length - 1] + 1; R.sprints[n] = { well: [], wrong: [], imp: [], act: [] }; R.cur = n; }
    else if (a === "reset") { R.sprints = rtSample(); R.cur = 12; R.rng = "6"; }
    else if (a === "del") { rtSp(R.cur)[b.dataset.k].splice(+b.dataset.r, 1); }
    else if (a === "tog") { var it = rtSp(R.cur).act[+b.dataset.r]; it[2] = it[2] ? 0 : 1; }
    else if (a === "add") {
      var box = b.closest(".rt-add"), inp = box.querySelector("[data-rtin]"), v = inp.value.trim();
      if (!v) { inp.focus(); return; }
      var th = box.querySelector("[data-rtth]").value, k = b.dataset.k;
      if (k === "act") rtSp(R.cur).act.push([v, box.querySelector("[data-rtown]").value.trim(), 0, th]);
      else rtSp(R.cur)[k].push([v, th]);
    }
    else if (a === "copy") {
      var ta = document.getElementById("dxRtPrompt"), c = document.getElementById("dxRtCopied");
      if (!ta) return;
      ta.select();
      var done = function (m) { if (c) c.textContent = m; };
      try { navigator.clipboard.writeText(ta.value).then(function () { done("Copied"); }, function () { done("Select the text and copy it"); }); } catch (err) { done("Select the text and copy it"); }
      return;
    }
    save(); redraw();
  });
})();

startApp();
