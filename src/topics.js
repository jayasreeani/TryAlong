/* SkillHub dashboard: illustrated covers for the four main topic cards (AI, Python, 401(k), Salesforce). Same drawing style as the sub-topic covers. */
(function () {
  var css = document.createElement("style");
  css.textContent = ".tcard .tlock{left:auto;right:12px}";
  document.head.appendChild(css);
  function W(id, a, b, body) {
    return '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="m' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient><radialGradient id="g' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="b' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5eead4"/><stop offset="1" stop-color="#0d9488"/></linearGradient></defs><rect width="320" height="180" fill="url(#m' + id + ')"/>' + body + "</svg>";
  }
  function dots(c) { var s = ""; for (var i = 0; i < 8; i++) for (var j = 0; j < 5; j++) s += '<circle cx="' + (20 + i * 40) + '" cy="' + (20 + j * 36) + '" r="1.6"/>'; return '<g fill="' + c + '" opacity=".3">' + s + "</g>"; }
  var spark = function (x, y, r, f) { return '<path d="M' + x + " " + (y - r) + "Q" + x + " " + y + " " + (x + r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y + r) + "Q" + x + " " + y + " " + (x - r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y - r) + 'z" fill="' + f + '"/>'; };
  var S = {};
  S.ai = W("ai", "#6d4cff", "#241a85", dots("#fff") +
    '<circle cx="236" cy="88" r="84" fill="url(#gai)"/><circle cx="236" cy="88" r="58" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.5" stroke-dasharray="3 6"/>' +
    spark(236, 88, 40, "#fff") + spark(284, 40, 11, "#7df9ff") + spark(196, 144, 9, "#ffd166") + '<circle cx="290" cy="130" r="4" fill="#7df9ff"/><circle cx="188" cy="40" r="3" fill="#fff"/>' +
    '<rect x="26" y="30" width="162" height="120" rx="14" fill="#fff" opacity=".97"/><rect x="26" y="30" width="162" height="26" rx="14" fill="#ece8ff"/><rect x="26" y="44" width="162" height="12" fill="#ece8ff"/>' +
    '<circle cx="42" cy="43" r="4" fill="#ff6b6b"/><circle cx="56" cy="43" r="4" fill="#ffc94d"/><circle cx="70" cy="43" r="4" fill="#3ddc97"/>' +
    '<rect x="64" y="66" width="108" height="22" rx="11" fill="#e9e5ff"/><rect x="74" y="74" width="80" height="6" rx="3" fill="#8b7bff"/>' +
    '<rect x="42" y="96" width="132" height="34" rx="12" fill="#5b3df5"/><rect x="52" y="105" width="108" height="5" rx="2.5" fill="#fff" opacity=".92"/><rect x="52" y="115" width="74" height="5" rx="2.5" fill="#fff" opacity=".7"/>' +
    '<circle cx="46" cy="140" r="3" fill="#8b7bff"/><circle cx="57" cy="140" r="3" fill="#b4a8ff"/><circle cx="68" cy="140" r="3" fill="#d9d3ff"/>');
  S.python = W("py", "#2a8de0", "#142e78", dots("#fff") +
    '<circle cx="250" cy="40" r="70" fill="url(#gpy)" opacity=".6"/>' +
    '<rect x="26" y="26" width="196" height="128" rx="14" fill="#0e1838"/><rect x="26" y="26" width="196" height="24" rx="14" fill="#1a2a5c"/><rect x="26" y="40" width="196" height="10" fill="#1a2a5c"/>' +
    '<circle cx="42" cy="38" r="4" fill="#ff6b6b"/><circle cx="56" cy="38" r="4" fill="#ffc94d"/><circle cx="70" cy="38" r="4" fill="#3ddc97"/>' +
    '<g font-family="Menlo,Consolas,monospace" font-size="11"><text x="40" y="72" fill="#6b7aa8">1</text><text x="40" y="90" fill="#6b7aa8">2</text><text x="40" y="108" fill="#6b7aa8">3</text><text x="40" y="126" fill="#6b7aa8">4</text>' +
    '<text x="58" y="72"><tspan fill="#ff7ab6">def </tspan><tspan fill="#7df9ff">learn</tspan><tspan fill="#fff">():</tspan></text>' +
    '<text x="72" y="90"><tspan fill="#ffd166">skill</tspan><tspan fill="#fff"> = </tspan><tspan fill="#86efac">"Python"</tspan></text>' +
    '<text x="72" y="108"><tspan fill="#ff7ab6">for </tspan><tspan fill="#fff">i </tspan><tspan fill="#ff7ab6">in </tspan><tspan fill="#7df9ff">range</tspan><tspan fill="#fff">(3):</tspan></text>' +
    '<text x="86" y="126"><tspan fill="#7df9ff">print</tspan><tspan fill="#fff">(skill)</tspan></text></g>' +
    '<rect x="200" y="98" width="100" height="56" rx="12" fill="#070d24" stroke="#fff" stroke-opacity=".35"/><g font-family="Menlo,Consolas,monospace" font-size="10.5"><text x="210" y="117" fill="#86efac">&gt;&gt;&gt; run</text><text x="210" y="132" fill="#fff">Python</text><text x="210" y="146" fill="#fff">Python</text></g>' +
    '<circle cx="256" cy="66" r="17" fill="#ffd166"/><path d="M250 57l14 9-14 9z" fill="#142e78"/>' + spark(296, 98, 7, "#fff"));
  S.k401 = W("k4", "#10a58f", "#0a403f", dots("#fff") +
    '<circle cx="90" cy="60" r="80" fill="url(#gk4)" opacity=".5"/>' +
    '<rect x="26" y="26" width="186" height="128" rx="14" fill="#fff" opacity=".97"/><rect x="40" y="38" width="62" height="18" rx="9" fill="#d9f5ef"/><text x="71" y="51" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="11" font-weight="800" fill="#0b6b5d">401(k)</text>' +
    '<g fill="url(#bk4)"><rect x="42" y="114" width="20" height="24" rx="4"/><rect x="70" y="102" width="20" height="36" rx="4"/><rect x="98" y="92" width="20" height="46" rx="4"/><rect x="126" y="78" width="20" height="60" rx="4"/><rect x="154" y="62" width="20" height="76" rx="4"/></g>' +
    '<path d="M44 106L80 92L108 82L138 66L172 50" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="172" cy="50" r="6" fill="#f59e0b"/><circle cx="172" cy="50" r="2.5" fill="#fff"/>' +
    '<g><ellipse cx="258" cy="140" rx="34" ry="11" fill="#b45309"/><ellipse cx="258" cy="132" rx="34" ry="11" fill="#fbbf24"/><ellipse cx="258" cy="124" rx="34" ry="11" fill="#b45309"/><ellipse cx="258" cy="116" rx="34" ry="11" fill="#fbbf24"/><ellipse cx="258" cy="108" rx="34" ry="11" fill="#fde68a"/></g>' +
    '<circle cx="252" cy="62" r="16" fill="#fbbf24"/><circle cx="252" cy="62" r="10.5" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><text x="252" y="67" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="800" fill="#fff">$</text>' + spark(228, 40, 7, "#fff"));
  S.salesforce = W("sf", "#27b4f2", "#0a4c9a", dots("#fff") +
    '<circle cx="160" cy="80" r="90" fill="url(#gsf)" opacity=".55"/>' +
    '<g fill="#fff" opacity=".97"><rect x="62" y="84" width="196" height="62" rx="31"/><circle cx="116" cy="86" r="34"/><circle cx="170" cy="66" r="44"/><circle cx="224" cy="88" r="30"/></g>' +
    '<g><rect x="108" y="98" width="20" height="30" rx="4" fill="#27b4f2"/><rect x="136" y="84" width="20" height="44" rx="4" fill="#0a68c9"/><rect x="164" y="92" width="20" height="36" rx="4" fill="#7dd3fc"/><rect x="192" y="72" width="20" height="56" rx="4" fill="#0a4c9a"/></g>' +
    '<rect x="224" y="108" width="74" height="46" rx="12" fill="#fff" stroke="#bfe6fb"/><circle cx="242" cy="124" r="8" fill="#27b4f2"/><rect x="256" y="119" width="32" height="5" rx="2.5" fill="#0a4c9a"/><rect x="256" y="128" width="22" height="5" rx="2.5" fill="#9bd4f5"/><rect x="234" y="140" width="54" height="5" rx="2.5" fill="#d6eefb"/>' +
    '<circle cx="48" cy="52" r="17" fill="#34d399"/><path d="M40 52l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' + spark(280, 44, 10, "#fff") + '<circle cx="40" cy="132" r="4" fill="#ffd166"/>');
  function enhance() {
    document.querySelectorAll(".tcard").forEach(function (c) {
      var cov = c.querySelector(".tcov"); if (!cov || cov.getAttribute("data-m")) return;
      var id = c.getAttribute("data-course"); if (!S[id]) return;
      var old = cov.querySelector(":scope > svg"); if (old) old.remove();
      cov.insertAdjacentHTML("afterbegin", S[id]); cov.setAttribute("data-m", "1");
    });
  }
  var main = document.getElementById("main");
  if (main) new MutationObserver(enhance).observe(main, { childList: true, subtree: true });
  enhance();
})();
