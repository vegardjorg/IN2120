/* ============================================================
   IN2120 guide · viz-dnstunnel.js
   «Les DNS-loggen»: en rå DNS-spørrelogg som forklares steg for steg, på fire nivåer.
   Nivå 1 er eksamensloggen fra H2026 (klartekst), nivå 2 samme mønster med hex-koding.
   Nivå 3 og 4 (ikke pensum) viser hvordan en angriper skjuler sporene: kryptert nyttelast,
   tilfeldig port og tempo, og til slutt små biter spredt over mange domener over flere timer.

   IN.dnsTunnel(host)            nivåvelger + stegvis gjennomgang
   IN.dnsTunnel.parse(linje)     → { tid, klient, port, navn, type, tjener } | null   (testbar i node)
   IN.dnsTunnel.hexTilTekst(h)   → tekst
   IN.dnsTunnel.entropi(s)       → bit per tegn (Shannon)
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
  function entropi(s) {
    s = String(s).replace(/\./g, "");
    if (!s.length) return 0;
    var n = {}, H = 0;
    for (var i = 0; i < s.length; i++) n[s[i]] = (n[s[i]] || 0) + 1;
    Object.keys(n).forEach(function (c) { var p = n[c] / s.length; H -= p * Math.log(p) / Math.LN2; });
    return H;
  }
  var B32 = "abcdefghijklmnopqrstuvwxyz234567";
  function b32Bytes(s) {
    var bits = 0, val = 0, ut = [];
    for (var i = 0; i < s.length; i++) {
      var v = B32.indexOf(s[i]); if (v < 0) continue;
      val = ((val << 5) | v) & 0xffff; bits += 5;
      if (bits >= 8) { ut.push((val >> (bits - 8)) & 255); bits -= 8; }
    }
    return ut;
  }
  function b32Kod(bytes) {
    var bits = 0, val = 0, ut = "";
    for (var i = 0; i < bytes.length; i++) {
      val = ((val << 8) | bytes[i]) & 0xffff; bits += 8;
      while (bits >= 5) { ut += B32[(val >> (bits - 5)) & 31]; bits -= 5; }
    }
    if (bits > 0) ut += B32[(val << (5 - bits)) & 31];
    return ut;
  }
  function hexBytes(h) { var ut = []; for (var i = 0; i + 1 < h.length; i += 2) ut.push(parseInt(h.substr(i, 2), 16)); return ut; }
  function tilHex(b) { return b.map(function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function xor(bytes, k) { return bytes.map(function (x) { return x ^ k; }); }
  function byteTekst(b) { return b.map(function (x) { return x >= 32 && x < 127 ? String.fromCharCode(x) : "·"; }).join(""); }
  function tekstBytes(t) { var ut = []; for (var i = 0; i < t.length; i++) ut.push(t.charCodeAt(i) & 255); return ut; }
  // Hvor mye ser dette ut som vanlig tekst? Andel bokstaver, tall, mellomrom og vanlige tegn.
  function lesbarhet(b) {
    if (!b.length) return 0;
    var n = 0;
    b.forEach(function (x) { if ((x >= 97 && x <= 122) || (x >= 65 && x <= 90) || (x >= 48 && x <= 57) || " =;,.-|:!".indexOf(String.fromCharCode(x)) >= 0) n++; });
    return n / b.length;
  }

  // Grov poengsum for «ser ut som norsk/engelsk tekst»: små bokstaver teller mest, kontrolltegn trekker.
  function poeng(b) {
    var p = 0;
    b.forEach(function (x) {
      if (x >= 97 && x <= 122) p += "etaoinsrdl".indexOf(String.fromCharCode(x)) >= 0 ? 3 : 2;
      else if ((x >= 48 && x <= 57) || " =;,.|-".indexOf(String.fromCharCode(x)) >= 0) p += 1;
      else if (x >= 65 && x <= 90) p += 0.5;
      else if (x < 32 || x > 126) p -= 3;
    });
    return p;
  }

  // Deterministisk tilfeldighet, så loggene er like hver gang (mulberry32).
  function rng(a) {
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function to(n) { return (n < 10 ? "0" : "") + n; }
  function klokke(dato, sek, ms) {
    return dato + " " + to(Math.floor(sek / 3600) % 24) + ":" + to(Math.floor(sek / 60) % 60) + ":" + to(sek % 60) + "." + ("00" + ms).slice(-3);
  }
  function linje(tid, klient, port, navn, type) {
    return tid + " client " + klient + "#" + port + (String(port).length < 5 ? "  " : " ") + "query: " + navn + " IN " + type + " + (10.0.0.53)";
  }

  /* ---------- Nivå 1: eksamensloggen ---------- */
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

  /* ---------- Nivå 2: hex-kodet nyttelast ---------- */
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
    function stempel() { t += 1; ms = (ms * 37 + 211) % 1000; return klokke("12-Nov-2026", t, ms); }
    function vanlig() { var x = vanlige[v++ % vanlige.length]; ut.push(linje(stempel(), x[0], x[1], x[2], "A")); }
    vanlig(); vanlig();
    deler.forEach(function (d, i) {
      ut.push(linje(stempel(), "10.0.20.44", 40211, ("000" + i).slice(-4) + "-" + d + ".s.bildestat.example", "A"));
      if (i % 2 === 1) vanlig();
    });
    vanlig();
    return ut;
  }

  var HEMMELIG3 = "fil=lonn-2026.csv;Kari Nilsen,712000;Per Olsen,655000;Aisha Khan,689000;Jonas Berg,598000;Mette Lie,744000;Sindre Dahl,610000;Ingrid Moe,702000;Ola Strand,575000;Nora Vik,668000;slutt";
  var NOKKEL3 = 0xa7;
  var HEMMELIG4 = "ssh-nokkel prod-db;bruker=drift;passfrase=Fjellbekk!42;vert=10.0.50.7;port=2222;sudo=alle;";
  var NOKKEL4 = 0x9c;

  /* ---------- Nivå 3: kryptert, tilfeldig port og tempo ---------- */
  function lagKryptertLogg() {
    var r = rng(2120), ut = [], t = 14 * 3600 + 3 * 60 + 11;
    var vanlige = [
      ["10.0.31.12", "outlook.office365.com", "A"], ["10.0.31.20", "teams.microsoft.com", "A"],
      ["10.0.31.12", "d3k9x2m7q1z8f.cloudfront.net", "A"], ["10.0.31.25", "www.nrk.no", "A"],
      ["10.0.31.20", "e7731.dscx.akamaiedge.net", "A"], ["10.0.31.25", "www.nrk.no", "AAAA"],
      ["10.0.31.17", "outlook.office365.com", "A"], ["10.0.31.33", "github.com", "A"],
      ["10.0.31.12", "v10.events.data.microsoft.com", "A"], ["10.0.31.33", "objects.githubusercontent.com", "A"],
      ["10.0.31.20", "d1f8a6zq0b4wke.cloudfront.net", "A"], ["10.0.31.17", "teams.microsoft.com", "A"],
      ["10.0.31.25", "static.nrk.no", "A"], ["10.0.31.33", "api.github.com", "A"]
    ];
    var v = 0;
    function port() { return 49152 + Math.floor(r() * 16000); }
    function tid() { t += 2 + Math.floor(r() * 8); return klokke("19-Nov-2026", t, Math.floor(r() * 1000)); }
    function vanlig() { var x = vanlige[v++]; ut.push(linje(tid(), x[0], port(), x[1], x[2])); }
    vanlig(); vanlig();
    // Nyttelasten: «NN|» + 27 tegn, XOR med én byte, så base32. 30 byte blir 48 tegn.
    var biter = [];
    for (var j = 0, nr = 0; j < HEMMELIG3.length; j += 27, nr++) biter.push(to(nr) + "|" + HEMMELIG3.slice(j, j + 27));
    var rekke = [0, 2, 1, 3, 4, 6, 5];   // DNS kan komme fram i feil rekkefølge; nummeret ligger i klarteksten
    rekke.forEach(function (bi, i) {
      ut.push(linje(tid(), "10.0.31.17", port(), b32Kod(xor(tekstBytes(biter[bi]), NOKKEL3)) + ".cdn-statik.example", i % 4 === 3 ? "TXT" : "A"));
      if (v < vanlige.length) vanlig();
      if (i % 3 === 1 && v < vanlige.length) vanlig();
    });
    while (v < vanlige.length) vanlig();
    return ut;
  }

  /* ---------- Nivå 4: spredt over mange domener og flere timer ---------- */
  /* Hvert domene later som det er en kjent tjeneste, og nyttelasten (h, 24 hex-tegn) ligger et nytt sted i navnet.
     Domenene er oppdiktet. I DNS står bare vertsnavnet, så alt må ligge der (ikke i URL-sti eller ?parametre). */
  var HOPP = [
    { dom: "cdn45772.com", ligner: "YouTube-video", plass: "som videonode-ID (sn-…), slik YouTubes videotjenere heter", lag: function (h) { return "rr3---sn-" + h + ".youtube.cdn45772.com"; } },
    { dom: "akamai-static247.net", ligner: "Akamai-CDN", plass: "først i navnet, som en CDN-nøkkel", lag: function (h) { return h + ".edge.akamai-static247.net"; } },
    { dom: "instacdn-77.com", ligner: "bildetjeneste", plass: "som bilde-ID med størrelse etter (-w640)", lag: function (h) { return "img-" + h + "-w640.photos.instacdn-77.com"; } },
    { dom: "wpengine-cdn88.com", ligner: "WordPress-blogg", plass: "som ID for et blogginnlegg, etter dato", lag: function (h) { return "post-2026-11-" + h + ".blogg.wpengine-cdn88.com"; } },
    { dom: "ms-telemetry-eu.com", ligner: "Microsoft-telemetri", plass: "midt i navnet, mellom v10 og events", lag: function (h) { return "v10." + h + ".events.data.ms-telemetry-eu.com"; } },
    { dom: "avsky-oppdatering.com", ligner: "antivirusets ryktesjekk", plass: "som en 40 tegn lang hash, der bare de første 24 er data", lag: function (h, r) { return h + hexT(16, r) + ".rykte.avsky-oppdatering.com"; } },
    { dom: "gstatic-cdn31.com", ligner: "Google-fonter", plass: "som fontversjon etter et vanlig ord", lag: function (h) { return "fonts-v" + h + ".gstatic-cdn31.com"; } },
    { dom: "s42ba.com", ligner: "Microsoft-CDN (bilde)", plass: "først, med .jpg etter, så navnet ligner et bildefilnavn", lag: function (h) { return h + ".jpg.microsoft.cdn-eu.s42ba.com"; } },
    { dom: "maps-cdn55.net", ligner: "kartfliser", plass: "som kartflis-ID etter zoomnivå", lag: function (h) { return "tile-z14-" + h + ".kart.maps-cdn55.net"; } }
  ];
  var HOPP_REKKE = [3, 0, 5, 7, 1, 8, 4, 2, 6];
  function hexT(n, r) { var x = ""; for (var i = 0; i < n; i++) x += "0123456789abcdef"[Math.floor(r() * 16)]; return x; }
  /* Finn nyttelasten i et navn: første løp på nøyaktig 24 hex-tegn som starter etter et skilletegn */
  function finnHexBit(etikett) {
    var m = etikett.match(/(^|[^0-9a-f])([0-9a-f]{24})/);
    if (!m) return null;
    var i = m.index + m[1].length;
    return [etikett.slice(0, i), m[2], etikett.slice(i + 24)];
  }
  function lagSpredtLogg() {
    var r = rng(4417), ut = [], t = 8 * 3600 + 2 * 60;
    function hex(n) { return hexT(n, r); }
    // Vanlig trafikk med mye som ser rart ut, men er legitimt: CDN- og videonavn, AD-oppslag (SRV),
    // HTTPS/AAAA-oppslag og antivirusets ryktesjekk med en hash i navnet.
    var AV = "AV";
    var vanlige = [
      ["10.0.44.10", "outlook.office365.com", "A"], ["10.0.44.37", "_ldap._tcp.dc._msdcs.bob.local", "SRV"], ["10.0.44.31", "outlook.office365.com", "A"],
      ["10.0.44.12", "www.finn.no", "HTTPS"], ["10.0.44.18", AV, "A"], ["10.0.44.31", "lunsjmeny.example", "A"],
      ["10.0.44.10", "r3---sn-uxaxjvh5gbxoupo5-5goe.googlevideo.com", "A"], ["10.0.44.12", "v10.events.data.microsoft.com", "A"], ["10.0.44.12", "images.finncdn.no", "AAAA"],
      ["10.0.44.37", "dc01.bob.local", "A"], ["10.0.44.18", "github.com", "A"], ["10.0.44.31", AV, "A"],
      ["10.0.44.12", "lunsjmeny.example", "A"], ["10.0.44.37", "a-0003.a-msedge.net", "A"], ["10.0.44.10", "teams.microsoft.com", "A"],
      ["10.0.44.18", "d2q8vx0m4kz1ab.cloudfront.net", "A"], ["10.0.44.31", "www.yr.no", "HTTPS"], ["10.0.44.37", "ctldl.windowsupdate.com", "A"],
      ["10.0.44.23", AV, "A"], ["10.0.44.12", "login.microsoftonline.com", "A"], ["10.0.44.10", "lunsjmeny.example", "A"],
      ["10.0.44.18", "objects.githubusercontent.com", "AAAA"], ["10.0.44.31", "www.sykkelklubben.example", "A"], ["10.0.44.10", "e7731.dscx.akamaiedge.net", "A"],
      ["10.0.44.10", "r5---sn-5goeen7k.googlevideo.com", "A"], ["10.0.44.37", "_kerberos._tcp.dc._msdcs.bob.local", "SRV"], ["10.0.44.12", AV, "A"],
      ["10.0.44.18", "api.github.com", "A"], ["10.0.44.10", "www.nrk.no", "HTTPS"], ["10.0.44.10", "i.ytimg.com", "A"], ["10.0.44.31", "fp2e7a.wpc.2be4.phicdn.net", "A"], ["10.0.44.18", "fonts.gstatic.com", "A"],
      ["10.0.44.10", "ocsp.digicert.com", "A"], ["10.0.44.18", "gfx.nrk.no", "AAAA"], ["10.0.44.37", AV, "A"],
      ["10.0.44.12", "outlook.office365.com", "A"], ["10.0.44.18", "www.yr.no", "A"], ["10.0.44.31", "teams.microsoft.com", "A"],
      ["10.0.44.10", "apresolve.spotify.com", "A"], ["10.0.44.31", "login.microsoftonline.com", "A"], ["10.0.44.18", AV, "A"],
      ["10.0.44.37", "v20.events.data.microsoft.com", "A"], ["10.0.44.12", "d1f8a6zq0b4wke.cloudfront.net", "A"], ["10.0.44.12", "s0.wp.com", "A"], ["10.0.44.31", "ocsp.digicert.com", "A"],
      ["10.0.44.10", AV, "A"], ["10.0.44.37", "teams.microsoft.com", "A"], ["10.0.44.18", "r1---sn-uxaxjvh5gbxoupo5-5goe.googlevideo.com", "AAAA"],
      ["10.0.44.37", "dc01.bob.local", "A"], ["10.0.44.23", "rr2---sn-uxaxjvh5gbxoupo5-5goe.googlevideo.com", "A"]
    ];
    var v = 0;
    function port() { return 49152 + Math.floor(r() * 16000); }
    function tid() { t += 120 + Math.floor(r() * 180); return klokke("26-Nov-2026", t, Math.floor(r() * 1000)); }
    function vanlig() { var x = vanlige[v++]; ut.push(linje(tid(), x[0], port(), x[1] === AV ? hex(40) + ".rykte.avsky.example" : x[1], x[2])); }
    var biter = [];
    for (var j = 0, nr = 0; j < HEMMELIG4.length; j += 10, nr++) biter.push(nr + "|" + HEMMELIG4.slice(j, j + 10));
    for (var k = 0; k < 3; k++) vanlig();
    biter.forEach(function (bit, i) {
      var h = HOPP[HOPP_REKKE[i % HOPP_REKKE.length]];
      ut.push(linje(tid(), "10.0.44.23", port(), h.lag(tilHex(xor(tekstBytes(bit), NOKKEL4)), r), i % 3 === 2 ? "AAAA" : "A"));
      for (var k = 0; k < 4 + (i % 3) && v < vanlige.length; k++) vanlig();
    });
    while (v < vanlige.length) vanlig();
    return ut;
  }

  var KJENTE = [["office365.com", "Microsoft 365"], ["microsoft.com", "Microsoft"], ["microsoftonline.com", "Microsoft-pålogging"],
    ["nrk.no", "NRK"], ["yr.no", "Yr"], ["finn.no", "Finn"], ["github.com", "GitHub"], ["githubusercontent.com", "GitHub"],
    ["cloudfront.net", "CDN (Amazon)"], ["akamaiedge.net", "CDN (Akamai)"],
    ["googlevideo.com", "YouTube-video"], ["a-msedge.net", "Microsoft (CDN)"], ["phicdn.net", "CDN (Edgio)"], ["digicert.com", "sertifikatsjekk (OCSP)"],
    ["windowsupdate.com", "Windows Update"], ["spotify.com", "Spotify"], ["finncdn.no", "Finn (bilder)"],
    ["bob.local", "internt AD"], ["avsky.example", "antivirus (ryktesjekk)"],
    ["ytimg.com", "YouTube (bilder)"], ["gstatic.com", "Google (statisk)"], ["wp.com", "WordPress"]];

  var SETT = [
    { navn: "Eksamen H2026", kort: "Klartekst, løpenummer og BEGIN/END", vansk: 1, linjer: H26, tunnel: ["telemetry.update-cache.io"], koding: "tekst", steg: "grunn",
      kilde: "Loggen er gjengitt fra eksamensoppgaven H2026 16. <a href=\"#fane=eksamen&amp;oppg=o-H2026-16\">Se oppgaven</a>. Dette er nivået du må kunne på eksamen.",
      vanlig: [["office365.com", "Microsoft 365"], ["microsoft.com", "Microsoft"], ["microsoftonline.com", "Microsoft-pålogging"], ["vg.no", "nyheter"], ["uio.no", "UiO"], ["wikipedia.org", "Wikipedia"]] },
    { navn: "Hex-kodet", kort: "Samme mønster, men kodet", vansk: 2, linjer: lagHexLogg(), tunnel: ["s.bildestat.example"], koding: "hex", steg: "grunn", dekod: function (l) { return hexTilTekst(l); },
      kilde: "Laget for guiden. Domenet er fiktivt (.example er reservert til eksempler). Her er dataene kodet som heksadesimal, så de ikke kan leses direkte. Mønsteret er ellers det samme som på eksamen.",
      vanlig: [["nrk.no", "NRK"], ["office365.com", "Microsoft 365"], ["microsoft.com", "Microsoft"], ["microsoftonline.com", "Microsoft-pålogging"], ["github.com", "GitHub"], ["yr.no", "Yr"]] },
    { navn: "Kryptert", kort: "Uleselig, tilfeldig port og tempo", vansk: 3, linjer: lagKryptertLogg(), tunnel: ["cdn-statik.example"], koding: "kryptert", steg: "kryptert", nokkel: NOKKEL3, kodenavn: "base32",
      bytes: function (l) { return b32Bytes(l); }, dekod: function (l) { return byteTekst(xor(b32Bytes(l), NOKKEL3)); },
      kilde: "<span class=\"tag\">Ikke pensum</span> Laget for guiden, med fiktive domener. Slik ser det ut når angriperen krypterer dataene først og ikke legger igjen løpenummer eller markører i klartekst.",
      vanlig: KJENTE },
    { navn: "Spredt og langsomt", kort: "Mange domener, få oppslag, flere timer", vansk: 4, linjer: lagSpredtLogg(), tunnel: HOPP.map(function (h) { return h.dom; }), koding: "hex", steg: "spredt", nokkel: NOKKEL4, kodenavn: "hex", finnBit: finnHexBit,
      bytes: function (l) { return hexBytes(l); }, dekod: function (l) { return byteTekst(xor(hexBytes(l), NOKKEL4)); },
      kilde: "<span class=\"tag\">Ikke pensum</span> Laget for guiden. Tunneldomenene er oppdiktet for å ligne kjente tjenester, og noen av dem kan tilfeldigvis finnes i virkeligheten, så ikke besøk dem. Et utdrag på et par timer med mye rotete, men legitim trafikk: i virkeligheten ville det stått tusenvis av vanlige oppslag mellom linjene.",
      vanlig: KJENTE }
  ];

  /* ---------- Analyse ---------- */
  function regDom(navn) { return navn.split(".").slice(-2).join("."); }
  function analyser(sett) {
    var rader = sett.linjer.map(function (raw) {
      var p = parse(raw);
      if (!p) return { raw: raw };
      sett.tunnel.forEach(function (d) { if (!p.tunnel && p.navn.slice(-d.length - 1) === "." + d) { p.tunnel = true; p.dom = d; } });
      if (p.tunnel) {
        var etikett = p.navn.slice(0, -p.dom.length - 1), m = etikett.match(/^(\d{4})-(.*)$/);
        if (m) { p.nr = m[1]; p.last = m[2]; } else if (sett.koding === "tekst") { p.last = etikett; p.ferdig = true; } else p.last = etikett;
        p.hopp = sett.tunnel.length > 1 ? sett.tunnel.indexOf(p.dom) : -1;
        var fb = sett.finnBit ? sett.finnBit(String(p.last)) : null;
        if (fb) { p.pre = fb[0]; p.bit = fb[1]; p.post = fb[2]; }
        else { p.pre = ""; p.bit = String(p.last).split(".")[0]; p.post = String(p.last).slice(p.bit.length); }
        if (sett.dekod) {
          p.klar = sett.dekod(p.bit);
          var km = p.klar.match(/^(\d+)\|(.*)$/);
          if (km) { p.klarNr = +km[1]; p.klarData = km[2]; } else p.klarData = p.klar;
        }
      } else {
        p.dom = regDom(p.navn);
        sett.vanlig.forEach(function (v) { var s = v[0]; if (!p.tjeneste && (p.navn === s || p.navn.slice(-s.length - 1) === "." + s)) p.tjeneste = v[1]; });
      }
      p.foran = p.navn.slice(0, -p.dom.length - 1);
      // «Langt tilfeldig navn»: minst 20 tegn foran domenet, og enten høy entropi eller en lang hex-streng (hasher, kodet data)
      p.lang = p.foran.replace(/\./g, "").length >= 20 && (entropi(p.foran) >= 3.3 || /[0-9a-f]{20,}/.test(p.foran));
      p.raw = raw;
      return p;
    });
    var per = {}, mist = null, dom = {};
    rader.forEach(function (r) {
      if (!r.klient) return;
      var k = per[r.klient] || (per[r.klient] = { n: 0, porter: {}, domener: {}, ukjente: {}, lange: 0 });
      k.n++; k.porter[r.port] = 1; k.domener[r.dom] = 1;
      if (!r.tjeneste) k.ukjente[r.dom] = 1;
      if (r.lang) k.lange++;
      if (r.tunnel) mist = r.klient;
      var d = dom[r.dom] || (dom[r.dom] = { n: 0, klienter: {}, unike: {}, lengde: 0, ent: 0, typer: {}, tunnel: !!r.tunnel, tjeneste: r.tjeneste });
      d.n++; d.klienter[r.klient] = 1; d.unike[r.navn] = 1; d.lengde += r.foran.length; d.ent += entropi(r.foran); d.typer[r.type] = 1;
    });
    var deler = rader.filter(function (r) { return r.nr != null; }).sort(function (a, b) { return a.nr < b.nr ? -1 : 1; });
    return { rader: rader, per: per, mist: mist, deler: deler, dom: dom, tunnel: rader.filter(function (r) { return r.tunnel; }) };
  }

  /* ---------- Stegene ---------- */
  var STEG = {
    grunn: [
      { id: "raa", tittel: "Råloggen", f: [],
        tekst: "Dette er en DNS-tjeners spørrelogg, slik den ser ut uten hjelp. Hver linje er ett oppslag: en maskin spør hva et navn peker på. Les gjennom og se om noe skiller seg ut før du går videre." },
      { id: "anatomi", tittel: "Én linje, felt for felt", f: ["anatomi"],
        tekst: "Først må du kunne lese én linje. Den sier <b>når</b>, <b>hvem som spør</b> (IP og kildeport), <b>hva det spørres etter</b> (navnet), <b>hva slags svar</b> som ønskes (A = IPv4-adresse) og <b>hvilken DNS-tjener</b> som tok imot spørsmålet. Fargene under gjelder bare denne forklaringen." },
      { id: "vanlig", tittel: "Det vanlige", f: ["vanlig"],
        tekst: "De fleste linjene er helt vanlige: e-post, Teams, nyheter og oppslagsverk. Disse er tonet ned og merket med tjenesten. Det som står igjen i full styrke, er det vi må se nærmere på." },
      { id: "klient", tittel: "Én klient skiller seg ut", f: ["vanlig", "klient"],
        tekst: "Tell oppslag per klient. Én maskin står for langt flere oppslag enn de andre, bruker <b>samme kildeport</b> hver gang og spør omtrent hvert sekund. Vanlige klienter bytter kildeport og spør etter ulike tjenester." },
      { id: "domene", tittel: "Samme ukjente domene", f: ["vanlig", "klient", "domene"],
        tekst: "Alle spørsmålene fra denne klienten ender på <b>samme domene</b>, som ingen andre bruker. Navnet later som det er telemetri eller statistikk, men det hører ikke til noen tjeneste virksomheten kjenner." },
      { id: "deler", tittel: "Nummer og nyttelast", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Delen foran domenet er ikke et vanlig vertsnavn. Den består av et <b>løpenummer</b> (0000, 0001 …) og en <b>nyttelast</b>: biten av dataene som sendes. Nummeret trengs fordi DNS-spørsmål kan komme fram i feil rekkefølge. Et navn kan maks være 253 tegn, og hver del mellom punktene maks 63, så en fil må deles opp i mange spørsmål." },
      { id: "samle", tittel: "Sett sammen filen", f: ["vanlig", "klient", "domene", "deler", "avslor"],
        tekst: "Sorter etter løpenummer og sett nyttelastene etter hverandre. Da får du igjen det som ble lekket." },
      { id: "hvorfor", tittel: "Hvorfor virker det?", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Klienten spør den interne DNS-tjeneren, som ikke vet svaret og sender spørsmålet videre ut på Internett. Til slutt havner det hos den <b>autoritative navnetjeneren</b> for domenet, og den eier angriperen. Dataene ligger i selve spørsmålet, så angriperen har dem allerede når spørsmålet kommer fram. Svaret er uvesentlig. Klienten trenger aldri å snakke direkte med angriperen, og brannmuren ser bare at den interne DNS-tjeneren gjør oppslag, noe den alltid gjør." },
      { id: "stopp", tittel: "Slik oppdager og stopper du det", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Det du nettopp gjorde for hånd, er det overvåkingen bør gjøre automatisk. Tegnene og tiltakene står under. Eksempelet er bevisst enkelt: neste nivå viser hva som skjer når angriperen forste å skjule seg." }
    ],
    kryptert: [
      { id: "raa", tittel: "Råloggen", f: [],
        tekst: "Samme type logg, men nå har angriperen gjort jobben skikkelig. Prøv metoden fra eksamen: finner du BEGIN/END, løpenummer, lesbar tekst eller en klient med samme kildeport?" },
      { id: "virkerikke", tittel: "Eksamensmetoden virker ikke lenger", f: ["vanlig"],
        tekst: "Tonet ned er kjente tjenester. Det som står igjen, har ingen av kjennetegnene fra eksamen. Dataene er <b>kryptert før de sendes</b>, så selv den som finner kanalen, kan ikke lese dem uten nøkkelen. Løpenummeret finnes fortsatt, men ligger inne i den krypterte biten." },
      { id: "entropi", tittel: "Mål lengde og tilfeldighet", f: ["vanlig", "domene"],
        tekst: "Kryptert data ser helt tilfeldig ut. Et mål på det er <b>entropi</b>: hvor mange bit informasjon hvert tegn bærer i snitt. Vanlige navn er korte og består av ord. Også CDN-navn ser tilfeldige ut, men de er korte og kjente. Tunnelnavnene er både lange og tilfeldige." },
      { id: "klient", tittel: "Én klient, ett domene, bare unike navn", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Ingen spør to ganger etter samme navn, så hvert oppslag går helt ut til angriperens navnetjener. Bare én klient bruker domenet. Den ser ellers vanlig ut: den bruker Outlook og Teams som alle andre." },
      { id: "vite", tittel: "Hva kan forsvareren vite?", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Med god kryptering har du nå funnet kanalen og klienten, men ikke innholdet. Da må du gå ut fra det verste: at alt klienten hadde tilgang til, kan ha lekket. TXT-oppslagene er et tegn på at kanalen også kan gå andre veien, med kommandoer i svarene." },
      { id: "knekk", tittel: "Knekk krypteringen selv", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Her har angriperen valgt den enkleste krypteringen som finnes, så du kan øve: hver byte er XOR-et med <b>samme hemmelige byte</b>. Det gir bare 256 mulige nøkler. Dekod først base32, og prøv så nøkler til teksten blir lesbar." },
      { id: "avslor", tittel: "Klarteksten i loggen", f: ["vanlig", "klient", "domene", "deler", "avslor"],
        tekst: "Med nøkkelen kan hver bit leses. <b>Hold musepekeren over en kryptert bit</b> i loggen for å se klarteksten på samme sted (på mobil: trykk på biten). Nummeret først i klarteksten viser rekkefølgen, som ikke er den samme som i loggen." }
    ],
    spredt: [
      { id: "raa", tittel: "Råloggen", f: [],
        tekst: "Et par timer med vanlig, rotete trafikk: CDN- og videonavn med tilfeldige tegn, oppslag mot domenekontrolleren og antivirusets ryktesjekk med en hash i navnet. Et sted i mellom ligger ni biter, spredt over ni domener som later som de er YouTube, Akamai, WordPress, Microsoft og antivirus. Ser du noe mistenkelig?" },
      { id: "perdomene", tittel: "Hvert domene ser uskyldig ut", f: ["vanlig"],
        tekst: "En enkel regel varsler når én klient gjør mange oppslag mot samme domene. Her får hvert tunneldomene bare ett eller to oppslag, langt under enhver terskel. Ukjente domener finnes også i vanlig trafikk, som lunsjmenyen som mange bruker." },
      { id: "perklient", tittel: "Snu blikket: se per klient", f: ["vanlig", "klient"],
        tekst: "Lange, tilfeldige navn finnes hos nesten alle her: video, CDN og antivirus. Mønsteret dukker opp først når du samler alt én klient har gjort over tid og ser på <b>ukjente domener som ingen andre bruker</b>. Én maskin har ni slike, alle med lange tilfeldige navn." },
      { id: "forkledd", tittel: "Domener i forkledning", f: ["vanlig", "klient", "domene"],
        tekst: "Ved første øyekast ser oppslagene ut som YouTube, bilder, blogg, telemetri og antivirus. Les navnet <b>bakfra</b>: det som bestemmer hvem som svarer, er de to siste leddene (<code>cdn45772.com</code>), ikke ordet foran (<code>youtube</code>). Hvem som helst kan registrere et domene og lage underdomener som heter hva som helst. Nyttelasten ligger dessuten et nytt sted hver gang, så en regel som bare ser på første ledd, bommer." },
      { id: "hopp", tittel: "Frekvenshopping mellom domener", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Rekkefølgen av domener er ikke tilfeldig for angriperen. Den styres av en <b>nøkkel</b> som klienten og angriperen deler, slik frekvenshopping i radio bytter frekvens etter et mønster bare sender og mottaker kjenner. Hver navnetjener får bare noen få biter, men alle leverer til samme innsamler." },
      { id: "knekk", tittel: "Knekk krypteringen selv", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Også her er krypteringen enkel, så du kan øve: hex-koding og XOR med én byte. Det er en annen nøkkel enn på nivå 3." },
      { id: "avslor", tittel: "Klarteksten og rekkefølgen", f: ["vanlig", "klient", "domene", "deler", "avslor"],
        tekst: "<b>Hold musepekeren over en bit</b> i loggen (på mobil: trykk) for å se klarteksten. Nummeret først i hver bit forteller angriperens innsamler hvor biten hører hjemme, uansett hvilket domene den kom via." },
      { id: "omfang", tittel: "Omfanget: fra eksamen til virkeligheten", f: ["vanlig", "klient", "domene", "deler"],
        tekst: "Eksamensloggen er nivå 1: et bevisst banalt eksempel som kan løses med blyant. Ekte angrep ligner mer på nivå 3 og 4, eller går enda lenger. Prinsippet er det samme hele veien: dataene ligger i spørsmålet, og angriperen eier navnetjeneren." }
    ]
  };

  function el(tag, a, c) { return IN.el(tag, a, c); }
  function span(cls, t) { return el("span", { class: cls, text: t }); }
  function chip(cls, t) { return el("span", { class: "dt-chip " + cls, text: t }); }
  function tabell(hoder, rader) {
    var t = el("table", { class: "dt-tab" }), tr = el("tr");
    hoder.forEach(function (h) { tr.appendChild(el("th", { text: h })); });
    t.appendChild(el("thead", {}, [tr]));
    var tb = el("tbody");
    rader.forEach(function (r) { var x = el("tr", r.cls ? { class: r.cls } : {}); r.c.forEach(function (c) { x.appendChild(el("td", typeof c === "string" ? { text: c } : {}, typeof c === "string" ? null : c)); }); tb.appendChild(x); });
    t.appendChild(tb);
    return el("div", { class: "dt-tabwrap" }, [t]);
  }
  function kort(tittel, html) { return el("div", { class: "dt-kort" }, [el("h6", { text: tittel }), el("ul", { html: html })]); }
  function ikkePensum(html) { return el("p", { class: "small muted", html: "<span class=\"tag\">Ikke pensum</span> " + html }); }
  function komma(x, d) { return x.toFixed(d).replace(".", ","); }
  function flyt(bokser, aria) {
    var f = el("div", { class: "dt-flyt", role: "img", "aria-label": aria });
    bokser.forEach(function (b, i) {
      var inn = Array.isArray(b[1]) ? el("div", { class: "dt-chips" }, b[1].map(function (x) { return chip(b[0], x); })) : chip(b[0], b[1]);
      f.appendChild(el("div", { class: "dt-boks dt-" + b[3] }, [inn, el("div", { class: "small", text: b[2] })]));
      if (i < bokser.length - 1) f.appendChild(el("div", { class: "dt-pil", "aria-hidden": "true", text: "↓" }));
    });
    return f;
  }
  function sekunder(tid) { var m = tid.match(/(\d\d):(\d\d):(\d\d)\.(\d+)/); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000 : 0; }

  /* Panelene per steg. ctx = { A, sett, tilstand, tegn } */
  var PANEL = {
    raa: function (p, c) {
      p.appendChild(el("p", { class: "dt-q-spm", text: "Gjett: hvilken klient er mistenkelig?" }));
      var rad = el("div", { class: "dt-gjett" });
      Object.keys(c.A.per).sort().forEach(function (k) {
        var b = el("button", { class: "btn sm", type: "button", text: k, "aria-pressed": c.tilstand.gjettet === k ? "true" : "false" });
        b.addEventListener("click", function () { c.tilstand.gjettet = k; c.tegn(); });
        rad.appendChild(b);
      });
      p.appendChild(rad);
      var g = c.tilstand.gjettet;
      if (g) {
        var ok = g === c.A.mist;
        p.appendChild(el("p", { class: "dt-svar " + (ok ? "ok" : "feil"), text: ok ? "Riktig. Gå videre for å se hvordan du kan vite det." : g + " ser vanlig ut. Gå videre, så finner vi den sammen." }));
      }
    },
    anatomi: function (p, c) {
      var r = c.A.rader[0];
      var felt = [
        ["c-tid", r.tid, "Tidspunktet, med millisekunder. Nyttig når du ser hvor tett spørsmålene kommer."],
        ["c-kl", r.klient + "#" + r.port, "Klientens IP-adresse og kildeport. Samme kildeport i mange spørsmål tyder på ett og samme program."],
        ["c-q", r.navn, "Navnet det spørres etter. Det er her en tunnel gjemmer dataene."],
        ["c-type", r.type, "Posttypen. A ber om en IPv4-adresse."],
        ["c-srv", r.tjener, "Den interne DNS-tjeneren som tok imot spørsmålet og videresender det."]
      ];
      var dl = el("dl", { class: "dt-anatomi" });
      felt.forEach(function (x) { dl.appendChild(el("dt", {}, [chip(x[0], x[1])])); dl.appendChild(el("dd", { text: x[2] })); });
      p.appendChild(dl);
    },
    vanlig: null,
    klient: function (p, c) {
      var A = c.A;
      var rader = Object.keys(A.per).sort().map(function (k) {
        var x = A.per[k], np = Object.keys(x.porter).length;
        return { cls: k === A.mist ? "dt-tab-mist" : "", c: [k, String(x.n), np === 1 ? "samme hver gang" : np + " ulike", Object.keys(x.domener).join(", ")] };
      });
      p.appendChild(tabell(["Klient", "Oppslag", "Kildeport", "Domener"], rader));
      if (c.sett.steg === "kryptert") {
        var d = A.dom[c.sett.tunnel[0]];
        p.appendChild(el("p", { class: "small", text: d.n + " oppslag mot " + c.sett.tunnel[0] + ", " + Object.keys(d.unike).length + " ulike navn. Vanlige tjenester får mange spørsmål etter de samme få navnene, og svarene lagres en stund (caching), så de samme navnene sjelden må spørres om igjen." }));
      }
    },
    domene: function (p, c) {
      p.appendChild(el("p", { class: "small", html: "Domenet <span class=\"dt-chip c-dom\">" + c.sett.tunnel[0] + "</span> brukes bare av " + c.A.mist + ". Et oppslag i virksomhetens liste over kjente tjenester ville ikke gitt treff." }));
    },
    deler: function (p, c) { PANEL._deler(p, c, false); },
    samle: function (p, c) { PANEL._deler(p, c, true); },
    _deler: function (p, c, alt) {
      var hex = c.sett.koding === "hex", A = c.A;
      var rr = A.deler.map(function (d) { return { c: [chip("c-nr", d.nr), chip("c-last", d.last)].concat(hex ? [hexTilTekst(d.last)] : []) }; });
      var hoder = hex ? ["Nr.", "Nyttelast (hex)", "Som tekst"] : ["Nr.", "Nyttelast"];
      if (!alt) {
        p.appendChild(tabell(hoder, rr.slice(0, 3).concat([{ c: ["…", "…"].concat(hex ? ["…"] : []) }])));
        p.appendChild(el("p", { class: "small", text: hex ? "Nyttelasten består bare av tegnene 0–9 og a–f: det er heksadesimal. To tegn er én byte, så 24 tegn er 12 byte. Tredje kolonne viser hva bitene blir når de leses som tekst." :
          "Her er dataene ikke kodet, så du kan lese dem direkte: vertsnavn, bruker, passord, database, domene, tjenestekonto og en nøkkel. BEGIN og END markerer start og slutt på filen dbcreds.txt." }));
        return;
      }
      p.appendChild(tabell(hoder, rr));
      var samlet = hex ? hexTilTekst(A.deler.map(function (d) { return d.last; }).join("")) : A.deler.map(function (d) { return d.last; }).join("\n");
      if (hex) p.appendChild(el("p", { class: "small dt-hint", text: "Hold musepekeren over en hex-bit i loggen for å se teksten på samme sted (på mobil: trykk på biten)." }));
      p.appendChild(el("p", { class: "small", html: "<b>Resultatet</b>" + (hex ? " (hex-strengene satt sammen og dekodet):" : " (én del per linje):") }));
      p.appendChild(el("pre", { class: "dt-fil mono", text: samlet }));
      p.appendChild(el("p", { class: "small", html: hex ? "Kodingen skjuler ingenting for den som vet hva man ser etter, men den gjør at et ord som «budsjett» ikke dukker opp i et enkelt søk i loggen." :
        "Filen inneholder påloggingsdata til produksjonsdatabasen. <code>sa</code> er standard administratorkonto i SQL Server, og <code>svcacct-backup</code> er en tjenestekonto som typisk kan lese alt. «Sommer2026» er et svakt passord. Linjen <code>report-complete</code> til slutt har ikke løpenummer: den er en melding om at overføringen er ferdig." }));
    },
    hvorfor: function (p, c) {
      var t = c.sett.tunnel[0];
      p.appendChild(flyt([["c-mist", "Klient " + c.A.mist, "spør etter 0003-….", "innenfor"], ["c-srv", "Intern DNS 10.0.0.53", "vet ikke svaret, spør videre", "innenfor"], ["c-type", "Brannmur", "DNS ut fra DNS-tjeneren er tillatt", "grense"], ["c-q", "Rot og ." + t.split(".").pop() + "-tjenerne", "peker videre til domenets navnetjener", "ute"], ["c-dom", "Autoritativ navnetjener for " + regDom(t), "eid av angriperen: leser dataene i spørsmålet", "ute"]],
        "Klienten spør den interne DNS-tjeneren, som spør videre gjennom brannmuren til angriperens autoritative navnetjener"));
      p.appendChild(el("p", { class: "small", html: "<b>Skjult kanal:</b> DNS er laget for å slå opp navn, ikke for å bære data. Når den brukes til å frakte informasjon den ikke var laget for, kalles det en skjult kanal (covert channel)." }));
    },
    stopp: function (p) {
      p.appendChild(el("div", { class: "dt-to" }, [
        kort("Tegn i loggen", "<li>Mange spørsmål fra én klient mot ett domene på kort tid</li><li>Lange, tilfeldige eller nummererte underdomener (høy entropi)</li><li>Samme kildeport i hele serien</li><li>Et domene ingen andre i virksomheten bruker, gjerne nyregistrert</li><li>Mange svar med NXDOMAIN («finnes ikke»), eller TXT-oppslag</li>"),
        kort("Tiltak", "<li>Bare de interne DNS-tjenerne får spørre ut på port 53. Klientene må bruke dem</li><li>Logg og overvåk DNS-spørsmål, også volum per klient og domene</li><li>DNS-filtrering: blokker kjente skadelige og nyregistrerte domener</li><li>Undersøk og isoler klienten. Lekkasjen betyr at den allerede er kompromittert</li><li>Bytt alle passord og nøkler som lå i den lekkede filen</li>")
      ]));
      p.appendChild(ikkePensum("Entropi, nyregistrerte domener, TXT-oppslag og DNS-filtrering bygger på generell kunnskap, ikke på kursmaterialet. Kjernen fra kurset er at dataene ligger i spørsmålet og at angriperen må eie den autoritative navnetjeneren."));
    },

    /* Nivå 3 */
    virkerikke: function (p, c) {
      p.appendChild(tabell(["Kjennetegn", "Eksamen (nivå 1)", "Her"], [
        { c: ["Lesbar tekst, BEGIN/END", "Ja", "Nei: kryptert, så kodet med a–z og 2–7"] },
        { c: ["Løpenummer først i navnet", "Ja (0000, 0001 …)", "Nei: skjult i den krypterte biten"] },
        { c: ["Samme kildeport", "Ja, hver gang", "Nei: ny port hver gang, som alle andre"] },
        { c: ["Jevnt tempo", "Omtrent hvert sekund", "Tilfeldige pauser"] },
        { c: ["Bare A-oppslag", "Ja", "Nei: blanding av A og TXT"] }
      ]));
      var r = c.A.tunnel[0], b = b32Bytes(r.last.split(".")[0]).slice(0, 16);
      p.appendChild(el("p", { class: "small", html: "<b>Prøv å dekode én bit.</b> Tegnene a–z og 2–7 er base32, en koding som passer i DNS-navn fordi den bare bruker bokstaver og tall og tåler at store og små bokstaver blandes. Dekodet blir den første biten:" }));
      p.appendChild(el("pre", { class: "dt-fil mono", text: b.map(function (x) { return ("0" + x.toString(16)).slice(-2); }).join(" ") + "\n" + b.map(function (x) { return x >= 32 && x < 127 ? String.fromCharCode(x) : "·"; }).join("") }));
      p.appendChild(el("p", { class: "small", text: "Det ser ut som tilfeldige byte. Med god kryptering stopper det her. (Her er krypteringen enkel, så du får knekke den selv i steg 6.)" }));
    },
    entropi: function (p, c) {
      var A = c.A;
      var rader = Object.keys(A.dom).map(function (d) { return [d, A.dom[d]]; })
        .sort(function (a, b) { return b[1].lengde / b[1].n - a[1].lengde / a[1].n; })
        .map(function (x) {
          var d = x[1];
          return { cls: d.tunnel ? "dt-tab-mist" : "", c: [d.tunnel ? chip("c-dom", x[0]) : x[0], String(d.n), String(Object.keys(d.klienter).length), komma(d.lengde / d.n, 0), komma(d.ent / d.n, 1), d.tunnel ? "ukjent" : d.tjeneste || "ukjent"] };
        });
      p.appendChild(tabell(["Domene", "Oppslag", "Klienter", "Snittlengde foran", "Entropi (bit/tegn)", "Tjeneste"], rader));
      p.appendChild(el("p", { class: "small", text: "«Foran» er det som står foran domenet, for eksempel d3k9x2m7q1z8f i d3k9x2m7q1z8f.cloudfront.net. Korte navn kan ikke få høy entropi uansett, så lengde og entropi må ses sammen. Engelsk tekst ligger rundt 4 bit per tegn, helt tilfeldig base32 nærmer seg 5." }));
      p.appendChild(ikkePensum("Entropi og slike mål står ikke i kursmaterialet."));
    },
    vite: function (p, c) {
      var A = c.A, tl = A.tunnel, dt = sekunder(tl[tl.length - 1].tid) - sekunder(tl[0].tid);
      var byte = tl.reduce(function (s, r) { return s + Math.floor(r.foran.replace(/\./g, "").length * 5 / 8); }, 0);
      var perDogn = byte / Math.max(dt, 1) * 86400;
      p.appendChild(el("p", { class: "small", html: "<b>Hvor mye kan lekke?</b> " + tl.length + " oppslag på " + Math.round(dt) + " sekunder bar omtrent " + byte + " byte. I samme tempo blir det rundt <b>" + komma(perDogn / 1e6, 1) + " MB i døgnet</b>. Det er tregt for store filer, men mer enn nok til passord, nøkler og et kundeutdrag." }));
      p.appendChild(el("div", { class: "dt-to" }, [
        kort("Det du vet", "<li>Hvilken klient som er kompromittert</li><li>Hvilket domene og når</li><li>Omtrent hvor mye som ble sendt</li>"),
        kort("Det du ikke vet", "<li>Hva som ble sendt</li><li>Om svarene inneholdt kommandoer</li><li>Om andre maskiner gjør det samme, mer forsiktig</li>")
      ]));
      p.appendChild(ikkePensum("Kryptert tunnelering og volumregning er utenfor kursmaterialet. Poenget for eksamen: tunnelen kan finnes uten å lese innholdet."));
    },

    knekk: function (p, c) {
      var sett = c.sett, A = c.A, t = c.tilstand;
      if (t.nokkel == null) t.nokkel = 0;
      var forste = A.tunnel.slice().sort(function (a, b) { return a.klarNr - b.klarNr; }).slice(0, 2);
      var bytes = forste.map(function (r) { return sett.bytes(r.bit); });
      p.appendChild(el("p", { class: "small", html: "<b>1. Dekod " + sett.kodenavn + ".</b> De to første bitene blir disse bytene (vist som hex):" }));
      p.appendChild(el("pre", { class: "dt-fil mono", text: bytes.map(function (b) { return tilHex(b).replace(/(..)/g, "$1 ").trim(); }).join("\n") }));
      p.appendChild(el("p", { class: "small", html: "<b>2. Prøv en nøkkel.</b> Hver byte XOR-es med nøkkelen. Dra i glidebryteren eller la maskinen prøve alle 256." }));
      var rad = el("div", { class: "dt-knekk" });
      var glid = el("input", { type: "range", min: "0", max: "255", step: "1", value: String(t.nokkel), "aria-label": "Nøkkel (0 til 255)" });
      var vis = el("output", { class: "dt-nokkel mono" });
      var alle = el("button", { class: "btn sm", type: "button", text: "Prøv alle 256" });
      rad.appendChild(glid); rad.appendChild(vis); rad.appendChild(alle);
      p.appendChild(rad);
      var ut = el("pre", { class: "dt-fil mono dt-knekk-ut", "aria-live": "polite" });
      p.appendChild(ut);
      var topp = el("div", { class: "dt-gjett" });
      p.appendChild(topp);
      var svar = el("p", { class: "dt-svar" });
      p.appendChild(svar);
      function oppdater() {
        var k = t.nokkel;
        glid.value = String(k);
        vis.textContent = k + " (0x" + ("0" + k.toString(16)).slice(-2) + ")";
        ut.textContent = bytes.map(function (b) { return byteTekst(xor(b, k)); }).join("\n");
        var ok = k === sett.nokkel;
        svar.className = "dt-svar " + (ok ? "ok" : "");
        svar.hidden = !ok;
        svar.textContent = ok ? "Knekt! Nøkkelen er " + k + ". Gå videre for å se klarteksten i loggen." : "";
      }
      glid.addEventListener("input", function () { t.nokkel = +glid.value; oppdater(); });
      alle.addEventListener("click", function () {
        var res = [];
        var alt = [].concat.apply([], bytes);
        for (var k = 0; k < 256; k++) { var x = xor(alt, k); res.push([k, lesbarhet(x), poeng(x)]); }
        res.sort(function (a, b) { return b[2] - a[2] || b[1] - a[1]; });
        IN.clear(topp);
        topp.appendChild(el("span", { class: "small", text: "Mest lesbare: " }));
        res.slice(0, 3).forEach(function (x) {
          var b = el("button", { class: "btn sm", type: "button", text: "nøkkel " + x[0] + " · " + Math.round(x[1] * 100) + " % lesbart" });
          b.addEventListener("click", function () { t.nokkel = x[0]; oppdater(); });
          topp.appendChild(b);
        });
        t.nokkel = res[0][0]; oppdater();
      });
      oppdater();
      p.appendChild(el("p", { class: "small muted", html: "<b>Øv selv:</b> I verktøyet CyberChef kan du lime inn en bit og bruke «From " + (sett.kodenavn === "hex" ? "Hex" : "Base32") + "» og så «XOR Brute Force». <span class=\"tag\">Ikke pensum</span>" }));
      p.appendChild(el("p", { class: "callout small", html: "<b>Her er krypteringen enkel, så du kan øve.</b> I virkeligheten bruker tunnelverktøy gjerne moderne kryptering som AES med 128 eller 256 bits nøkkel. Da finnes 2<sup>128</sup> mulige nøkler eller flere, og å prøve alle er praktisk umulig. Det som er igjen for forsvareren, er metadata: hvem, når, hvor ofte og hvor mye." }));
    },
    avslor: function (p, c) {
      var A = c.A, fler = c.sett.tunnel.length > 1;
      var sortert = A.tunnel.slice().sort(function (a, b) { return a.klarNr - b.klarNr; });
      p.appendChild(el("p", { class: "small dt-hint", text: "Hold musepekeren over en bit i loggen for å se klarteksten på samme sted. På mobil: trykk på biten." }));
      p.appendChild(tabell(["Nr.", "Kom som oppslag nr."].concat(fler ? ["Via domene"] : []).concat(["Klartekst"]), sortert.map(function (r) {
        return { c: [chip("c-nr", String(r.klarNr)), String(A.tunnel.indexOf(r) + 1)].concat(fler ? [r.dom] : []).concat([chip("c-last", r.klarData)]) };
      })));
      p.appendChild(el("p", { class: "small", html: "<b>Satt sammen i riktig rekkefølge:</b>" }));
      p.appendChild(el("pre", { class: "dt-fil mono", text: sortert.map(function (r) { return r.klarData; }).join("") }));
      p.appendChild(el("p", { class: "small muted", text: "Husk: dette gikk bare fordi krypteringen var laget for å knekkes. Med ekte kryptering ville tabellen over vært tom." }));
      if (fler) {
        p.appendChild(kort("Selv dekryptert kan det være vanskelig å nøste i", "<li><b>Blandet nyttelast:</b> bitene fra flere filer flettes sammen, og innsamleren skiller dem etter egne regler eller skilletegn som bare angriperen kjenner.</li><li><b>Redundans:</b> samme bit sendes flere ganger via ulike domener, eller hver bit bærer litt av flere filer, så noen tapte oppslag ikke ødelegger noe.</li><li><b>Ingen fasit i loggen:</b> uten reglene for å sette sammen ser du bare løsrevne bruddstykker, selv om du kan lese hvert av dem.</li>"));
        p.appendChild(ikkePensum("Poenget er bare å forstå omfanget: å finne ut nøyaktig hva som lekket, kan bli svært vanskelig. Derfor går man i praksis ut fra alt den kompromitterte maskinen hadde tilgang til."));
      }
    },

    /* Nivå 4 */
    perdomene: function (p, c) {
      var A = c.A, terskel = 20;
      var rader = Object.keys(A.dom).map(function (d) { return [d, A.dom[d]]; })
        .sort(function (a, b) { return b[1].n - a[1].n || (a[0] < b[0] ? -1 : 1); })
        .map(function (x) { var d = x[1]; return { c: [x[0], String(d.n), String(Object.keys(d.klienter).length), d.tjeneste || "ukjent", d.n > terskel ? "ja" : "nei"] }; });
      p.appendChild(tabell(["Domene", "Oppslag", "Klienter", "Tjeneste", "Over " + terskel + "?"], rader));
      p.appendChild(el("p", { class: "small", text: "Ingen rad slår ut. De ukjente domenene med ett oppslag hver drukner blant vanlige tjenester og lunsjmenyen. Tabellen kan ikke vise hva som er tunnel, så her er ingen rad markert." }));
    },
    perklient: function (p, c) {
      var A = c.A;
      var rader = Object.keys(A.per).sort().map(function (k) {
        var x = A.per[k], uk = Object.keys(x.ukjente);
        var alene = uk.filter(function (d) { return Object.keys(A.dom[d].klienter).length === 1; });
        var langeAlene = A.rader.filter(function (r) { return r.klient === k && r.lang && alene.indexOf(r.dom) >= 0; }).length;
        return { cls: k === A.mist ? "dt-tab-mist" : "", c: [k, String(x.n), String(x.lange), String(uk.length), String(alene.length), String(langeAlene), alene.length ? alene.join(", ") : "–"] };
      });
      p.appendChild(tabell(["Klient", "Oppslag", "Lange tilfeldige navn", "Ukjente domener", "Ukjente bare denne bruker", "…med lange tilfeldige navn", "Hvilke"], rader));
      p.appendChild(el("p", { class: "small", text: "«Lange tilfeldige navn» er navn med minst 20 tegn foran domenet som enten har høy entropi eller er en lang hex-streng. Hver kolonne for seg slår ut hos flere: video, CDN og antivirus gir lange tilfeldige navn, og lunsjmenyen og sykkelklubben er ukjente domener. Det er kombinasjonen, mange ukjente domener som bare én klient bruker og som alle har lange tilfeldige navn, som skiller seg ut." }));
    },
    forkledd: function (p, c) {
      var A = c.A;
      p.appendChild(tabell(["Oppslaget", "Later som", "Egentlig domene", "Nyttelasten ligger"], A.tunnel.map(function (r) {
        var h = HOPP.filter(function (x) { return x.dom === r.dom; })[0];
        var navn = el("span", { class: "mono" }, [document.createTextNode(r.pre), chip("c-last", r.bit.slice(0, 6) + "…"), document.createTextNode(r.post + "." + r.dom)]);
        return { c: [navn, h.ligner, chip("c-dom", r.dom), h.plass] };
      })));
      p.appendChild(el("p", { class: "small", html: "<b>Kontrast:</b> loggen har også ekte oppslag som ser like rare ut, som <code>i.ytimg.com</code> (YouTube-bilder), <code>fonts.gstatic.com</code> og <code>rr2---sn-….googlevideo.com</code>. Forskjellen er det registrerte domenet bakerst, ikke hvordan navnet ser ut foran." }));
      p.appendChild(el("p", { class: "small", html: "<b>Hva med en URL som <code>microsoft.cdn-eu.s42ba.com/cdn/&lt;data&gt;.jpg</code>?</b> Da ser DNS-loggen bare <code>microsoft.cdn-eu.s42ba.com</code>, og gjerne bare én gang, fordi svaret blir hurtigbufret. Stien <code>/cdn/&lt;data&gt;.jpg</code> sendes kryptert inne i HTTPS-forespørselen og havner aldri i DNS. Det er eksfiltrering over HTTPS, en annen kanal, og den må letes etter i proxy- eller brannmurlogger. I en DNS-tunnel må alt ligge i selve navnet. Derfor står dataene i <code>&lt;data&gt;.jpg.microsoft.cdn-eu.s42ba.com</code> i loggen over, der <code>.jpg</code> bare er et ledd i navnet. Hvert ledd kan være maks 63 tegn." }));
      p.appendChild(ikkePensum("Lookalike-domener og plassering av nyttelast er utenfor kursmaterialet. Poenget er at det ikke finnes ett fast sted å lete, og at et kjent ord i navnet ikke sier noe om hvem som eier domenet."));
    },
    hopp: function (p, c) {
      var A = c.A;
      p.appendChild(tabell(["Tid", "Domene", "Bit (hex)"], A.tunnel.map(function (r) {
        return { c: [r.tid.split(" ")[1].slice(0, 5), chip("c-dom", r.dom), chip("c-last", r.bit.slice(0, 12) + "…")] };
      })));
      var t0 = sekunder(A.tunnel[0].tid), t1 = sekunder(A.tunnel[A.tunnel.length - 1].tid);
      p.appendChild(el("p", { class: "small", text: A.tunnel.length + " biter på " + komma((t1 - t0) / 3600, 1) + " timer, fordelt på " + c.sett.tunnel.length + " domener. Ett domene får sjelden to biter etter hverandre." }));
      p.appendChild(flyt([
        ["c-mist", "Klient " + A.mist, "nøkkelen bestemmer neste domene", "innenfor"],
        ["c-srv", "Intern DNS 10.0.0.53", "videresender som vanlig", "innenfor"],
        ["c-dom", c.sett.tunnel, c.sett.tunnel.length + " autoritative navnetjenere, alle eid av angriperen", "ute"],
        ["c-last", "Angriperens innsamler", "setter bitene i riktig rekkefølge og dekrypterer", "ute"]
      ], "Klienten sender biter via den interne DNS-tjeneren til " + c.sett.tunnel.length + " ulike navnetjenere som alle leverer til samme innsamler"));
    },
    omfang: function (p) {
      p.appendChild(tabell(["Nivå", "Slik ser dataene ut", "Hva avslører det", "Hva du får vite"], [
        { c: ["1 · Eksamen", "Klartekst med løpenummer og BEGIN/END", "Å lese loggen for hånd", "Alt som lekket"] },
        { c: ["2 · Hex", "Kodet, ellers som nivå 1", "Samme mønster, og dekoding", "Alt, etter dekoding"] },
        { c: ["3 · Kryptert", "Tilfeldige tegn, tilfeldig port og tempo", "Lange tilfeldige navn mot ett ukjent domene", "At noe lekker, og omtrent hvor mye"] },
        { c: ["4 · Spredt", "Få oppslag per domene, mange domener, timer", "Samlet bilde per klient over tid", "At klienten er kompromittert"] }
      ]));
      p.appendChild(el("div", { class: "dt-to" }, [
        kort("Enda vanskeligere", "<li>Kryptert DNS (DoH) rett ut til en offentlig tjeneste: den interne DNS-loggen ser ingenting, bare HTTPS-trafikk</li><li>Dataene kodet som vanlige ord, så entropien blir lav</li><li>Spredt over mange maskiner og flere uker</li><li>Ekte domener som angriperen har tatt over, i stedet for nye</li>"),
        kort("Det som fortsatt virker", "<li>All DNS må gå via egne tjenere. Blokker DNS og kjente DoH-tjenester rett ut</li><li>Normalbilde per klient over tid, ikke bare terskler per domene</li><li>Varsle på domener virksomheten aldri har sett før</li><li>Overvåking på selve maskinen: hvilket program som sender</li><li>Minst mulig tilgang, så en kompromittert klient har lite å lekke</li>")
      ]));
      p.appendChild(ikkePensum("Nivå 3 og 4 og alt i denne tabellen er utenfor kursmaterialet. På eksamen holder det å kjenne igjen nivå 1 og forklare hvorfor det virker."));
    }
  };

  var teller = 0;
  IN.dnsTunnel = function (host) {
    host = typeof host === "string" ? IN.qs(host) : host;
    if (!host) return;
    var nivaa = 0, sett = SETT[0], A = analyser(sett), steg = 0, tilstand = {};
    function stegListe() { return STEG[sett.steg]; }
    var rot = el("div", { class: "dt" });
    host.appendChild(rot);

    // Nivåvelger
    var velg = el("div", { class: "dt-velg", role: "group", "aria-label": "Velg vanskelighetsgrad" });
    var nivaaKnapper = SETT.map(function (s, i) {
      var prikker = ""; for (var k = 1; k <= 4; k++) prikker += k <= s.vansk ? "●" : "○";
      var b = el("button", { class: "dt-niva", type: "button", "aria-pressed": i === 0 ? "true" : "false" }, [
        el("span", { class: "dt-niva-topp" }, [el("b", { text: "Nivå " + (i + 1) }), el("span", { class: "dt-vansk", "aria-hidden": "true", text: prikker })]),
        el("span", { class: "dt-niva-navn", text: s.navn }),
        el("span", { class: "dt-niva-kort", text: s.kort })
      ]);
      b.addEventListener("click", function () { byttNivaa(i, true); });
      velg.appendChild(b);
      return b;
    });
    rot.appendChild(velg);
    var kilde = el("p", { class: "small muted dt-kilde" });
    rot.appendChild(kilde);

    // Navigasjon øverst, står fast mens man leser loggen
    var nav = el("div", { class: "dt-nav" });
    var bForr = el("button", { class: "btn sm", type: "button", "aria-label": "Forrige steg" }, [el("span", { "aria-hidden": "true", text: "←" }), el("span", { class: "dt-nav-tekst", text: " Forrige" })]);
    var prikker = el("ol", { class: "dt-prikker", "aria-label": "Steg" });
    var tellr = el("span", { class: "dt-teller small", "aria-live": "polite" });
    var bNeste = el("button", { class: "btn sm dt-neste", type: "button" });
    nav.appendChild(bForr); nav.appendChild(prikker); nav.appendChild(tellr); nav.appendChild(bNeste);
    rot.appendChild(nav);

    var hode = el("div", { class: "dt-hode" });
    var stegTittel = el("h5", { class: "dt-tittel" });
    var stegTekst = el("p", { class: "dt-tekst" });
    hode.appendChild(stegTittel); hode.appendChild(stegTekst);
    rot.appendChild(hode);
    var verktoy = el("div", { class: "dt-verktoy" });
    var legende = el("div", { class: "dt-legende", "aria-label": "Fargeforklaring" });
    var bryt = el("label", { class: "dt-bryt-valg small" });
    var brytBoks = el("input", { type: "checkbox" });
    bryt.appendChild(brytBoks); bryt.appendChild(document.createTextNode(" Bryt lange linjer"));
    verktoy.appendChild(legende); verktoy.appendChild(bryt);
    rot.appendChild(verktoy);
    var logg = el("div", { class: "dt-logg", role: "region", "aria-label": "DNS-loggen", tabindex: "0" });
    rot.appendChild(logg);
    var panel = el("div", { class: "dt-panel", "aria-live": "polite" });
    rot.appendChild(panel);
    var tip = el("div", { class: "dt-tip mono", role: "tooltip", id: "dt-tip-" + (++teller) });
    tip.hidden = true;
    rot.appendChild(tip);
    var tipFor = null;
    function skjulTip() { tip.hidden = true; if (tipFor) tipFor.removeAttribute("aria-describedby"); tipFor = null; }
    function visTip(sw) {
      if (tipFor === sw) { skjulTip(); return; }
      skjulTip();
      tip.textContent = sw.getAttribute("data-klar");
      tip.hidden = false;
      var rr = rot.getBoundingClientRect(), sr = sw.getBoundingClientRect();
      var venstre = Math.max(4, Math.min(sr.left - rr.left, rot.clientWidth - tip.offsetWidth - 4));
      tip.style.left = venstre + "px";
      tip.style.top = (sr.bottom - rr.top + 6) + "px";
      tipFor = sw; sw.setAttribute("aria-describedby", tip.id);
    }
    function harHover() { try { return window.matchMedia("(hover: hover)").matches; } catch (e) { return true; } }
    logg.addEventListener("click", function (e) {
      if (!rot.classList.contains("f-avslor")) return;
      var sw = e.target.closest && e.target.closest(".dt-swap");
      if (!sw) { skjulTip(); return; }
      if (!harHover()) visTip(sw);
    });
    logg.addEventListener("scroll", skjulTip, { passive: true });
    document.addEventListener("click", function (e) { if (tipFor && !logg.contains(e.target)) skjulTip(); });
    rot.addEventListener("keydown", function (e) { if (e.key === "Escape") skjulTip(); });

    try { brytBoks.checked = window.matchMedia("(max-width: 640px)").matches; } catch (e) { brytBoks.checked = false; }
    function settBryt() { logg.classList.toggle("dt-bryt", brytBoks.checked); }
    brytBoks.addEventListener("change", settBryt);
    settBryt();

    bForr.addEventListener("click", function () { gaaTil(steg - 1, true); });
    bNeste.addEventListener("click", function () {
      if (steg === stegListe().length - 1 && nivaa < SETT.length - 1) byttNivaa(nivaa + 1, true);
      else gaaTil(steg + 1, true);
    });
    rot.addEventListener("keydown", function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") { gaaTil(steg + 1, true); e.preventDefault(); }
      if (e.key === "ArrowLeft") { gaaTil(steg - 1, true); e.preventDefault(); }
    });

    function byttNivaa(i, rull) {
      nivaa = i; sett = SETT[i]; A = analyser(sett); tilstand = {};
      nivaaKnapper.forEach(function (b, j) { b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
      kilde.innerHTML = sett.kilde;
      IN.clear(prikker);
      stegListe().forEach(function (s, j) {
        var b = el("button", { type: "button", class: "dt-prikk", title: s.tittel, "aria-label": "Steg " + (j + 1) + ": " + s.tittel, text: String(j + 1) });
        b.addEventListener("click", function () { gaaTil(j, true); });
        prikker.appendChild(el("li", {}, [b]));
      });
      tegnLogg();
      gaaTil(0, false);
      if (rull) synlig(velg);
    }

    function tegnLogg() {
      IN.clear(logg);
      A.rader.forEach(function (r, i) {
        var kl = "dt-l" + (r.tunnel ? " dt-mist" + (r.ferdig ? " dt-ferdig" : "") : r.klient ? (r.tjeneste ? " dt-vanlig" : " dt-ukjent") : "") + (i === 0 ? " dt-forste" : "");
        var l = el("div", { class: kl });
        if (!r.klient) { l.textContent = r.raw; logg.appendChild(l); return; }
        l.appendChild(span("dt-tid", r.tid)); l.appendChild(document.createTextNode(" client "));
        l.appendChild(span("dt-kl", r.klient)); l.appendChild(span("dt-port", "#" + r.port));
        var mel = (r.raw.match(/#\d+(\s+)query: /) || [0, " "])[1];
        l.appendChild(document.createTextNode(mel + "query: "));
        var q = el("span", { class: "dt-q" });
        if (r.tunnel) {
          if (r.nr != null) { q.appendChild(span("dt-nr", r.nr)); q.appendChild(span("dt-sep", "-")); }
          var last = el("span", { class: "dt-last" });
          if (r.klar != null) {
            // Kryptert/kodet bit med klarteksten i samme rute: vises på samme sted ved hover (PC) eller som boble ved trykk (mobil).
            if (r.pre || r.post) last.className += " dt-last-delt";
            if (r.pre) last.appendChild(span("dt-forkled", r.pre));
            last.appendChild(el("span", { class: "dt-swap", "data-klar": r.klar }, [span("dt-krypto", r.bit), el("span", { class: "dt-klar", "aria-hidden": "true", text: r.klar })]));
            if (r.post) last.appendChild(span("dt-forkled", r.post));
          } else String(r.last).split(/(BEGIN|END)/).forEach(function (bit) { if (bit) last.appendChild(span(/^(BEGIN|END)$/.test(bit) ? "dt-mark" : "", bit)); });
          q.appendChild(last);
          q.appendChild(span("dt-dom", "." + r.dom));
        } else q.textContent = r.navn;
        l.appendChild(q);
        l.appendChild(document.createTextNode(" IN ")); l.appendChild(span("dt-type", r.type));
        l.appendChild(document.createTextNode(" + (")); l.appendChild(span("dt-srv", r.tjener)); l.appendChild(document.createTextNode(")"));
        var merke;
        if (r.tunnel) {
          if (r.ferdig) merke = "ferdigmelding";
          else if (r.nr != null) merke = r.nr === "0000" || /BEGIN/.test(r.last) ? "del " + r.nr + " · start" : /END/.test(r.last) ? "del " + r.nr + " · slutt" : "del " + r.nr;
          else if (r.hopp >= 0) merke = "domene " + (r.hopp + 1) + " av " + sett.tunnel.length;
          else merke = "kryptert bit" + (r.type === "TXT" ? " · TXT" : "");
        } else merke = r.tjeneste || "ukjent · " + (Object.keys(A.dom[r.dom].klienter).length > 1 ? "flere klienter" : "vanlig navn");
        l.appendChild(span("dt-merke", merke));
        logg.appendChild(l);
      });
    }

    function tegnLegende(f) {
      IN.clear(legende);
      var c = [];
      if (f.indexOf("anatomi") >= 0) c = [chip("c-tid", "tidspunkt"), chip("c-kl", "klient#kildeport"), chip("c-q", "navnet det spørres etter"), chip("c-type", "posttype"), chip("c-srv", "intern DNS-tjener")];
      else {
        if (f.indexOf("vanlig") >= 0) c.push(chip("c-vanlig", "kjent tjeneste (tonet ned)"));
        if (f.indexOf("klient") >= 0) c.push(chip("c-mist", "mistenkelig klient"));
        if (f.indexOf("domene") >= 0) c.push(chip("c-dom", sett.tunnel.length > 1 ? "tunneldomenene" : "tunneldomenet"));
        if (f.indexOf("deler") >= 0) {
          if (A.deler.length) c.push(chip("c-nr", "løpenummer"));
          c.push(chip("c-last", sett.koding === "kryptert" ? "kryptert nyttelast" : "nyttelast"));
          if (sett.koding === "tekst") c.push(chip("c-mark", "BEGIN/END-markør"));
        }
      }
      c.forEach(function (x) { legende.appendChild(x); });
      legende.hidden = !c.length;
    }

    function tegnPanel() {
      IN.clear(panel);
      var fn = PANEL[stegListe()[steg].id];
      if (fn) fn(panel, { A: A, sett: sett, tilstand: tilstand, tegn: tegnPanel });
    }

    // Sørg for at et element ikke står skjult under den faste navigasjonen.
    function synlig(elm) {
      var navBunn = nav.getBoundingClientRect().bottom, topp = elm.getBoundingClientRect().top;
      var stickTopp = parseFloat(getComputedStyle(nav).top) || 0;
      var under = Math.max(navBunn, stickTopp + nav.offsetHeight);
      if (topp < under + 4) {
        var rolig = false;
        try { rolig = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* ingen matchMedia */ }
        window.scrollBy({ top: topp - under - 8, behavior: rolig ? "auto" : "smooth" });
      }
    }

    function gaaTil(n, rull) {
      var liste = stegListe();
      steg = Math.max(0, Math.min(liste.length - 1, n));
      var s = liste[steg], sist = steg === liste.length - 1;
      rot.className = "dt" + s.f.map(function (f) { return " f-" + f; }).join("") + " dt-steg-" + s.id;
      stegTittel.textContent = (steg + 1) + ". " + s.tittel;
      stegTekst.innerHTML = s.tekst;
      Array.prototype.forEach.call(prikker.querySelectorAll(".dt-prikk"), function (b, i) {
        b.classList.toggle("aktiv", i === steg); b.classList.toggle("sett", i < steg);
        if (i === steg) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      });
      bForr.disabled = steg === 0;
      var nesteNivaa = sist && nivaa < SETT.length - 1;
      bNeste.disabled = sist && !nesteNivaa;
      IN.clear(bNeste);
      bNeste.appendChild(el("span", { class: "dt-nav-tekst", text: nesteNivaa ? "Nivå " + (nivaa + 2) + " " : "Neste " }));
      bNeste.appendChild(el("span", { "aria-hidden": "true", text: "→" }));
      bNeste.setAttribute("aria-label", nesteNivaa ? "Gå til nivå " + (nivaa + 2) + ": " + SETT[nivaa + 1].navn : "Neste steg");
      bNeste.classList.toggle("dt-neste-niva", nesteNivaa);
      tellr.textContent = (steg + 1) + " / " + liste.length;
      tegnLegende(s.f);
      tegnPanel();
      skjulTip();
      var avslor = s.f.indexOf("avslor") >= 0;
      Array.prototype.forEach.call(logg.querySelectorAll(".dt-swap"), function (sw) {
        if (avslor) { sw.setAttribute("tabindex", "0"); sw.setAttribute("aria-label", "Kryptert bit. Klartekst: " + sw.getAttribute("data-klar")); }
        else { sw.removeAttribute("tabindex"); sw.removeAttribute("aria-label"); }
      });
      if (rull) synlig(hode);
    }

    byttNivaa(0, false);
  };
  IN.dnsTunnel.parse = parse;
  IN.dnsTunnel.hexTilTekst = hexTilTekst;
  IN.dnsTunnel.entropi = entropi;
  IN.dnsTunnel.SETT = SETT;
})();
