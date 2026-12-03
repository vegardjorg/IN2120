/* ============================================================
   IN2120 guide · viz-iptables.js
   iptables-trener: lim inn eller rediger kommandoer, velg en pakke, gjett, og se den gå
   gjennom riktig kjede regel for regel. Klassisk script, lastes etter core.js.

   Dekker fellene fra H2026 oppgave 14 som fw.js ikke tar: -I KJEDE n (sett inn), ! foran et valg,
   portnavn (ssh, https, microsoft-ds …), -m conntrack/state (treffer aldri en ny tilkobling),
   REJECT og valg av kjede (INPUT/OUTPUT/FORWARD ut fra brannmurens egne adresser).

   IN.ipt.parse(tekst) → { kjeder: { INPUT: [regel], … }, policy: { … }, feil: [tekst] }
   IN.ipt.kjede(pakke, fwIps) → "INPUT" | "OUTPUT" | "FORWARD"
   IN.ipt.kjor(tekst, pakke, fwIps) → { kjede, spor: [{ regel, treff, grunn }], dom, regel }
   IN.iptTrener(host, { forvalg: [{ navn, fw: [ip], tekst, pakker: [{ s, d, p, port, navn }] }] })
   ============================================================ */
(function () {
  "use strict";
  var IN = (window.IN = window.IN || {});
  var P = (IN.ipt = IN.ipt || {});

  var PORTNAVN = {
    ftp: 21, ssh: 22, telnet: 23, smtp: 25, domain: 53, http: 80, www: 80, pop3: 110, ntp: 123,
    imap: 143, snmp: 161, https: 443, "microsoft-ds": 445, imaps: 993, mysql: 3306,
    "ms-wbt-server": 3389, postgresql: 5432
  };
  var TJENESTE = { 21: "FTP", 22: "SSH", 23: "Telnet", 25: "SMTP", 53: "DNS", 80: "HTTP", 110: "POP3",
    123: "NTP", 143: "IMAP", 161: "SNMP", 443: "HTTPS", 445: "SMB", 993: "IMAPS", 3306: "MySQL",
    3389: "RDP", 5432: "PostgreSQL" };
  P.PORTNAVN = PORTNAVN;

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function norm(t) { return String(t).replace(/[‐-―−]/g, "-").replace(/^-{2,}/, "--"); }
  function port(v) {
    if (v == null) return null;
    var s = String(v).toLowerCase();
    if (/^\d+$/.test(s)) return +s;
    if (/^\d+:\d+$/.test(s)) return s;
    return PORTNAVN.hasOwnProperty(s) ? PORTNAVN[s] : s;
  }
  function ipInt(ip) {
    var p = String(ip).split(".");
    if (p.length !== 4) return null;
    var n = 0;
    for (var i = 0; i < 4; i++) { if (!/^\d{1,3}$/.test(p[i]) || +p[i] > 255) return null; n = n * 256 + (+p[i]); }
    return n;
  }
  function iNett(nett, ip) {
    var d = String(nett).split("/"), a = ipInt(d[0]), b = ipInt(ip), bits = d[1] == null ? 32 : +d[1];
    if (a == null || b == null) return String(nett) === String(ip);
    if (bits <= 0) return true;
    var div = Math.pow(2, 32 - bits);
    return Math.floor(a / div) === Math.floor(b / div);
  }
  function portTreff(rv, pv) {
    if (pv == null) return false;
    var m = String(rv).match(/^(\d+):(\d+)$/);
    if (m) return +pv >= +m[1] && +pv <= +m[2];
    return String(rv) === String(pv);
  }
  P.port = port; P.iNett = iNett;

  /* ---------- Tolking ---------- */
  P.parse = function (tekst) {
    var kjeder = { INPUT: [], OUTPUT: [], FORWARD: [] }, policy = { INPUT: "ACCEPT", OUTPUT: "ACCEPT", FORWARD: "ACCEPT" }, feil = [];
    var linjeNr = 0;
    String(tekst || "").split(/\r?\n/).forEach(function (linje) {
      linjeNr++;
      var l = norm(linje.replace(/#.*$/, "")).trim();
      if (!l) return;
      l = l.replace(/^\d+[.)]?\s+(?=iptables\b)/, "").replace(/^sudo\s+/, "");
      if (!/^iptables\b/.test(l)) { feil.push("Linje " + linjeNr + " starter ikke med iptables og er hoppet over."); return; }
      var t = l.split(/\s+/).slice(1).map(norm);
      var r = { raw: linje.trim(), linje: linjeNr, ikke: {} }, op = null, kjede = null, pos = null, neg = false;
      for (var k = 0; k < t.length; k++) {
        var f = t[k], v = t[k + 1];
        if (f === "!") { neg = true; continue; }
        if (f === "-P" || f === "--policy") {
          var kj = String(v || "").toUpperCase(), mal = String(t[k + 2] || "").toUpperCase();
          if (policy.hasOwnProperty(kj)) policy[kj] = mal; else feil.push("Linje " + linjeNr + ": ukjent kjede " + esc(v) + ".");
          return;
        }
        if (f === "-A" || f === "--append") { op = "A"; kjede = String(v || "").toUpperCase(); k++; }
        else if (f === "-I" || f === "--insert") {
          op = "I"; kjede = String(v || "").toUpperCase(); k++;
          if (/^\d+$/.test(t[k + 1] || "")) { pos = +t[k + 1]; k++; } else pos = 1;
        }
        else if (f === "-s" || f === "--source") { r.s = v; r.ikke.s = neg; k++; }
        else if (f === "-d" || f === "--destination") { r.d = v; r.ikke.d = neg; k++; }
        else if (f === "-p" || f === "--protocol") { r.p = String(v || "").toLowerCase(); r.ikke.p = neg; k++; }
        else if (f === "--dport" || f === "--destination-port") { r.dport = port(v); r.dportTekst = v; r.ikke.dport = neg; k++; }
        else if (f === "--sport" || f === "--source-port") { r.sport = port(v); k++; }
        else if (f === "-i" || f === "--in-interface") { r.inn = v; r.ikke.inn = neg; k++; }
        else if (f === "-o" || f === "--out-interface") { r.ut = v; k++; }
        else if (f === "-m" || f === "--match") { k++; }
        else if (f === "--ctstate" || f === "--state") { r.state = String(v || "").toUpperCase().split(","); r.ikke.state = neg; k++; }
        else if (f === "-j" || f === "--jump") { r.j = String(v || "").toUpperCase(); k++; }
        else (r.ukjent = r.ukjent || []).push(f);
        neg = false;
      }
      if (!kjede || !kjeder.hasOwnProperty(kjede)) { feil.push("Linje " + linjeNr + ": mangler -A eller -I med INPUT, OUTPUT eller FORWARD."); return; }
      if (r.dport != null && !r.p) feil.push("Linje " + linjeNr + ": --dport uten -p tcp/udp. Ekte iptables avviser regelen; treneren tar den med.");
      if (typeof r.dport === "string" && !/^\d+:\d+$/.test(r.dport)) feil.push("Linje " + linjeNr + ": kjenner ikke portnavnet «" + esc(r.dport) + "».");
      r.kjede = kjede; r.op = op;
      var liste = kjeder[kjede];
      if (op === "I") { r.innsatt = pos; liste.splice(Math.min(Math.max(pos - 1, 0), liste.length), 0, r); }
      else liste.push(r);
    });
    return { kjeder: kjeder, policy: policy, feil: feil };
  };

  P.kjede = function (pk, fwIps) {
    fwIps = fwIps || [];
    if (fwIps.indexOf(pk.d) >= 0) return "INPUT";
    if (fwIps.indexOf(pk.s) >= 0) return "OUTPUT";
    return "FORWARD";
  };

  /* Sjekk én regel mot én pakke. Returnerer null ved treff, ellers grunnen (html). */
  function sjekk(r, pk) {
    function snu(ok, k) { return r.ikke[k] ? !ok : ok; }
    if (r.inn != null) {
      var lo = String(r.inn) === "lo";
      if (snu(!lo, "inn") === false) return "<span class=\"mono\">-i " + esc(r.inn) + "</span>: pakken kommer ikke inn på loopback";
    }
    if (r.state) {
      var ny = r.state.indexOf("NEW") >= 0;
      if (!snu(ny, "state")) return "<span class=\"mono\">" + esc(r.state.join(",")) + "</span>: gjelder svar i en tilkobling som finnes fra før, ikke en ny tilkobling";
    }
    if (r.p != null && r.p !== "all" && !snu(r.p === pk.p, "p")) return "protokoll: regelen har " + (r.ikke.p ? "! " : "") + "<b>" + esc(r.p) + "</b>, pakken er <b>" + esc(pk.p) + "</b>";
    if (r.s != null && !snu(iNett(r.s, pk.s), "s")) return "kilde: " + esc(pk.s) + (iNett(r.s, pk.s) ? " er i " : " er ikke i ") + (r.ikke.s ? "<b>! </b>" : "") + esc(r.s);
    if (r.d != null && !snu(iNett(r.d, pk.d), "d")) return "mål: " + esc(pk.d) + (iNett(r.d, pk.d) ? " er i " : " er ikke i ") + (r.ikke.d ? "<b>! </b>" : "") + esc(r.d);
    if (r.dport != null && !snu(portTreff(r.dport, pk.port), "dport")) return "målport: regelen har " + esc(r.dportTekst) + (typeof r.dport === "number" && String(r.dportTekst) !== String(r.dport) ? " (" + r.dport + ")" : "") + ", pakken går til " + pk.port;
    return null;
  }
  function treffGrunn(r, pk) {
    var d = [];
    if (r.ikke.s) d.push("kilden " + esc(pk.s) + " er <i>ikke</i> i " + esc(r.s) + ", så <span class=\"mono\">!</span> gjør at den treffer");
    if (r.ikke.d) d.push("målet er <i>ikke</i> i " + esc(r.d));
    if (!r.p && !r.s && !r.d && r.dport == null && !r.state && !r.inn) d.push("regelen har ingen betingelser og tar alt");
    return d.join("; ");
  }

  P.kjor = function (tekst, pk, fwIps) {
    var t = typeof tekst === "string" ? P.parse(tekst) : tekst;
    var kj = P.kjede(pk, fwIps), regler = t.kjeder[kj], spor = [], dom = null, hit = null;
    for (var i = 0; i < regler.length; i++) {
      var r = regler[i], g = sjekk(r, pk);
      if (g) { spor.push({ regel: r, treff: false, grunn: g }); continue; }
      if (r.j === "LOG" || !r.j) { spor.push({ regel: r, treff: true, fortsett: true, grunn: r.j === "LOG" ? "LOG skriver til loggen og lar pakken gå videre" : "uten -j skjer ingenting, pakken går videre" }); continue; }
      spor.push({ regel: r, treff: true, grunn: treffGrunn(r, pk) });
      dom = r.j; hit = r; break;
    }
    return { kjede: kj, spor: spor, dom: dom || t.policy[kj], regel: hit, policy: !hit, alle: regler, feil: t.feil };
  };

  /* ---------- Visning ---------- */
  function tjeneste(p, pr) { return (TJENESTE[p] ? TJENESTE[p] + " " : "") + "(" + pr + "/" + p + ")"; }
  function slipper(dom) { return dom === "ACCEPT"; }

  IN.iptTrener = function (host, cfg) {
    host = typeof host === "string" ? IN.qs(host) : host;
    if (!host) return;
    var el = IN.el, forvalg = cfg.forvalg, valgt = forvalg[0], gjett = null;
    var rot = el("div", { class: "ipt" });
    host.appendChild(rot);

    var topp = el("div", { class: "ipt-rad" });
    var selF = el("select", { "aria-label": "Regelsett" });
    forvalg.forEach(function (f, i) { selF.appendChild(el("option", { value: String(i), text: f.navn })); });
    topp.appendChild(el("label", { class: "small" }, ["Regelsett ", selF]));
    var nullstill = el("button", { class: "btn sm", type: "button", text: "Tilbakestill reglene" });
    topp.appendChild(nullstill);
    rot.appendChild(topp);

    var info = el("p", { class: "small muted ipt-info" });
    rot.appendChild(info);
    var ta = el("textarea", { class: "ipt-ta mono", rows: "12", spellcheck: "false", "aria-label": "iptables-kommandoer, én per linje" });
    rot.appendChild(ta);
    var feilBoks = el("div", { class: "ipt-feil small", role: "status" });
    rot.appendChild(feilBoks);

    var pr = el("div", { class: "ipt-rad ipt-pakke" });
    var selP = el("select", { "aria-label": "Velg pakke" });
    var inS = el("input", { type: "text", class: "mono", size: "15", "aria-label": "Kilde-IP" });
    var inD = el("input", { type: "text", class: "mono", size: "15", "aria-label": "Mål-IP" });
    var selPr = el("select", { "aria-label": "Protokoll" });
    ["tcp", "udp"].forEach(function (p) { selPr.appendChild(el("option", { value: p, text: p })); });
    var inPort = el("input", { type: "text", class: "mono", size: "9", "aria-label": "Målport (tall eller navn)" });
    pr.appendChild(el("label", { class: "small" }, ["Pakke ", selP]));
    rot.appendChild(pr);
    var egen = el("div", { class: "ipt-rad small" }, [
      el("label", {}, ["fra ", inS]), el("label", {}, ["til ", inD]), el("label", {}, [selPr]), el("label", {}, ["port ", inPort])
    ]);
    rot.appendChild(egen);
    rot.appendChild(el("p", { class: "small muted", text: "Alle pakkene er første pakke i en ny tilkobling. Porten kan skrives som tall eller navn (ssh, https, microsoft-ds …)." }));

    var gr = el("div", { class: "ipt-rad" });
    var bJa = el("button", { class: "btn sm", type: "button", text: "Jeg tror: slipper gjennom" });
    var bNei = el("button", { class: "btn sm", type: "button", text: "Jeg tror: stoppes" });
    var bVis = el("button", { class: "btn sm", type: "button", text: "Vis uten å gjette" });
    gr.appendChild(bJa); gr.appendChild(bNei); gr.appendChild(bVis);
    rot.appendChild(gr);
    var ut = el("div", { class: "ipt-ut", "aria-live": "polite" });
    rot.appendChild(ut);

    function lesPakke() {
      var p = port(inPort.value.trim());
      return { s: inS.value.trim(), d: inD.value.trim(), p: selPr.value, port: typeof p === "number" ? p : null, portTekst: inPort.value.trim() };
    }
    function settPakke(pk) { inS.value = pk.s; inD.value = pk.d; selPr.value = pk.p; inPort.value = String(pk.port); }
    function fyllPakker() {
      IN.clear(selP);
      valgt.pakker.forEach(function (pk, i) { selP.appendChild(el("option", { value: String(i), text: String.fromCharCode(97 + i) + ") " + pk.navn })); });
      selP.appendChild(el("option", { value: "egen", text: "Egen pakke (rediger feltene)" }));
      selP.value = "0"; settPakke(valgt.pakker[0]);
    }
    function lastForvalg(i) {
      valgt = forvalg[i]; ta.value = valgt.tekst; info.innerHTML = valgt.info || ""; fyllPakker(); visFeil(); ut.innerHTML = ""; gjett = null;
    }
    function visFeil() {
      var f = P.parse(ta.value).feil;
      feilBoks.innerHTML = f.length ? "<ul>" + f.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "";
    }

    function tegn() {
      var pk = lesPakke();
      IN.clear(ut);
      if (ipInt(pk.s) == null || ipInt(pk.d) == null) { ut.innerHTML = "<p class=\"small\">Skriv kilde og mål som IP-adresser, for eksempel 192.168.10.5.</p>"; return; }
      if (pk.port == null) { ut.innerHTML = "<p class=\"small\">Kjenner ikke porten «" + esc(pk.portTekst) + "». Skriv et tall eller et kjent navn.</p>"; return; }
      var res = P.kjor(ta.value, pk, valgt.fw);
      var hvorfor = res.kjede === "INPUT" ? "målet " + esc(pk.d) + " er brannmuren selv" :
        res.kjede === "OUTPUT" ? "kilden " + esc(pk.s) + " er brannmuren selv" :
        "pakken skal <i>gjennom</i> brannmuren (verken kilde eller mål er brannmurens adresser: " + valgt.fw.map(esc).join(", ") + ")";
      ut.appendChild(el("p", { class: "small", html: "<b>" + esc(pk.s) + " → " + esc(pk.d) + "</b>, " + tjeneste(pk.port, pk.p) + ". Kjede: <b class=\"mono\">" + res.kjede + "</b>, fordi " + hvorfor + "." }));
      var ok = slipper(res.dom);
      if (gjett != null) {
        var riktig = gjett === ok;
        ut.appendChild(el("p", { class: "ipt-gjett " + (riktig ? "ok" : "feil"), text: riktig ? "Riktig gjettet." : "Ikke riktig denne gangen. Se hvilken regel som avgjør." }));
      }
      var ol = el("ol", { class: "ipt-spor" });
      var sett = {};
      res.spor.forEach(function (s) { sett[res.alle.indexOf(s.regel)] = s; });
      res.alle.forEach(function (r, i) {
        var s = sett[i], cls = !s ? "ipt-naas" : s.treff && !s.fortsett ? "ipt-treff" : s.fortsett ? "ipt-videre" : "ipt-forbi";
        var li = el("li", { class: cls });
        var kode = "<code>" + esc(r.raw) + "</code>";
        if (r.op === "I") kode += " <span class=\"ipt-merke\">satt inn med -I som nr. " + r.innsatt + "</span>";
        var tekst = !s ? "nås ikke: en regel over har allerede avgjort" :
          s.treff && !s.fortsett ? "<b>treffer → " + esc(r.j) + "</b>" + (s.grunn ? " (" + s.grunn + ")" : "") :
          s.fortsett ? "treffer, men " + s.grunn :
          "hopper over, " + s.grunn;
        li.innerHTML = "<span class=\"ipt-nr\">" + (i + 1) + "</span> " + kode + "<div class=\"small\">" + tekst + "</div>";
        ol.appendChild(li);
      });
      if (!res.alle.length) ut.appendChild(el("p", { class: "small muted", text: "Kjeden " + res.kjede + " har ingen regler." }));
      ut.appendChild(ol);
      var domTekst = res.policy ? "Ingen regel traff, så policyen for " + res.kjede + " gjelder: " + res.dom + "." :
        "Regel " + (res.alle.indexOf(res.regel) + 1) + " i " + res.kjede + " avgjør: " + res.dom + ".";
      if (res.dom === "REJECT") domTekst += " REJECT stopper pakken som DROP, men sender en feilmelding tilbake til avsenderen.";
      ut.appendChild(el("p", { class: "ipt-dom " + (ok ? "ok" : "feil"), html: "<b>" + (ok ? "Slipper gjennom" : "Stoppes") + "</b>. " + esc(domTekst) }));
    }

    selF.addEventListener("change", function () { lastForvalg(+selF.value); });
    nullstill.addEventListener("click", function () { lastForvalg(+selF.value); });
    selP.addEventListener("change", function () { if (selP.value !== "egen") settPakke(valgt.pakker[+selP.value]); ut.innerHTML = ""; gjett = null; });
    [inS, inD, selPr, inPort].forEach(function (n) { n.addEventListener("input", function () { selP.value = "egen"; ut.innerHTML = ""; }); });
    var tim = null;
    ta.addEventListener("input", function () { clearTimeout(tim); tim = setTimeout(function () { visFeil(); if (ut.firstChild) tegn(); }, 250); });
    bJa.addEventListener("click", function () { gjett = true; tegn(); });
    bNei.addEventListener("click", function () { gjett = false; tegn(); });
    bVis.addEventListener("click", function () { gjett = null; tegn(); });
    lastForvalg(0);
  };
})();
