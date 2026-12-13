/* SkillHub welcome video: a stand-alone introduction anyone can watch right after signing in.
   File: videos bucket, welcome/intro.mp4. Plays automatically once every time someone signs in, and always available from the "Intro" button in the top bar. Admins can upload / replace it. */
(function () {
  var PATH = "welcome/intro.mp4", KEY = "sh-welcome-seen";
  var css = document.createElement("style");
  css.textContent = `
#shWel{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(6,8,26,.78);backdrop-filter:blur(6px);padding:20px}
#shWel.on{display:flex}
#shWel .wbox{position:relative;width:min(960px,100%);background:var(--panel,#fff);border:1px solid var(--edge,#dce1f0);border-radius:22px;padding:18px 18px 16px;box-shadow:0 30px 80px rgba(0,0,0,.5)}
#shWel .wt{font:700 20px "Space Grotesk",Inter,sans-serif;margin:2px 44px 12px 4px;color:var(--ink,#141a33)}
#shWel video{width:100%;aspect-ratio:16/9;border-radius:14px;background:#000;display:block}
#shWel .wx{position:absolute;right:14px;top:12px;width:34px;height:34px;border-radius:50%;border:0;background:var(--panel2,#edf0f9);color:var(--ink,#141a33);font-size:20px;line-height:1;cursor:pointer}
#shWel .wf{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:12px}
#shWel .wf small{color:var(--muted,#566080)}
#shWel .wmsg{font-size:13px;color:var(--muted,#566080)}
#shTop .tl.intro{font-weight:700}`;
  document.head.appendChild(css);

  var U = null, checked = false, loading = false, box = null;
  var seen = function () { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
  var mark = function () { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} };
  try { if (sb.auth && sb.auth.onAuthStateChange) sb.auth.onAuthStateChange(function (ev) { if (ev === "SIGNED_OUT") { try { sessionStorage.removeItem(KEY); } catch (e) {} autoDone = false; U = null; checked = false; if (box) box.classList.remove("on"); } }); } catch (e) {}
  function fetchUrl() {
    return sb.storage.from("videos").createSignedUrl(PATH, 6 * 3600).then(function (r) { return (r && r.data && r.data.signedUrl) || null; }, function () { return null; });
  }
  function build() {
    if (box) return box;
    box = document.createElement("div"); box.id = "shWel";
    box.innerHTML = '<div class="wbox" role="dialog" aria-modal="true" aria-label="Welcome to SkillHub"><button class="wx" aria-label="Close">×</button><div class="wt">Welcome to SkillHub</div><video controls playsinline preload="metadata"></video><div class="wf"><span class="wmsg"></span><span class="adm"></span><button class="btn" id="wGo">Get started</button></div></div>';
    document.body.appendChild(box);
    var close = function () { box.classList.remove("on"); var v = box.querySelector("video"); try { v.pause(); } catch (e) {} mark(); };
    box.querySelector(".wx").onclick = close; box.querySelector("#wGo").onclick = close;
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("on")) close(); });
    box.querySelector("video").addEventListener("ended", mark);
    return box;
  }
  function pickFile(cb) {
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = "video/mp4,video/webm,.mp4,.webm";
    inp.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    document.body.appendChild(inp);
    inp.onchange = function () { var f = inp.files && inp.files[0]; setTimeout(function () { inp.remove(); }, 60000); if (f) cb(f); };
    inp.click();
  }
  function upload(file, msgEl) {
    if (msgEl) msgEl.textContent = "Uploading… please keep this page open";
    var note = document.createElement("div");
    note.style.cssText = "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:80;background:#141a33;color:#fff;padding:12px 18px;border-radius:12px;font:600 14px Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)";
    note.textContent = "Uploading " + file.name + " (" + Math.round(file.size / 1048576) + " MB)… keep this page open";
    document.body.appendChild(note);
    var done = function (t, ms) { note.textContent = t; setTimeout(function () { note.remove(); }, ms || 4000); };
    sb.storage.from("videos").upload(PATH, file, { upsert: true, contentType: file.type || "video/mp4", cacheControl: "3600" }).then(function (r) {
      if (r && r.error) { done("Upload failed: " + r.error.message, 9000); if (msgEl) msgEl.textContent = "Upload failed: " + r.error.message; return; }
      done("Welcome video uploaded ✓", 3000); if (msgEl) msgEl.textContent = "Uploaded.";
      checked = false; loading = false; U = null; try { sessionStorage.removeItem(KEY); } catch (e) {} autoDone = false; init(true);
    }, function (e) { done("Upload failed: " + (e && e.message || e), 9000); if (msgEl) msgEl.textContent = "Upload failed: " + (e && e.message || e); });
  }
  function openModal() {
    if (!U) return;
    build(); var v = box.querySelector("video"), adm = box.querySelector(".adm"), msg = box.querySelector(".wmsg");
    if (v.getAttribute("data-src") !== U) { v.setAttribute("data-src", U); v.src = U; }
    adm.innerHTML = ""; msg.textContent = "";
    if (typeof isAdmin === "function" && isAdmin()) { var b = document.createElement("button"); b.className = "btn alt"; b.textContent = "Replace video"; b.onclick = function () { pickFile(function (f) { upload(f, msg); }); }; adm.appendChild(b); }
    box.classList.add("on");
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function topBtn() {
    var tb = document.getElementById("shTop"); if (!tb) return;
    var ex = tb.querySelector(".tl.intro"), admin = typeof isAdmin === "function" && isAdmin();
    var label = U ? "▶ Intro" : (admin ? "Add intro video" : "");
    if (!label) { if (ex) ex.remove(); return; }
    if (!ex) { ex = document.createElement("button"); ex.className = "tl intro"; var plan = tb.querySelector('[data-act="plan"]'); tb.insertBefore(ex, plan || tb.querySelector(".tgs") || null); }
    if (ex.textContent !== label) ex.textContent = label;
    ex.onclick = function () { if (U) openModal(); else pickFile(function (f) { upload(f, null); }); };
  }
  function init(force) {
    if (loading || (checked && !force) || !ME.email) return; loading = true;
    fetchUrl().then(function (u) {
      U = u; checked = true; loading = false; topBtn();
      auto();
    });
  }
  var autoDone = false;
  function auto() {
    if (autoDone || !U || seen()) return;
    var a = document.getElementById("app");
    if (a && a.classList.contains("home")) { autoDone = true; setTimeout(function () { if (!seen()) openModal(); }, 700); }
  }
  new MutationObserver(function () { init(); topBtn(); auto(); }).observe(document.body, { childList: true, subtree: true });
  init();
})();
