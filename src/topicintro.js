/* SkillHub topic intro videos: clicking a topic card (e.g. 401(k)) first plays that topic's introduction, then opens the topic.
   Files: videos bucket, intros/<topic>.mp4 (topic = data-course id: ai, python, k401, salesforce). Everyone signed in can watch them, even without access to the topic.
   Admins get a "+ Intro video" chip on a card that has none, and "Replace video" in the pop-up. */
(function () {
  var TITLE = { ai: "AI", python: "Python", k401: "401(k)", salesforce: "Salesforce" };
  var css = document.createElement("style");
  css.textContent = `
#shIntro{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(6,8,26,.78);backdrop-filter:blur(6px);padding:20px}
#shIntro.on{display:flex}
#shIntro .wbox{position:relative;width:min(960px,100%);background:var(--panel,#fff);border:1px solid var(--edge,#dce1f0);border-radius:22px;padding:18px 18px 16px;box-shadow:0 30px 80px rgba(0,0,0,.5)}
#shIntro .wt{font:700 20px "Space Grotesk",Inter,sans-serif;margin:2px 44px 12px 4px;color:var(--ink,#141a33)}
#shIntro video{width:100%;aspect-ratio:16/9;border-radius:14px;background:#000;display:block}
#shIntro .wx{position:absolute;right:14px;top:12px;width:34px;height:34px;border-radius:50%;border:0;background:var(--panel2,#edf0f9);color:var(--ink,#141a33);font-size:20px;line-height:1;cursor:pointer}
#shIntro .wf{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:12px}
#shIntro .wmsg{font-size:13px;color:var(--muted,#566080)}
.tcard .tintro{position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:rgba(10,14,40,.72);color:#fff;font:700 12px Inter,sans-serif;cursor:pointer;backdrop-filter:blur(4px)}
.tcard .tplay{position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.92);color:#141a33;font:700 12px Inter,sans-serif;display:flex;align-items:center;gap:6px}`;
  document.head.appendChild(css);

  var URLS = {}, PENDING = {}, box = null, bypass = false;
  var seenKey = function (id) { return "sh-intro-seen-" + id; };
  var seen = function (id) { try { return sessionStorage.getItem(seenKey(id)) === "1"; } catch (e) { return false; } };
  var mark = function (id) { try { sessionStorage.setItem(seenKey(id), "1"); } catch (e) {} };
  var path = function (id) { return "intros/" + id + ".mp4"; };
  var admin = function () { return typeof isAdmin === "function" && isAdmin(); };

  function load(id) {
    if (id in URLS || PENDING[id] || !ME || !ME.email) return;
    PENDING[id] = true;
    sb.storage.from("videos").createSignedUrl(path(id), 6 * 3600).then(function (r) { return (r && r.data && r.data.signedUrl) || null; }, function () { return null; })
      .then(function (u) { URLS[id] = u; delete PENDING[id]; decorate(); });
  }
  function pickFile(cb) {
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = "video/mp4,video/webm,.mp4,.webm";
    inp.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0"; document.body.appendChild(inp);
    inp.onchange = function () { var f = inp.files && inp.files[0]; setTimeout(function () { inp.remove(); }, 60000); if (f) cb(f); };
    inp.click();
  }
  function upload(id, file, msgEl) {
    if (msgEl) msgEl.textContent = "Uploading… please keep this page open";
    var note = document.createElement("div");
    note.style.cssText = "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:80;background:#141a33;color:#fff;padding:12px 18px;border-radius:12px;font:600 14px Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)";
    note.textContent = "Uploading " + file.name + " (" + Math.round(file.size / 1048576) + " MB)… keep this page open";
    document.body.appendChild(note);
    var done = function (t, ms) { note.textContent = t; setTimeout(function () { note.remove(); }, ms || 4000); };
    sb.storage.from("videos").upload(path(id), file, { upsert: true, contentType: file.type || "video/mp4", cacheControl: "3600" }).then(function (r) {
      if (r && r.error) { done("Upload failed: " + r.error.message, 9000); if (msgEl) msgEl.textContent = "Upload failed: " + r.error.message; return; }
      done((TITLE[id] || id) + " intro uploaded ✓", 3000); if (msgEl) msgEl.textContent = "Uploaded.";
      delete URLS[id]; load(id);
    }, function (e) { done("Upload failed: " + (e && e.message || e), 9000); });
  }
  function decorate() {
    document.querySelectorAll(".tcard[data-course]").forEach(function (c) {
      var id = c.getAttribute("data-course"), cov = c.querySelector(".tcov"); if (!cov) return;
      load(id);
      var chip = cov.querySelector(".tintro"), play = cov.querySelector(".tplay");
      if (URLS[id]) {
        if (chip) chip.remove();
        if (!play) { play = document.createElement("span"); play.className = "tplay"; play.textContent = "▶ Watch intro"; cov.appendChild(play); }
      } else {
        if (play) play.remove();
        if (admin() && id in URLS && !chip) {
          chip = document.createElement("span"); chip.className = "tintro"; chip.setAttribute("role", "button"); chip.textContent = "+ Intro video";
          chip.onclick = function (e) { e.stopPropagation(); e.preventDefault(); pickFile(function (f) { upload(id, f, null); }); };
          cov.appendChild(chip);
        }
      }
    });
  }
  function build() {
    if (box) return box;
    box = document.createElement("div"); box.id = "shIntro";
    box.innerHTML = '<div class="wbox" role="dialog" aria-modal="true"><button class="wx" aria-label="Close">×</button><div class="wt"></div><video controls playsinline preload="metadata"></video><div class="wf"><span class="wmsg"></span><span class="adm"></span><button class="btn" id="iGo">Continue</button></div></div>';
    document.body.appendChild(box);
    box.querySelector(".wx").onclick = function () { closeIt(false); };
    box.querySelector("#iGo").onclick = function () { closeIt(true); };
    box.addEventListener("click", function (e) { if (e.target === box) closeIt(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("on")) closeIt(false); });
    return box;
  }
  var cur = null, curCard = null;
  function closeIt(go) {
    box.classList.remove("on"); try { box.querySelector("video").pause(); } catch (e) {}
    if (cur) mark(cur);
    var card = curCard, id = cur; cur = null; curCard = null;
    if (go && card && document.body.contains(card)) { bypass = true; card.click(); bypass = false; }
  }
  function show(id, card) {
    build(); cur = id; curCard = card;
    var v = box.querySelector("video"), u = URLS[id];
    box.querySelector(".wt").textContent = (TITLE[id] || id) + " · Introduction";
    if (v.getAttribute("data-src") !== u) { v.setAttribute("data-src", u); v.src = u; }
    var adm = box.querySelector(".adm"), msg = box.querySelector(".wmsg"); adm.innerHTML = ""; msg.textContent = "";
    var locked = card && card.classList.contains("lk");
    box.querySelector("#iGo").textContent = locked ? "Close" : "Open " + (TITLE[id] || "topic");
    if (locked) msg.textContent = "You don't have access to this topic yet. Ask your course admin to unlock it.";
    if (admin()) { var b = document.createElement("button"); b.className = "btn alt"; b.textContent = "Replace video"; b.onclick = function () { pickFile(function (f) { upload(id, f, msg); }); }; adm.appendChild(b); }
    box.classList.add("on");
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  /* Capture phase: runs before the app's own card handler. */
  document.addEventListener("click", function (e) {
    if (bypass) return;
    var card = e.target.closest && e.target.closest(".tcard[data-course]"); if (!card) return;
    if (e.target.closest && e.target.closest(".tintro")) return;
    var id = card.getAttribute("data-course"); if (!URLS[id]) return;
    if (seen(id) && !(e.target.closest && e.target.closest(".tplay"))) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    show(id, card);
  }, true);
  function box_open() { return box && box.classList.contains("on"); }
  new MutationObserver(function () { decorate(); }).observe(document.body, { childList: true, subtree: true });
  decorate();
})();
