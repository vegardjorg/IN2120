/* ============================================================
   IN2120 guide · figurer/fig-h2026.js
   Eksamensfigurene fra H2026, tegnet på nytt med IN.fig (API øverst i fig-felles.js).
   Kilde: UiO, IN2120 eksamen 3.12.2026 (oppgaveteksten slik den sto i Inspera).
   Regler som i fig-h2025.js: tro mot arket, ikke røp svaret, tål flere kall.
   ============================================================ */
(function () {
  "use strict";
  var IN = (window.IN = window.IN || {});
  IN.FIGURER = IN.FIGURER || {};
  var F = IN.fig;
  if (!F) return;
  var NS = "http://www.w3.org/2000/svg";
  function sv(tag, a, p) {
    var n = document.createElementNS(NS, tag);
    for (var k in a) if (a[k] != null) n.setAttribute(k, a[k]);
    if (p) p.appendChild(n);
    return n;
  }
  function T(s, x, y, t, o) {
    var n = F.tekst(s, x, y, t, o);
    if (o && o.str) n.style.fontSize = o.str + "px";
    return n;
  }

  /* ---------- H2026-9: Pyramid of Pain med seks nivåer ----------
     Arket: pyramide med seks fargede lag (rød spiss, oransje, lys gul, lys grønn, mørk grønn, blå bunn),
     et tomt svarfelt midt i hvert lag og merkelappene Tough! … Trivial til høyre. Nummerert merke i hvert lag;
     feltene står under figuren med samme nummer og merkelapp (felt 0 = toppen). */
  var NIVA = [
    ["Tough!", "#d93a3a"], ["Challenging", "#f0b429"], ["Annoying", "#f4e19a"],
    ["Simple", "#a9d18e"], ["Easy", "#5f8f3e"], ["Trivial", "#6f9bd6"]
  ];
  IN.FIGURER["H2026-9"] = function (host, oppg) {
    var W = 560, H = 330, TOP = 14, LH = 51, CX = 200, BASE = 190;
    var s = F.svg(host, { w: W, h: H, oppg: oppg, maks: 620, tittel: "Pyramid of Pain" });
    NIVA.forEach(function (n, i) {
      var y0 = TOP + i * LH, y1 = y0 + LH;
      var w0 = BASE * (y0 - TOP) / (6 * LH), w1 = BASE * (y1 - TOP) / (6 * LH);
      sv("polygon", { points: [[CX - w0, y0], [CX + w0, y0], [CX + w1, y1], [CX - w1, y1]].map(function (p) { return p.join(","); }).join(" "),
        style: "fill:" + n[1] + ";stroke:var(--color-surface-container-lowest);stroke-width:2" }, s);
      var my = y0 + LH / 2 + (i === 0 ? 10 : 0);
      sv("circle", { cx: CX, cy: my, r: 12, style: "fill:var(--color-surface-container-lowest);stroke:var(--color-primary);stroke-width:2;stroke-dasharray:3 2" }, s);
      T(s, CX, my, String(i + 1), { fet: true, str: 14 });
      sv("path", { d: "M" + (CX + w1 + 6) + " " + y1 + " H" + (W - 10), style: "stroke:var(--color-outline-variant);stroke-width:1" }, s);
      T(s, 410, y0 + LH / 2 + 2, "• " + n[0], { anker: "start", str: 24 });
    });
    var liste = document.createElement("div");
    liste.style.cssText = "display:flex;flex-direction:column;gap:.35rem;margin-top:.5rem";
    host.appendChild(liste);
    NIVA.forEach(function (n, i) { F.felt(liste, i, { etikett: (i + 1) + " " + n[0] }); });
  };

  /* ---------- H2026-20: passnøkkel-arkitektur ----------
     Samme figur som H2025-25 (fem svarfelt i samme rekkefølge: bue bruker → klient, klientboksen,
     bue tjener → klient øverst, bue klient → tjener nederst, tjenerboksen). Gjenbruker tegningen. */
  IN.FIGURER["H2026-20"] = function (host, oppg) { var f = IN.FIGURER["H2025-25"]; if (f) return f(host, oppg); };
})();
