/* ============================================================
   IN2120 guide · figurer/fig-mock2027.js
   Egne figurer til prøveeksamen 2027 (IN.fig, API øverst i fig-felles.js).
   Ikke røp svaret i figuren. Svarfelt bare i HTML (F.felt), aldri inni SVG.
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
  function merke(s, x, y, n) {
    sv("circle", { cx: x, cy: y, r: 13, style: "fill:var(--color-surface-container-lowest);stroke:var(--color-primary);stroke-width:2;stroke-dasharray:3 2" }, s);
    T(s, x, y, String(n), { fet: true, str: 14 });
  }

  /* MOCK2027-7: samme pyramide og samme seks felt som H2026-9. */
  IN.FIGURER["MOCK2027-7"] = function (host, oppg) { var f = IN.FIGURER["H2026-9"]; if (f) return f(host, oppg); };

  /* MOCK2027-13: sertifikatkjede rot → mellomliggende → server. */
  IN.FIGURER["MOCK2027-13"] = function (host, oppg) {
    var s = F.svg(host, { w: 560, h: 260, oppg: oppg, maks: 620, tittel: "Sertifikatkjede for www.fjordlaks.no" });
    var rot = F.boks(s, 20, 30, 150, 64, "Rot-CA", { rolle: "uthev", kursiv: false });
    var mel = F.boks(s, 205, 30, 150, 64, "Mellomliggende CA", { rolle: "noytral" });
    var srv = F.boks(s, 390, 30, 150, 64, "www.fjordlaks.no", { rolle: "klar", kursiv: false });
    F.pil(s, [[rot.hoyre, rot.cy], [mel.venstre, mel.cy]]);
    F.pil(s, [[mel.hoyre, mel.cy], [srv.venstre, srv.cy]]);
    T(s, 187, 18, "signerer", { kursiv: true, str: 13 });
    T(s, 372, 18, "signerer", { kursiv: true, str: 13 });
    var ts = F.boks(s, 20, 160, 220, 70, "Tillitslager i nettleser / OS", { rolle: "teller", kursiv: false });
    F.pil(s, [[rot.cx, ts.topp], [rot.cx, rot.bunn]], { stiplet: true });
    var nl = F.boks(s, 330, 160, 210, 70, "Nettleser", { rolle: "noytral" });
    F.pil(s, [[nl.cx, nl.topp], [srv.cx, srv.bunn]], { stiplet: true });
    T(s, nl.cx + 8, 128, "TLS-håndtrykk", { anker: "start", kursiv: true, str: 13 });
  };

  /* MOCK2027-14: brannmur med tre grensesnitt. */
  IN.FIGURER["MOCK2027-14"] = function (host, oppg) {
    var s = F.svg(host, { w: 600, h: 300, oppg: oppg, maks: 660, tittel: "Nettverket til Fjordlaks AS" });
    var fw = F.boks(s, 250, 115, 110, 60, "Brannmur", { rolle: "funk" });
    var inet = F.boks(s, 230, 10, 150, 52, "Internett", { rolle: "noytral" });
    var kont = F.boks(s, 10, 200, 210, 84, "Kontornett", { rolle: "klar", kursiv: false });
    var dmz = F.boks(s, 380, 200, 210, 84, "DMZ", { rolle: "uthev", kursiv: false });
    F.linje(s, [[fw.cx, fw.topp], [inet.cx, inet.bunn]]);
    F.linje(s, [[fw.venstre, fw.cy], [kont.cx, fw.cy], [kont.cx, kont.topp]]);
    F.linje(s, [[fw.hoyre, fw.cy], [dmz.cx, fw.cy], [dmz.cx, dmz.topp]]);
    T(s, fw.cx + 8, 88, "eth0", { anker: "start", str: 13 });
    T(s, kont.cx, 120, ".10.1", { str: 13 });
    T(s, dmz.cx, 120, ".20.1", { str: 13 });
    T(s, kont.cx, 268, "192.168.10.0/24", { str: 13 });
    T(s, dmz.cx, 252, "web .20.10", { str: 13 });
    T(s, dmz.cx, 272, "database .20.20", { str: 13 });
    T(s, 470, 36, "203.0.113.7 · 8.8.8.8", { str: 13 });
  };

  /* MOCK2027-20: registrering av passnøkkel, seks nummererte steg. Felt i lista under. */
  IN.FIGURER["MOCK2027-20"] = function (host, oppg) {
    var s = F.svg(host, { w: 600, h: 350, oppg: oppg, maks: 660, tittel: "Registrering av passnøkkel" });
    var xs = [90, 300, 510], navn = ["Autentikator", "Klient (nettleser)", "Tjener"];
    navn.forEach(function (n, i) {
      F.boks(s, xs[i] - 80, 8, 160, 40, n, { rolle: i === 1 ? "noytral" : "uthev", kursiv: false });
      F.linje(s, [[xs[i], 48], [xs[i], 345]], { stiplet: true });
    });
    var steg = [[2, 1, 78, 1], [1, 0, 104], [0, 0, 144, 2], [0, 0, 188, 3], [0, 0, 232, 4], [0, 1, 262], [1, 2, 290, 5], [2, 2, 322, 6]];
    steg.forEach(function (st) {
      var a = xs[st[0]], b = xs[st[1]], y = st[2];
      if (a !== b) { F.pil(s, [[a, y], [b, y]], { stiplet: !st[3] }); if (st[3]) merke(s, (a + b) / 2, y - 16, st[3]); }
      else { sv("rect", { x: a - 60, y: y - 16, width: 120, height: 32, rx: 6, style: "fill:var(--color-surface-container);stroke:var(--color-outline-variant)" }, s); merke(s, a, y, st[3]); }
    });
    var liste = document.createElement("div");
    liste.style.cssText = "display:flex;flex-direction:column;gap:.35rem;margin-top:.5rem";
    host.appendChild(liste);
    (oppg.inspera.felt || []).forEach(function (f, i) { F.felt(liste, i, { etikett: f.etikett }); });
  };

  /* MOCK2027-21: to feilratekurver mot terskel. Ikke merket med navn (det er spørsmålet). */
  IN.FIGURER["MOCK2027-21"] = function (host, oppg) {
    var s = F.svg(host, { w: 560, h: 300, oppg: oppg, maks: 600, tittel: "Feilrater mot terskel" });
    var X0 = 60, X1 = 530, Y0 = 250, Y1 = 20;
    F.pil(s, [[X0, Y0], [X1 + 10, Y0]]); F.pil(s, [[X0, Y0], [X0, Y1 - 6]]);
    T(s, X1, Y0 + 24, "Terskel (krav til likhet) →", { anker: "end", str: 14 });
    T(s, 22, (Y0 + Y1) / 2, "Feilrate", { str: 14 }).setAttribute("transform", "rotate(-90 22 " + (Y0 + Y1) / 2 + ")");
    function kurve(f, farge, strek) {
      var d = "";
      for (var i = 0; i <= 40; i++) { var t = i / 40, x = X0 + t * (X1 - X0), y = Y0 - f(t) * (Y0 - Y1); d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      sv("path", { d: d, style: "fill:none;stroke:" + farge + ";stroke-width:3" + (strek ? ";stroke-dasharray:8 5" : "") }, s);
    }
    kurve(function (t) { return 1 / (1 + Math.exp(12 * (t - 0.45))); }, "var(--color-primary)");
    kurve(function (t) { return 1 / (1 + Math.exp(-12 * (t - 0.6))); }, "var(--color-error, #b3261e)", true);
    T(s, 110, 50, "Kurve A", { anker: "start", fet: true, str: 14 });
    T(s, 420, 50, "Kurve B", { anker: "start", fet: true, str: 14 });
    var cx = X0 + 0.525 * (X1 - X0), cy = Y0 - 1 / (1 + Math.exp(12 * 0.075)) * (Y0 - Y1);
    sv("circle", { cx: cx, cy: cy, r: 6, style: "fill:none;stroke:var(--color-on-surface);stroke-width:2" }, s);
    T(s, cx + 12, cy - 14, "?", { anker: "start", fet: true, str: 16 });
  };

  /* MOCK2027-28: fire konsentriske lag. */
  IN.FIGURER["MOCK2027-28"] = function (host, oppg) {
    var s = F.svg(host, { w: 520, h: 320, oppg: oppg, maks: 560, tittel: "Fire lag rundt serverskapet" });
    var lag = [["Tomtegrense", 10, 10, 500, 300], ["Bygg", 55, 50, 410, 220], ["Serverrom", 110, 95, 300, 130], ["Skap", 190, 140, 140, 50]];
    lag.forEach(function (l, i) {
      sv("rect", { x: l[1], y: l[2], width: l[3], height: l[4], rx: 10, style: "fill:var(--color-surface-container" + (i % 2 ? "-high" : "-low") + ");stroke:var(--color-outline);stroke-width:2" + (i === 0 ? ";stroke-dasharray:10 6" : "") }, s);
      T(s, l[1] + 12, l[2] + 16, l[0], { anker: "start", fet: true, str: 14 });
    });
    T(s, 260, 175, "Server", { str: 13 });
  };

  /* MOCK2027-29: scope i casen. */
  IN.FIGURER["MOCK2027-29"] = function (host, oppg) {
    var s = F.svg(host, { w: 600, h: 230, oppg: oppg, maks: 660, tittel: "Testens omfang" });
    sv("rect", { x: 10, y: 30, width: 380, height: 150, rx: 10, style: "fill:none;stroke:var(--color-primary);stroke-width:2;stroke-dasharray:8 5" }, s);
    T(s, 22, 18, "Avtalt omfang (signert av Tor)", { anker: "start", fet: true, str: 13 });
    var w = F.boks(s, 30, 70, 150, 60, "Nettbutikk", { rolle: "klar", kursiv: false });
    var d = F.boks(s, 220, 70, 150, 60, "Database", { rolle: "klar", kursiv: false });
    var l = F.boks(s, 430, 70, 160, 60, "Lønnsleverandør", { rolle: "noytral" });
    F.pil(s, [[w.hoyre, w.cy], [d.venstre, d.cy]]);
    F.pil(s, [[d.hoyre, d.cy], [l.venstre, l.cy]], { stiplet: true });
    T(s, d.cx, 150, "cache.php ?", { kursiv: true, str: 13 });
    T(s, 105, 205, "Sigrid", { str: 13 });
    F.pil(s, [[105, 192], [105, w.bunn]]);
  };
})();
