/* ============================================================
   IN2120 guide · viz-dnstunnel.js
   «Les DNS-loggen»: en rå DNS-spørrelogg som forklares steg for steg. Fargene legges på gradvis:
   feltene i en linje, vanlig trafikk, den mistenkelige klienten, tunneldomenet, nummer og nyttelast,
   så sammensetting, hvorfor det virker og hvordan det oppdages.

   IN.dnsTunnel(host)            to logger: H2026 oppgave 16 (eksamensteksten) og en egen øving med hex-kodet nyttelast
   IN.dnsTunnel.parse(linje)     → { tid, klient, port, navn, type, tjener } | null   (testbar i node)
   IN.dnsTunnel.hexTilTekst(h)   → tekst
   Farge er aldri eneste signal: hver merket linje får også en tekstmerkelapp, og forklaringen står i ord.
   ============================================================ */
(function () {
  "use strict";
  var IN = (window.IN = window.IN || {});

  var RE = /^(\S+ \S+) client ([\d.]+)#(\d+)\s+query: (\S+) IN (\w+) \+ \(([\d.]+)\)$/;
  function parse(l) {
    var m = String(l).trim().match(RE);
    return m ? { tid: m[1], klient: m[2], port: m[3], navn: m[4], type: m[5], tjener: m[6] } : null;
  }
  function hexTilTekst(h) {
    var s = "";
    for (var i = 0; i + 1 < h.length; i += 2) s += String.fromCharCode(parseInt(h.substr(i, 2), 16));
    return s;
  }
  function tekstTilHex(t) {
    var h = "";
    for (var i = 0; i < t.length; i++) h += ("0" + t.charCodeAt(i).toString(16)).slice(-2);
    return h;
  }

  /* ---------- Loggene ---------- */
  var H26 = [
    "04-Nov-2026 15:41:58.112 client 10.0.9.14#50122  query: outlook.office365.com IN A + (10.0.0.53)",
    "04-Nov-2026 15:41:59.004 client 10.0.9.22#50871  query: teams.microsoft.com IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:01.233 client 10.0.12.37#53410 query: 0000-BEGIN-dbcreds-txt.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:01.902 client 10.0.9.14#50140  query: www.vg.no IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:02.615 client 10.0.12.37#53410 query: 0001-host-dbprod01.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:03.741 client 10.0.12.37#53410 query: 0002-user-sa.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:04.388 client 10.0.9.31#51002  query: fs.uio.no IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:05.120 client 10.0.12.37#53410 query: 0003-pass-Sommer2026.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:06.004 client 10.0.9.22#50904  query: settings-win.data.microsoft.com IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:06.577 client 10.0.12.37#53410 query: 0004-db-Teknologi.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:07.943 client 10.0.12.37#53410 query: 0005-domain-bob.inc.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:08.610 client 10.0.9.14#50160  query: graph.microsoft.com IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:09.188 client 10.0.12.37#53410 query: 0006-svcacct-backup.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:10.502 client 10.0.12.37#53410 query: 0007-key-AKIA4417ODIN.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:11.775 client 10.0.12.37#53410 query: 0008-END-dbcreds-txt.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:12.330 client 10.0.9.31#51044  query: no.wikipedia.org IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:14.611 client 10.0.12.37#53410 query: report-complete.telemetry.update-cache.io IN A + (10.0.0.53)",
    "04-Nov-2026 15:42:15.230 client 10.0.9.22#50980  query: login.microsoftonline.com IN A + (10.0.0.53)"
  ];

  // Egen øving: nyttelasten er hex-kodet i biter på 24 tegn (12 byte), slik ekte verktøy gjør.
  function lagHexLogg() {
    var hemmelig = "prosjekt=Nordlys;budsjett=4,2MNOK;frist=2027-03-01;tilbud=konfidensielt";
    var hx = tekstTilHex(hemmelig), deler = [];
    for (var i = 0; i < hx.length; i += 24) deler.push(hx.slice(i, i + 24));
    var vanlige = [
      ["10.0.3.18", 49811, "www.nrk.no"], ["10.0.3.25", 50233, "outlook.office365.com"],
      ["10.0.3.18", 49830, "static.nrk.no"], ["10.0.3.40", 51770, "github.com"],
      ["10.0.3.25", 50260, "teams.microsoft.com"], ["10.0.3.40", 51791, "api.github.com"],
      ["10.0.3.18", 49852, "www.yr.no"], ["10.0.3.25", 50288, "login.microsoftonline.com"]
    ];
    var ut = [], t = 9 * 3600 + 12 * 60 + 4, v = 0, ms = 117;
    function stempel() {
      t += 1; ms = (ms * 37 + 211) % 1000;
      var h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
      function to(n) { return (n < 10 ? "0" : "") + n; }
      return "12-Nov-2026 " + to(h) + ":" + to(m) + ":" + to(s) + "." + ("00" + ms).slice(-3);
    }
    function vanlig() { var x = vanlige[v++ % vanlige.length]; ut.push(stempel() + " client " + x[0] + "#" + x[1] + "  query: " + x[2] + " IN A + (10.0.0.53)"); }
    vanlig(); vanlig();
    deler.forEach(function (d, i) {
      var nr = ("000" + i).slice(-4);
      ut.push(stempel() + " client 10.0.20.44#40211 query: " + nr + "-" + d + ".s.bildestat.example IN A + (10.0.0.53)");
      if (i % 2 === 1) vanlig();
    });
    vanlig();
    return ut;
  }

  var SETT = [
    { navn: "H2026 oppgave 16 (eksamensloggen)", linjer: H26, tunnel: "telemetry.update-cache.io", koding: "tekst",
      kilde: "Loggen er gjengitt fra eksamensoppgaven H2026 16. <a href=\"#fane=eksamen&amp;oppg=o-H2026-16\">Se oppgaven</a>.",
      vanlig: [["office365.com", "Microsoft 365"], ["microsoft.com", "Microsoft"], ["microsoftonline.com", "Microsoft-pålogging"], ["vg.no", "nyheter"], ["uio.no", "UiO"], ["wikipedia.org", "Wikipedia"]] },
    { navn: "Egen øving: hex-kodet nyttelast", linjer: lagHexLogg(), tunnel: "s.bildestat.example", koding: "hex",
      kilde: "Laget for guiden. Domenet er fiktivt (.example er reservert til eksempler). Her er dataene kodet som heksadesimal, slik tunnelverktøy ofte gjør, så de ikke kan leses direkte.",
      vanlig: [["nrk.no", "NRK"], ["office365.com", "Microsoft 365"], ["microsoft.com", "Microsoft"], ["microsoftonline.com", "Microsoft-pålogging"], ["github.com", "GitHub"], ["yr.no", "Yr"]] }
  ];

  /* ---------- Analyse ---------- */
  function analyser(sett) {
    var rader = sett.linjer.map(function (raw) {
      var p = parse(raw);
      if (!p) return { raw: raw };
      var suf = "." + sett.tunnel;
      if (p.navn.slice(-suf.length) === suf) {
        p.tunnel = true;
        var etikett = p.navn.slice(0, -suf.length), m = etikett.match(/^(\d{4})-(.*)$/);
        if (m) { p.nr = m[1]; p.last = m[2]; } else { p.last = etikett; p.ferdig = true; }
      } else {
        sett.vanlig.forEach(function (v) { var s = v[0]; if (!p.tjeneste && (p.navn === s || p.navn.slice(-s.length - 1) === "." + s)) p.tjeneste = v[1]; });
      }
      p.raw = raw;
      return p;
    });
    var per = {}, mist = null;
    rader.forEach(function (r) {
      if (!r.klient) return;
      var k = per[r.klient] || (per[r.klient] = { n: 0, porter: {}, domener: {} });
      k.n++; k.porter[r.port] = 1; k.domener[r.tunnel ? sett.tunnel : r.navn.split(".").slice(-2).join(".")] = 1;
      if (r.tunnel) mist = r.klient;
    });
    var deler = rader.filter(function (r) { return r.nr != null; }).sort(function (a, b) { return a.nr < b.nr ? -1 : 1; });
    return { rader: rader, per: per, mist: mist, deler: deler };
  }

  /* ---------- Stegene ---------- */
  var STEG = [
    { tittel: "Råloggen", f: [],
      tekst: "Dette er en DNS-tjeners spørrelogg, slik den ser ut uten hjelp. Hver linje er ett oppslag: en maskin spør hva et navn peker på. Les gjennom og se om noe skiller seg ut før du går videre." },
    { tittel: "Én linje, felt for felt", f: ["anatomi"],
      tekst: "Først må du kunne lese én linje. Den sier <b>når</b>, <b>hvem som spør</b> (IP og kildeport), <b>hva det spørres etter</b> (navnet), <b>hva slags svar</b> som ønskes (A = IPv4-adresse) og <b>hvilken DNS-tjener</b> som tok imot spørsmålet. Fargene under gjelder bare denne forklaringen." },
    { tittel: "Det vanlige", f: ["vanlig"],
      tekst: "De fleste linjene er helt vanlige: e-post, Teams, nyheter og oppslagsverk. Disse er tonet ned og merket med tjenesten. Det som står igjen i full styrke, er det vi må se nærmere på." },
    { tittel: "Én klient skiller seg ut", f: ["vanlig", "klient"],
      tekst: "Tell oppslag per klient. Én maskin står for langt flere oppslag enn de andre, bruker <b>samme kildeport</b> hver gang og spør omtrent hvert sekund. Vanlige klienter bytter kildeport og spør etter ulike tjenester." },
    { tittel: "Samme ukjente domene", f: ["vanlig", "klient", "domene"],
      tekst: "Alle spørsmålene fra denne klienten ender på <b>samme domene</b>, som ingen andre bruker. Navnet later som det er telemetri eller statistikk, men det hører ikke til noen tjeneste virksomheten kjenner." },
    { tittel: "Nummer og nyttelast", f: ["vanlig", "klient", "domene", "deler"],
      tekst: "Delen foran domenet er ikke et vanlig vertsnavn. Den består av et <b>løpenummer</b> (0000, 0001 …) og en <b>nyttelast</b>: biten av dataene som sendes. Nummeret trengs fordi DNS-spørsmål kan komme fram i feil rekkefølge. Et navn kan maks være 253 tegn, og hver del mellom punktene maks 63, så en fil må deles opp i mange spørsmål." },
    { tittel: "Sett sammen filen", f: ["vanlig", "klient", "domene", "deler"],
      tekst: "Sorter etter løpenummer og sett nyttelastene etter hverandre. Da får du igjen det som ble lekket." },
    { tittel: "Hvorfor virker det?", f: ["vanlig", "klient", "domene", "deler"],
      tekst: "Klienten spør den interne DNS-tjeneren, som ikke vet svaret og sender spørsmålet videre ut på Internett. Til slutt havner det hos den <b>autoritative navnetjeneren</b> for domenet, og den eier angriperen. Dataene ligger i selve spørsmålet, så angriperen har dem allerede når spørsmålet kommer fram. Svaret er uvesentlig. Klienten trenger aldri å snakke direkte med angriperen, og brannmuren ser bare at den interne DNS-tjeneren gjør oppslag, noe den alltid gjør." },
    { tittel: "Slik oppdager og stopper du det", f: ["vanlig", "klient", "domene", "deler"],
      tekst: "Det du nettopp gjorde for hånd, er det overvåkingen bør gjøre automatisk. Tegnene og tiltakene står under." }
  ];

  function el(tag, a, c) { return IN.el(tag, a, c); }
  function span(cls, t) { return el("span", { class: cls, text: t }); }

  IN.dnsTunnel = function (host) {
    host = typeof host === "string" ? IN.qs(host) : host;
    if (!host) return;
    var sett = SETT[0], A = analyser(sett), steg = 0, gjettet = null;
    var rot = el("div", { class: "dt" });
    host.appendChild(rot);

    var velg = el("div", { class: "dt-velg", role: "group", "aria-label": "Velg logg" });
    SETT.forEach(function (s, i) {
      var b = el("button", { class: "btn sm", type: "button", text: s.navn, "aria-pressed": i === 0 ? "true" : "false" });
      b.addEventListener("click", function () {
        sett = s; A = analyser(sett); gjettet = null;
        Array.prototype.forEach.call(velg.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        tegnLogg(); gaaTil(0);
      });
      velg.appendChild(b);
    });
    rot.appendChild(velg);
    var kilde = el("p", { class: "small muted dt-kilde" });
    rot.appendChild(kilde);

    var prikker = el("ol", { class: "dt-prikker", "aria-label": "Steg" });
    rot.appendChild(prikker);
    var hode = el("div", { class: "dt-hode" });
    var stegTittel = el("h5", { class: "dt-tittel" });
    var stegTekst = el("p", { class: "dt-tekst" });
    hode.appendChild(stegTittel); hode.appendChild(stegTekst);
    rot.appendChild(hode);
    var legende = el("div", { class: "dt-legende", "aria-label": "Fargeforklaring" });
    rot.appendChild(legende);
    var logg = el("div", { class: "dt-logg", role: "region", "aria-label": "DNS-loggen", tabindex: "0" });
    rot.appendChild(logg);
    var panel = el("div", { class: "dt-panel", "aria-live": "polite" });
    rot.appendChild(panel);
    var nav = el("div", { class: "dt-nav" });
    var bForr = el("button", { class: "btn sm", type: "button", text: "← Forrige" });
    var tellr = el("span", { class: "small muted" });
    var bNeste = el("button", { class: "btn sm dt-neste", type: "button", text: "Neste →" });
    nav.appendChild(bForr); nav.appendChild(tellr); nav.appendChild(bNeste);
    rot.appendChild(nav);

    STEG.forEach(function (s, i) {
      var b = el("button", { type: "button", class: "dt-prikk", title: s.tittel, "aria-label": "Steg " + (i + 1) + ": " + s.tittel, text: String(i + 1) });
      b.addEventListener("click", function () { gaaTil(i); });
      prikker.appendChild(el("li", {}, [b]));
    });
    bForr.addEventListener("click", function () { gaaTil(steg - 1); });
    bNeste.addEventListener("click", function () { gaaTil(steg + 1); });
    rot.addEventListener("keydown", function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") { gaaTil(steg + 1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { gaaTil(steg - 1); e.preventDefault(); }
    });

    function tegnLogg() {
      kilde.innerHTML = sett.kilde;
      IN.clear(logg);
      A.rader.forEach(function (r, i) {
        var l = el("div", { class: "dt-l" + (r.tunnel ? " dt-mist" + (r.ferdig ? " dt-ferdig" : "") : r.klient ? " dt-vanlig" : "") + (i === 0 ? " dt-forste" : "") });
        if (!r.klient) { l.textContent = r.raw; logg.appendChild(l); return; }
        l.appendChild(span("dt-tid", r.tid)); l.appendChild(document.createTextNode(" client "));
        l.appendChild(span("dt-kl", r.klient)); l.appendChild(span("dt-port", "#" + r.port));
        var mel = (r.raw.match(/#\d+(\s+)query: /) || [0, " "])[1];
        l.appendChild(document.createTextNode(mel + "query: "));
        var q = el("span", { class: "dt-q" });
        if (r.tunnel) {
          if (r.nr != null) { q.appendChild(span("dt-nr", r.nr)); q.appendChild(span("dt-sep", "-")); }
          var last = el("span", { class: "dt-last" });
          String(r.last).split(/(BEGIN|END)/).forEach(function (bit) { if (bit) last.appendChild(span(/^(BEGIN|END)$/.test(bit) ? "dt-mark" : "", bit)); });
          q.appendChild(last);
          q.appendChild(span("dt-dom", "." + sett.tunnel));
        } else q.textContent = r.navn;
        l.appendChild(q);
        l.appendChild(document.createTextNode(" IN ")); l.appendChild(span("dt-type", r.type));
        l.appendChild(document.createTextNode(" + (")); l.appendChild(span("dt-srv", r.tjener)); l.appendChild(document.createTextNode(")"));
        var merke = r.tunnel ? (r.ferdig ? "ferdigmelding" : r.nr === "0000" || /BEGIN/.test(r.last) ? "del " + r.nr + " · start" : /END/.test(r.last) ? "del " + r.nr + " · slutt" : "del " + r.nr) : r.tjeneste || "vanlig";
        l.appendChild(span("dt-merke", merke));
        logg.appendChild(l);
      });
    }

    function chip(cls, t) { return el("span", { class: "dt-chip " + cls, text: t }); }
    function tegnLegende(f) {
      IN.clear(legende);
      var c = [];
      if (f.indexOf("anatomi") >= 0) c = [chip("c-tid", "tidspunkt"), chip("c-kl", "klient#kildeport"), chip("c-q", "navnet det spørres etter"), chip("c-type", "posttype"), chip("c-srv", "intern DNS-tjener")];
      else {
        if (f.indexOf("vanlig") >= 0) c.push(chip("c-vanlig", "vanlig oppslag (tonet ned)"));
        if (f.indexOf("klient") >= 0) c.push(chip("c-mist", "mistenkelig klient"));
        if (f.indexOf("domene") >= 0) c.push(chip("c-dom", "tunneldomenet"));
        if (f.indexOf("deler") >= 0) { c.push(chip("c-nr", "løpenummer")); c.push(chip("c-last", "nyttelast")); if (sett.koding === "tekst") c.push(chip("c-mark", "BEGIN/END-markør")); }
      }
      c.forEach(function (x) { legende.appendChild(x); });
      legende.hidden = !c.length;
    }

    function tabell(hoder, rader) {
      var t = el("table", { class: "dt-tab" }), tr = el("tr");
      hoder.forEach(function (h) { tr.appendChild(el("th", { text: h })); });
      t.appendChild(el("thead", {}, [tr]));
      var tb = el("tbody");
      rader.forEach(function (r) { var x = el("tr", r.cls ? { class: r.cls } : {}); r.c.forEach(function (c) { x.appendChild(el("td", typeof c === "string" ? { text: c } : {}, typeof c === "string" ? null : c)); }); tb.appendChild(x); });
      t.appendChild(tb);
      return el("div", { class: "dt-tabwrap" }, [t]);
    }

    function tegnPanel() {
      IN.clear(panel);
      if (steg === 0) {
        panel.appendChild(el("p", { class: "dt-q-spm", text: "Gjett: hvilken klient er mistenkelig?" }));
        var rad = el("div", { class: "dt-gjett" });
        Object.keys(A.per).forEach(function (k) {
          var b = el("button", { class: "btn sm", type: "button", text: k });
          b.addEventListener("click", function () { gjettet = k; tegnPanel(); });
          rad.appendChild(b);
        });
        panel.appendChild(rad);
        if (gjettet) {
          var ok = gjettet === A.mist;
          panel.appendChild(el("p", { class: "dt-svar " + (ok ? "ok" : "feil"), text: ok ? "Riktig. Gå videre for å se hvorfor." : gjettet + " ser vanlig ut. Gå videre, så finner vi den sammen." }));
        }
      } else if (steg === 1) {
        var r = A.rader[0];
        var felt = [
          ["c-tid", r.tid, "Tidspunktet, med millisekunder. Nyttig når du ser hvor tett spørsmålene kommer."],
          ["c-kl", r.klient + "#" + r.port, "Klientens IP-adresse og kildeport. Samme kildeport i mange spørsmål tyder på ett og samme program."],
          ["c-q", r.navn, "Navnet det spørres etter. Det er her en tunnel gjemmer dataene."],
          ["c-type", r.type, "Posttypen. A ber om en IPv4-adresse."],
          ["c-srv", r.tjener, "Den interne DNS-tjeneren som tok imot spørsmålet og videresender det."]
        ];
        var dl = el("dl", { class: "dt-anatomi" });
        felt.forEach(function (x) { dl.appendChild(el("dt", {}, [chip(x[0], x[1])])); dl.appendChild(el("dd", { text: x[2] })); });
        panel.appendChild(dl);
      } else if (steg === 3) {
        var rader = Object.keys(A.per).map(function (k) {
          var p = A.per[k];
          return { cls: k === A.mist ? "dt-tab-mist" : "", c: [k, String(p.n), Object.keys(p.porter).length === 1 ? "samme hver gang" : Object.keys(p.porter).length + " ulike", Object.keys(p.domener).join(", ")] };
        });
        panel.appendChild(tabell(["Klient", "Oppslag", "Kildeport", "Domener"], rader));
      } else if (steg === 4) {
        panel.appendChild(el("p", { class: "small", html: "Domenet <span class=\"dt-chip c-dom\">" + sett.tunnel + "</span> brukes bare av " + A.mist + ". Et oppslag i virksomhetens liste over kjente tjenester ville ikke gitt treff." }));
      } else if (steg === 5 || steg === 6) {
        var hex = sett.koding === "hex";
        var rr = A.deler.map(function (d) { return { c: [chip("c-nr", d.nr), chip("c-last", d.last)].concat(hex ? [hexTilTekst(d.last)] : []) }; });
        if (steg === 5) {
          panel.appendChild(tabell(hex ? ["Nr.", "Nyttelast (hex)", "Som tekst"] : ["Nr.", "Nyttelast"], rr.slice(0, 3).concat([{ c: ["…", "…"].concat(hex ? ["…"] : []) }])));
          if (hex) panel.appendChild(el("p", { class: "small", text: "Nyttelasten består bare av tegnene 0–9 og a–f: det er heksadesimal. To tegn er én byte, så 24 tegn er 12 byte. Tredje kolonne viser hva bitene blir når de leses som tekst." }));
          else panel.appendChild(el("p", { class: "small", text: "Her er dataene ikke kodet, så du kan lese dem direkte: vertsnavn, bruker, passord, database, domene, tjenestekonto og en nøkkel. BEGIN og END markerer start og slutt på filen dbcreds.txt." }));
        } else {
          panel.appendChild(tabell(hex ? ["Nr.", "Nyttelast (hex)", "Som tekst"] : ["Nr.", "Nyttelast"], rr));
          var samlet = hex ? hexTilTekst(A.deler.map(function (d) { return d.last; }).join("")) :
            A.deler.map(function (d) { return d.last; }).join("\n");
          panel.appendChild(el("p", { class: "small", html: "<b>Resultatet</b>" + (hex ? " (hex-strengene satt sammen og dekodet):" : " (én del per linje):") }));
          panel.appendChild(el("pre", { class: "dt-fil mono", text: samlet }));
          if (!hex) panel.appendChild(el("p", { class: "small", html: "Filen inneholder påloggingsdata til produksjonsdatabasen. <code>sa</code> er standard administratorkonto i SQL Server, og <code>svcacct-backup</code> er en tjenestekonto som typisk kan lese alt. «Sommer2026» er et svakt passord. Linjen <code>report-complete</code> til slutt har ikke løpenummer: den er en melding om at overføringen er ferdig." }));
          else panel.appendChild(el("p", { class: "small", text: "Kodingen skjuler ingenting for den som vet hva man ser etter, men den gjør at et ord som «budsjett» ikke dukker opp i et enkelt søk i loggen." }));
        }
      } else if (steg === 7) {
        var flyt = el("div", { class: "dt-flyt", role: "img", "aria-label": "Klienten spør den interne DNS-tjeneren, som spør videre gjennom brannmuren til angriperens autoritative navnetjener" });
        [["c-mist", "Klient " + A.mist, "spør etter 0003-….", "innenfor"], ["c-srv", "Intern DNS 10.0.0.53", "vet ikke svaret, spør videre", "innenfor"], ["c-type", "Brannmur", "DNS ut fra DNS-tjeneren er tillatt", "grense"], ["c-q", "Rot og ." + sett.tunnel.split(".").pop() + "-tjenerne", "peker videre til domenets navnetjener", "ute"], ["c-dom", "Autoritativ navnetjener for " + sett.tunnel.split(".").slice(-2).join("."), "eid av angriperen: leser dataene i spørsmålet", "ute"]].forEach(function (b, i, arr) {
          flyt.appendChild(el("div", { class: "dt-boks dt-" + b[3] }, [chip(b[0], b[1]), el("div", { class: "small", text: b[2] })]));
          if (i < arr.length - 1) flyt.appendChild(el("div", { class: "dt-pil", "aria-hidden": "true", text: "↓" }));
        });
        panel.appendChild(flyt);
        panel.appendChild(el("p", { class: "small", html: "<b>Skjult kanal:</b> DNS er laget for å slå opp navn, ikke for å bære data. Når den brukes til å frakte informasjon den ikke var laget for, kalles det en skjult kanal (covert channel)." }));
      } else if (steg === 8) {
        panel.appendChild(el("div", { class: "dt-to" }, [
          el("div", { class: "dt-kort" }, [el("h6", { text: "Tegn i loggen" }), el("ul", { html: "<li>Mange spørsmål fra én klient mot ett domene på kort tid</li><li>Lange, tilfeldige eller nummererte underdomener (høy entropi)</li><li>Samme kildeport i hele serien</li><li>Et domene ingen andre i virksomheten bruker, gjerne nyregistrert</li><li>Mange svar med NXDOMAIN («finnes ikke»), eller TXT-oppslag</li>" })]),
          el("div", { class: "dt-kort" }, [el("h6", { text: "Tiltak" }), el("ul", { html: "<li>Bare de interne DNS-tjenerne får spørre ut på port 53. Klientene må bruke dem</li><li>Logg og overvåk DNS-spørsmål, også volum per klient og domene</li><li>DNS-filtrering: blokker kjente skadelige og nyregistrerte domener</li><li>Undersøk og isoler klienten. Lekkasjen betyr at den allerede er kompromittert</li><li>Bytt alle passord og nøkler som lå i den lekkede filen</li>" })])
        ]));
        panel.appendChild(el("p", { class: "small muted", html: "<span class=\"tag\">Ikke pensum</span> Entropi, nyregistrerte domener, TXT-oppslag og DNS-filtrering bygger på generell kunnskap, ikke på kursmaterialet. Kjernen fra kurset er at dataene ligger i spørsmålet og at angriperen må eie den autoritative navnetjeneren." }));
      }
    }

    function gaaTil(n) {
      steg = Math.max(0, Math.min(STEG.length - 1, n));
      var s = STEG[steg];
      rot.className = "dt" + s.f.map(function (f) { return " f-" + f; }).join("") + " dt-steg-" + steg;
      stegTittel.textContent = (steg + 1) + ". " + s.tittel;
      stegTekst.innerHTML = s.tekst;
      Array.prototype.forEach.call(prikker.querySelectorAll(".dt-prikk"), function (b, i) {
        b.classList.toggle("aktiv", i === steg); b.classList.toggle("sett", i < steg);
        if (i === steg) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      });
      bForr.disabled = steg === 0; bNeste.disabled = steg === STEG.length - 1;
      tellr.textContent = "Steg " + (steg + 1) + " av " + STEG.length;
      tegnLegende(s.f);
      tegnPanel();
    }

    tegnLogg();
    gaaTil(0);
  };
  IN.dnsTunnel.parse = parse;
  IN.dnsTunnel.hexTilTekst = hexTilTekst;
  IN.dnsTunnel.SETT = SETT;
})();
