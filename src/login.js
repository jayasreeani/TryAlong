/* SkillHub sign-in page: split layout with brand panel. Enhances the #gate sign-in card without touching app-core.js. */
(function () {
  var css = document.createElement("style");
  css.textContent = `
#gate.login{display:grid;grid-template-columns:1.1fr 1fr;padding:0;place-items:stretch;min-height:100vh}
#gate.login .lhero{position:relative;overflow:hidden;color:#fff;padding:clamp(28px,5vw,64px);display:flex;flex-direction:column;justify-content:space-between;gap:28px;background:radial-gradient(ellipse at 15% 0%,#7a5cff 0,transparent 55%),radial-gradient(ellipse at 100% 100%,#18a8e8 0,transparent 55%),linear-gradient(135deg,#2a1d8f,#0f1650)}
#gate.login .lhero::before{content:"";position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.22) 1px,transparent 1.6px) 0 0/26px 26px;opacity:.5;pointer-events:none}
#gate.login .lhero>*{position:relative}
.lbrand{display:flex;align-items:center;gap:12px;font:700 24px "Space Grotesk",Inter,sans-serif;letter-spacing:-.01em}
.lbrand i{width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#fff,#cfd8ff);color:#2a1d8f;display:grid;place-items:center;font:800 22px "Space Grotesk",sans-serif;font-style:normal}
.lhero h2{font:700 clamp(30px,3.6vw,50px)/1.08 "Space Grotesk",Inter,sans-serif;letter-spacing:-.025em;margin:0 0 14px;max-width:520px;color:#fff}
.lhero p{margin:0;color:rgba(255,255,255,.82);font-size:17px;max-width:460px;line-height:1.55}
.lgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;max-width:460px}
.lgrid div{border-radius:16px;overflow:hidden;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(6px)}
.lgrid .c{display:block;position:relative;aspect-ratio:16/8}.lgrid .c svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.lgrid b{display:block;padding:8px 12px;font-size:13px;font-weight:700}
#gate.login .card{align-self:center;justify-self:center;width:min(430px,calc(100% - 40px));background:transparent;border:0;box-shadow:none;padding:24px 0}
#gate.login .card .brand{display:none}
#gate.login .card h1{font:700 34px "Space Grotesk",Inter,sans-serif;letter-spacing:-.02em;margin:0 0 6px}
#gate.login .card .hint:first-of-type{font-size:15px;margin:0 0 18px}
#gate.login .field input{padding:13px 14px;border-radius:12px;font-size:15px;background:var(--panel);border:1.5px solid var(--edge)}
#gate.login .field input:focus{border-color:var(--violet);outline:3px solid rgba(91,61,245,.18)}
#gate.login #lb{padding:14px 20px;font-size:16px;margin-top:6px}
.lnote{margin:18px 0 0;text-align:center;font-size:14px}
@media (max-width:860px){#gate.login{grid-template-columns:1fr}#gate.login .lhero{padding:26px 22px;gap:18px}.lgrid{display:none}.lhero h2{font-size:28px}#gate.login .card{padding:28px 0 40px}}`;
  document.head.appendChild(css);

  function enhance() {
    var g = document.getElementById("gate"); if (!g) return;
    var form = g.querySelector("#lf");
    if (!form) { g.classList.remove("login"); return; }
    if (g.classList.contains("login")) return;
    g.classList.add("login");
    var T = [["ai", "AI"], ["python", "Python"], ["k401", "401(k)"], ["salesforce", "Salesforce"]];
    var sc = function (id) { return window.SH_SCENE ? window.SH_SCENE(id) : ""; };
    var hero = document.createElement("div"); hero.className = "lhero";
    hero.innerHTML = '<div class="lbrand"><i>S</i>SkillHub</div><div><h2>Short lessons. Real skills. Better work.</h2><p>Learn AI, Python, 401(k) and Salesforce with short video lessons, quizzes and tasks, at your own pace.</p></div><div class="lgrid">' + T.map(function (t) { return '<div><span class="c">' + sc(t[0]) + '</span><b>' + t[1] + "</b></div>"; }).join("") + "</div>";
    g.insertBefore(hero, g.firstChild);
    var h1 = g.querySelector(".card h1"); if (h1) h1.textContent = "Welcome to SkillHub";
    var hint = g.querySelector(".card .hint"); if (hint) hint.style.display = "none";
    var last = g.querySelector(".card > p.hint:last-child");
    if (last) { last.className = "lnote"; last.textContent = "Forgot your password? Contact your course admin."; }
  }
  new MutationObserver(enhance).observe(document.getElementById("gate") || document.body, { childList: true, subtree: false });
  enhance();
})();
