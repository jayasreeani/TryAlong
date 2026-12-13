/* Try Along brand layer. Loaded last by app.js. Renames SkillHub strings, logo, favicon, title and tagline at runtime so the older scripts stay untouched. */
(function () {
  var NAME = `Try Along`, TAG = `Real problems. Real AI. Try along.`, OLDTAG = `Short lessons. Real skills. Better work.`;
  var MARK = `<svg viewBox='0 0 24 24' width='62%' height='62%' fill='none' stroke='currentColor' stroke-width='2.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M4 7h12M10 7v13'/><path d='M15 3.5 19.5 7 15 10.5'/></svg>`;
  var SIDE = `data:image/svg+xml,` + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#0a0e1f' stroke-width='2.8' stroke-linecap='round' stroke-linejoin='round'><path d='M4 7h12M10 7v13'/><path d='M15 3.5 19.5 7 15 10.5'/></svg>`);
  var FAV = `data:image/svg+xml,` + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#8b7bff'/><stop offset='1' stop-color='#38d9f5'/></linearGradient></defs><rect width='64' height='64' rx='14' fill='url(#g)'/><g fill='none' stroke='#0a0e1f' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'><path d='M15 24h26M28 24v26'/><path d='M36 14l10 10-10 10'/></g></svg>`);

  var st = document.createElement(`style`);
  st.textContent = `.brand b::before{content:'Try Along'!important}.logo::after{content:''!important;display:block;width:62%;height:62%;background:url('` + SIDE + `') center/contain no-repeat}.lbrand i svg,#shTop .tb .lg svg{display:block}`;
  document.head.appendChild(st);
  var fav = document.querySelector(`link[rel=icon]`);
  if (fav) fav.href = FAV;

  var old = document.querySelector(`title`);
  if (old && old.parentNode) {
    var nt = document.createElement(`title`);
    nt.textContent = old.textContent;
    old.parentNode.replaceChild(nt, old);
    var fixT = function () {
      var v = nt.textContent;
      if (!/Try Along$/.test(v)) {
        var n = v.replace(/ *[·–-] *(Course|SkillHub)$/, ``);
        n = (n ? n + ` · ` : ``) + NAME;
        if (n !== v) nt.textContent = n;
      }
    };
    new MutationObserver(fixT).observe(nt, { childList: true, characterData: true, subtree: true });
    fixT();
  }

  function fixText(t) {
    var v = t.nodeValue;
    if (v && (v.indexOf(`SkillHub`) > -1 || v.indexOf(OLDTAG) > -1)) t.nodeValue = v.split(`SkillHub`).join(NAME).split(OLDTAG).join(TAG);
  }
  function fixNode(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p !== `SCRIPT` && p !== `STYLE`) list.push(n);
    }
    list.forEach(fixText);
    root.querySelectorAll(`[aria-label*=SkillHub],[title*=SkillHub]`).forEach(function (e) {
      [`aria-label`, `title`].forEach(function (a) { var x = e.getAttribute(a); if (x && x.indexOf(`SkillHub`) > -1) e.setAttribute(a, x.split(`SkillHub`).join(NAME)); });
    });
  }
  function marks() {
    document.querySelectorAll(`.lbrand i, #shTop .tb .lg`).forEach(function (i) { if (!i.querySelector(`svg`)) i.innerHTML = MARK; });
  }
  fixNode(document.body);
  marks();
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === `characterData`) fixNode(m.target);
      else m.addedNodes.forEach(fixNode);
    });
    marks();
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
})();
