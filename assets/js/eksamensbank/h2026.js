/* IN2120 · eksamensbank H2026. Kilde: UiO, IN2120 eksamen H2026 (3.12.2026), oppgavetekst etter avskrift av
   eksamenssettet (figurer beskrevet med ord). Det finnes ingen offisiell sensorveiledning ennå:
   alle svar, rettenøkler og forklaringer her er et UOFFISIELT løsningsforslag med egne ord,
   kontrollert mot lysarkene for 2026. Ingen «sensor»-felt. */
(function () {
  "use strict";
  var IN = (window.IN = window.IN || {});
  var BANK = (window.IN_EXAM_BANK = window.IN_EXAM_BANK || {});
  IN.PERFEKT = IN.PERFEKT || {};

  var Y = "H2026";
  var D1 = "Del 1: Grunnleggende informasjonssikkerhet",
    D2 = "Del 2: Kryptografi og PKI",
    D3 = "Del 3: Nettverks-, system- og kommunikasjonssikkerhet",
    D4 = "Del 4: Autentisering og IAM",
    D5 = "Del 5: IS-ledelse og risikostyring",
    D6 = "Del 6: Fysisk sikkerhet",
    D7 = "Del 7: Bobs pizzeria";

  BANK[Y] = {
    year: Y, dato: "3.12.2026", varighet: "4 timer", hjelpemidler: "Ingen",
    uoffisiell: true,
    forside:
      "<p><strong>Eksamen i IN2120 Informasjonssikkerhet, høsten 2026.</strong> 28 oppgaver i sju deler, til sammen 100 poeng.</p>" +
      "<p><strong>Uoffisielt løsningsforslag.</strong> Sensorveiledningen for 2026 er ikke publisert. Rettenøklene og svarene i dette settet er guidens egne, kontrollert mot lysarkene for 2026, og kan avvike fra det sensor godtar. Der vi er usikre, står det i oppgaven.</p>",
    deler: [
      { navn: D1, poeng: 15 }, { navn: D2, poeng: 18 }, { navn: D3, poeng: 24 },
      { navn: D4, poeng: 10 }, { navn: D5, poeng: 15 }, { navn: D6, poeng: 8 }, { navn: D7, poeng: 10 }
    ],
    merknad: "Delsummene er summen av oppgavepoengene (100 til sammen). Oppgaveteksten er gjengitt etter en avskrift og kan være litt forkortet; figurene er beskrevet med ord. Alle fasiter er uoffisielle.",
    oppgaver: []
  };
  var O = BANK[Y].oppgaver;
  function add(o) { o.year = Y; o.ordrett = false; if (o.avvik === undefined) o.avvik = null; O.push(o); }
  function P(key, obj) { IN.PERFEKT[Y + "-" + key] = obj; }
  var HALV = { riktig: 0.5, feil: -0.5, blankt: 0, min: 0 };
  function r(maks, extra) { var o = { riktig: HALV.riktig, feil: HALV.feil, blankt: 0, min: 0, maks: maks }; for (var k in extra || {}) o[k] = extra[k]; return o; }

  /* =====================================================================
     DEL 1: GRUNNLEGGENDE INFORMASJONSSIKKERHET
     ===================================================================== */

  add({
    key: "H2026-1", oppgave_nr: "Oppgave 1", del: D1,
    ark: "Sikkerhetsmålsettinger", title: "Hvilket KIT-mål brytes?",
    points: 3, block: "generelt", tema: ["KIT", "konfidensialitet", "integritet", "tilgjengelighet", "TEMPEST"],
    gjenganger: ["H2025-2", "H2024-3", "H2023-3"],
    oppgave: "<p>Indiker hvilken sikkerhetsmålsetting som typisk brytes ved hvert angrep.</p><p><em>0,5 p per riktig, -0,5 per feil.</em></p>",
    inspera: {
      type: "M", regelTekst: "0,5 p per riktig, -0,5 per feil, maks 3, min 0.", regel: r(3),
      kolonner: ["Integritet", "Tilgjengelighet", "Konfidensialitet"], multi: false,
      rader: [
        { s: "En nettbutikk blir utsatt for et vellykket tjenestenektangrep", svar: [1],
          explain: "<p>Tjenestenekt (DoS) betyr at kundene ikke kommer inn i butikken: <strong>tilgjengelighet</strong>.</p>" },
        { s: "Skadevare som overskriver en verdi i en database", svar: [0],
          explain: "<p>Data endres uten lov: <strong>integritet</strong>.</p>" },
        { s: "En leges uautoriserte lesing av en pasientjournal", svar: [2],
          explain: "<p>Noen leser noe de ikke har lov til å lese: <strong>konfidensialitet</strong>. At hen er lege, hjelper ikke når hen ikke har tjenstlig behov.</p>" },
        { s: "Logisk bombe som formaterer harddisken din", svar: [1],
          explain: "<p>Etter formateringen får du ikke brukt dataene: <strong>tilgjengelighet</strong>. Man kan argumentere for integritet også (dataene er endret), men det typiske og mest direkte bruddet er at dataene er borte.</p>" },
        { s: "Du fikk tilgang til eksamensoppgaven i går", svar: [2],
          explain: "<p>Oppgaven skulle være hemmelig til eksamensstart: <strong>konfidensialitet</strong>.</p>" },
        { s: "TEMPEST-målinger", svar: [2],
          explain: "<p>TEMPEST er avlytting av elektromagnetisk stråling fra utstyr. Angriperen får vite noe hen ikke skal: <strong>konfidensialitet</strong>.</p>" }
      ]
    },
    losning: ["Spør for hver rad: blir noe lest (K), endret (I) eller gjort utilgjengelig (T)?", "Logisk bombe som sletter = T; TEMPEST = avlytting = K."],
    tips: ["Formatering/sletting er T i kursets fasiter, akkurat som kryptovirus (H2025 2)."],
    forstaa: {
      tester: "<p>Oppgaven tester om man klassifiserer et angrep etter hva eieren mister, ikke etter hvordan angrepet ser ut. Spørsmålet er alltid: blir informasjonen lest, endret eller gjort utilgjengelig? Fellene ligger i radene der svaret ikke er det første man tenker på. Legen har tilgang til systemet, men ikke til akkurat denne journalen. Den logiske bomben endrer data, men det som rammer eieren, er at dataene er borte.</p>",
      mer: "<p>KIT-målene er egenskaper ved informasjonen, ikke typer angrep. Ett angrep kan derfor berøre flere mål samtidig. Eksamen ber om det <em>typiske</em> bruddet, altså det mest direkte. TEMPEST er et godt eksempel på et rent konfidensialitetsbrudd: ingenting endres og ingenting stoppes, men noen får vite noe de ikke skal.</p>",
      lenker: [["01-grunnbegreper.html#fane=kit&oppg=viz-kit", "KIT-eksempler: foreldreappen"], ["eksamen.html#oppg=o-H2025-2", "H2025 oppgave 2: samme oppgavetype"]]
    }
  });
  P("1", { type: "eksamen", hvorfor: {
    eli5: "<p>Leser noen dagboka di, er hemmeligheten brutt (K). Skriver noen i den, er innholdet ødelagt (I). Brenner noen den, får du ikke brukt den (T).</p>",
    normal: "<p>Hver rad har ett tydelig hovedbrudd. DoS og formatering hindrer bruk (T), overskriving endrer data (I), og uautorisert lesing, lekket eksamensoppgave og avlytting av stråling avslører informasjon (K).</p>",
    teknisk: "<p>Merk raden om legen: autentisert og autorisert til systemet er ikke det samme som autorisert til akkurat denne journalen. Brudd på konfidensialitet handler om uautorisert innsyn, uansett hvem som gjør det. TEMPEST bryter K uten at angriperen rører systemet.</p>" } });

  add({
    key: "H2026-2", oppgave_nr: "Oppgave 2", del: D1,
    ark: "Krypterings- og hashingalgoritmer", title: "Hashing, symmetrisk eller asymmetrisk",
    points: 2, block: "krypto", tema: ["hash", "symmetrisk", "Vigenère", "SHA-3", "AES", "DES"],
    gjenganger: ["H2025-3"],
    oppgave: "<p>Angi om algoritmen er hashing, asymmetrisk eller symmetrisk.</p><p><em>0,5 p per riktig, -0,5 per feil.</em></p>",
    inspera: {
      type: "M", regelTekst: "0,5 p per riktig, -0,5 per feil, maks 2, min 0.", regel: r(2),
      kolonner: ["Hashing", "Asymmetrisk", "Symmetrisk"], multi: false,
      rader: [
        { s: "Vigenère", svar: [2], explain: "<p>Klassisk polyalfabetisk chiffer der begge parter bruker samme nøkkelord: <strong>symmetrisk</strong>.</p>" },
        { s: "SHA-3", svar: [0], explain: "<p>Secure Hash Algorithm 3: <strong>hashing</strong>. Ingen nøkkel.</p>" },
        { s: "AES-256", svar: [2], explain: "<p>Blokkchiffer med 256-bits hemmelig nøkkel som deles: <strong>symmetrisk</strong>.</p>" },
        { s: "DES og 3DES", svar: [2], explain: "<p>Eldre blokkchiffer (3DES = DES tre ganger): <strong>symmetrisk</strong>.</p>" }
      ]
    },
    losning: ["Tre av fire er symmetriske. Ingen er asymmetriske; det er lov."],
    tips: ["Ikke la deg lure til å bruke alle kolonnene. Asymmetriske eksempler ville vært RSA, ECC, Diffie-Hellman."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kan sortere algoritmer etter hvordan de bruker nøkler: én delt nøkkel (symmetrisk), et nøkkelpar (asymmetrisk) eller ingen nøkkel (hash). Den tester også om man tør å la en kolonne stå tom. Ingen av algoritmene er asymmetriske, og det er en del av poenget.</p>",
      mer: "<p>Alder sier ingenting om hvilken familie en algoritme hører til. Vigenère er flere hundre år gammel og er symmetrisk på samme måte som AES. Alle klassiske chiffer (Cæsar, Vigenère, engangsnøkkelen) er symmetriske. Asymmetrisk kryptografi kom først på 1970-tallet med Diffie-Hellman og RSA. <span class=\"tag\">Ikke pensum</span></p>",
      lenker: [["02-krypto.html#fane=symmetrisk&oppg=ex-symmetrisk", "Symmetrisk kryptering"], ["02-krypto.html#fane=hash&oppg=ex-hash", "Hashfunksjoner"], ["eksamen.html#oppg=o-H2025-3", "H2025 oppgave 3: symmetrisk eller asymmetrisk"]]
    }
  });
  P("2", { type: "eksamen", hvorfor: {
    eli5: "<p>Symmetrisk: samme nøkkel låser og låser opp. Hashing: et fingeravtrykk uten nøkkel.</p>",
    normal: "<p>Vigenère, AES og DES/3DES bruker samme hemmelige nøkkel til kryptering og dekryptering. SHA-3 er en hashfunksjon som lager et fast langt fingeravtrykk og ikke kan dekrypteres.</p>",
    teknisk: "<p>SHA-3 (Keccak) er bygget med svampkonstruksjon, ikke Merkle–Damgård som SHA-2. 3DES er E-D-E med to eller tre DES-nøkler og regnes nå som foreldet; AES-256 er dagens standard.</p>" } });

  add({
    key: "H2026-3", oppgave_nr: "Oppgave 3", del: D1,
    ark: "Boksterminologi for testing", title: "Noe, men ikke all informasjon",
    points: 1, block: "pentest", tema: ["pentest", "gråboks", "hvitboks", "svartboks"],
    oppgave: "<p>I planleggingen av en pentest får du noe, men langt fra all relevant informasjon om systemet du skal teste. Hva kalles denne typen testing?</p>",
    inspera: {
      type: "F1", regelTekst: "1 p for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      alternativer: ["Hvitboks-testing (white box)", "Svartboks-testing (black box)", "Gulboks-testing (yellow box)", "Gråboks-testing (grey box)"],
      svar: 3,
      explain: ["Hvitboks = all relevant informasjon.", "Svartboks = ingen informasjon på forhånd.", "Finnes ikke i kurset; distraktor.", "Riktig: mellomtingen, noe informasjon."]
    },
    losning: ["Ingen info = svart, all info = hvit, noe info = grå (pentestlysarket s. 11)."],
    forstaa: {
      tester: "<p>Oppgaven tester om man vet at boksfargen beskriver hvor mye testeren vet <em>før</em> testen starter. Den sier ingenting om metodene som brukes. «Gulboks» finnes ikke og er bare en distraktor.</p>",
      mer: "<p>Valget av boks er en avveining mellom realisme og tid. Svartboks ligner en ekstern angriper, men mye av tiden går med til kartlegging. Hvitboks finner flest svakheter per time. Gråboks ligner ofte en angriper som allerede har fått litt fotfeste, for eksempel en vanlig brukerkonto.</p>",
      lenker: [["04-angrep.html#fane=pentest&oppg=ex-pentest", "Pentest: boksene og avtalen"], ["eksamen.html#oppg=o-H2025-4", "H2025 oppgave 4: pentest uten informasjon"]]
    }
  });
  P("3", { type: "eksamen", hvorfor: {
    eli5: "<p>Svart boks: du ser ingenting inni. Hvit boks: du ser alt. Grå: litt.</p>",
    normal: "<p>Boksfargen beskriver hvor mye testeren vet før start. Med delvis informasjon er det gråboks.</p>",
    teknisk: "<p>Gråboks er vanligst i praksis: man får f.eks. IP-områder og en brukerkonto, men ikke kildekode og arkitekturtegninger. Det sparer tid sammenlignet med svartboks, men gir mer realistisk angriperperspektiv enn hvitboks.</p>" } });

  add({
    key: "H2026-4", oppgave_nr: "Oppgave 4", del: D1,
    ark: "Krypto- og PKI-begreper", title: "Hvilket begrep passer?",
    points: 2, block: "krypto", tema: ["symmetrisk", "PKI", "hash", "passordlagring"],
    oppgave: "<p>Indiker hvilket begrep hvert utsagn passer best til.</p><p><em>0,5 p per riktig, -0,5 per feil.</em></p>",
    inspera: {
      type: "M", regelTekst: "0,5 p per riktig, -0,5 per feil, maks 2, min 0.", regel: r(2),
      kolonner: ["Hashfunksjon", "Asymmetrisk kryptering", "PKI", "Symmetrisk kryptering"], multi: false,
      rader: [
        { s: "Er den raskeste måten å kryptere store mengder data", svar: [3], explain: "<p><strong>Symmetrisk</strong> kryptering er mange ganger raskere enn asymmetrisk. Derfor brukes asymmetrisk bare til å avtale en symmetrisk øktnøkkel (hybrid kryptering, som i TLS).</p>" },
        { s: "Deler offentlige nøkler", svar: [2], explain: "<p>En <strong>PKI</strong> finnes for å distribuere offentlige nøkler på en autentisk måte, bundet til en identitet med sertifikater.</p>" },
        { s: "AES-512 er et eksempel på", svar: [3], explain: "<p>AES er <strong>symmetrisk</strong> kryptering. (AES har bare nøkkellengdene 128, 192 og 256 bit, så «AES-512» finnes egentlig ikke, men poenget er åpenbart AES.)</p>" },
        { s: "OS lagrer gjerne passord ved hjelp av", svar: [0], explain: "<p>Operativsystemer lagrer en (saltet) <strong>hash</strong> av passordet, ikke passordet selv.</p>" }
      ]
    },
    losning: ["Fart = symmetrisk, offentlige nøkler = PKI, AES = symmetrisk, passordlagring = hash."],
    avvik: "«AES-512» finnes ikke (AES har nøkkellengder 128, 192 og 256 bit). Vi antar at oppgaven mener AES generelt og svarer symmetrisk.",
    tips: ["Samme kolonne kan brukes flere ganger, og asymmetrisk trengs ikke her."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kan koble en egenskap til riktig teknikk: fart gir symmetrisk, deling av offentlige nøkler gir PKI, og passordlagring gir hash. «AES-512» finnes ikke, men man skal kjenne igjen AES som symmetrisk uansett tall. Som i oppgave 2 trengs ikke alle kolonnene.</p>",
      mer: "<p>Fartsraden forklarer hvorfor hybrid kryptering finnes. Asymmetrisk kryptering brukes bare til å avtale eller sende en kort øktnøkkel, og så krypteres selve dataene symmetrisk. PKI løser et annet problem: offentlige nøkler trenger ikke være hemmelige, men man må vite hvem de tilhører.</p>",
      lenker: [["02-krypto.html#fane=asym&oppg=viz-hybrid", "Hybrid kryptering"], ["07-autentisering.html#fane=passord&oppg=viz-salt", "Saltet hash av passord"], ["eksamen.html#oppg=o-H2025-6", "H2025 oppgave 6: samme oppgavetype"]]
    }
  });
  P("4", { type: "eksamen", hvorfor: {
    eli5: "<p>Symmetrisk er den raske låsen. PKI er telefonkatalogen for offentlige nøkler. Passord lagres som fingeravtrykk (hash).</p>",
    normal: "<p>Symmetriske algoritmer som AES er raske og brukes på store datamengder. PKI handler om å dele offentlige nøkler slik at man vet hvem de tilhører. Passord lagres som hash, slik at en lekket passordfil ikke direkte avslører passordene.</p>",
    teknisk: "<p>Asymmetrisk kryptering bygger på tunge matematiske operasjoner (modulær eksponentiering, elliptiske kurver) og er flere størrelsesordener tregere enn AES, som ofte har maskinvarestøtte (AES-NI). Passordlagring bør bruke salt og en bevisst treg funksjon (bcrypt, scrypt, Argon2, PBKDF2).</p>" } });

  add({
    key: "H2026-5", oppgave_nr: "Oppgave 5", del: D1,
    ark: "Aktører", title: "Trusselaktører etter antall og kapabilitet",
    points: 1, block: "cyberops", tema: ["trusselaktører", "statsaktør", "scriptkiddie", "kapabilitet"],
    oppgave: "<p>Hvilken påstand stemmer best med denne fremstillingen?</p>",
    figur: { beskrivelse: "Figuren var ikke med i avskriften. Ut fra alternativene viser den trolig trusselaktører ordnet etter antall og kapabilitet (få og svært kapable statsaktører øverst, mange og lite kapable scriptkiddies nederst)." },
    inspera: {
      type: "F1", regelTekst: "1 p for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      alternativer: [
        "Statsaktører er mange i antall, og har lav kapabilitet",
        "Statsaktører er få, men har høy kapabilitet, mens scriptkiddies er mange, men lite kapable",
        "Scriptkiddies er få i antall, og har lav kapabilitet",
        "Alle trusselaktørene har lik andel og kapabilitet"
      ],
      svar: 1,
      explain: ["Motsatt: statsaktører er få og svært kapable.", "Riktig: pyramiden har få, kapable aktører på toppen og mange, lite kapable i bunnen.", "Scriptkiddies er mange, ikke få.", "Fremstillingen viser nettopp at de er ulike."]
    },
    losning: ["Antall og kapabilitet går motsatt vei: jo mer kapabel, jo færre."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kan lese en figur der to størrelser går hver sin vei, og knytte den til aktørtypene man kjenner. Kurset beskriver nivåene fra amatører via kriminelle grupper til statsaktører. Sammenhengen mellom antall og kapabilitet må man selv utlede av figuren.</p>",
      mer: "<p>Figuren har en praktisk konsekvens. Grunnleggende tiltak som oppdatering, MFA og segmentering stopper de mange og lite kapable. Mot de få og svært kapable holder ikke det. Da må man også kunne oppdage og håndtere et innbrudd, fordi man må regne med at de kommer seg inn.</p>",
      lenker: [["10-cyberops-ki.html#fane=aktorer&oppg=ex-aktorer", "Trusselaktører: antall mot kapabilitet"]]
    }
  });
  P("5", { type: "eksamen", hvorfor: {
    eli5: "<p>Det finnes mange som prøver seg litt, og veldig få som er virkelig flinke og har store ressurser.</p>",
    normal: "<p>Statsaktører (ofte via etterretningstjenester og APT-grupper) har penger, tid og egne sårbarheter, men det er få av dem. Scriptkiddies bruker ferdige verktøy og er mange, men lite kapable.</p>",
    teknisk: "<p>Dette er grunnen til at basistiltak (oppdatering, MFA, segmentering) stopper de fleste angrep: de fleste aktører er lite kapable. Mot statsaktører må man i tillegg ha deteksjon og respons, fordi man må anta at de kommer seg inn.</p>" } });

  add({
    key: "H2026-6", oppgave_nr: "Oppgave 6", del: D1,
    ark: "IPS", title: "Hva står IPS for?",
    points: 1, block: "nettverk", tema: ["IPS", "IDS"],
    oppgave: "<p>Hva står IPS for i forbindelse med nettverkssikkerhet? Engelsk begrep med tre ord, der du skriver de to første (System er gitt).</p>",
    inspera: {
      type: "T", regelTekst: "1 p for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      tekst: "<p>{0} System</p>",
      felt: [{ etikett: "IPS = … System", godta: ["Intrusion Prevention", "intrusion-prevention", "Intrusion Prevention System"],
        naer: { "Intrusion Detection": "Det er IDS. IPS kan også stoppe trafikken: Intrusion Prevention." },
        explain: "<p><strong>Intrusion Prevention</strong> System: som en IDS, men står i trafikkstrømmen og kan blokkere det den oppdager.</p>" }]
    },
    losning: ["Intrusion Prevention (System)."],
    forstaa: {
      tester: "<p>Oppgaven tester skillet mellom en IDS, som oppdager og varsler, og en IPS, som står i trafikken og kan stoppe den. Lysarkene bruker det norske navnet «aktiv inntrengingsbeskyttelse». Oppgaven spør etter den engelske ordlyden, så man må kunne koble forkortelsen til den. Den vanlige feilen er å svare «Intrusion Detection».</p>",
      mer: "<p>Plasseringen er det som skiller dem i praksis. En IDS ser en kopi av trafikken og kan bare varsle. En IPS står inline, så den kan blokkere. Prisen er at en falsk positiv stopper lovlig trafikk, og at nettet kan stoppe hvis IPS-en faller ut.</p>",
      lenker: [["09-nettverk.html#fane=ids&oppg=ex-ids", "IDS og IPS"], ["09-nettverk.html#fane=ids&oppg=viz-snort", "Snort-regler"]]
    }
  });
  P("6", { type: "eksamen", hvorfor: {
    eli5: "<p>En IDS er en alarm. En IPS er en alarm som også kan låse døra.</p>",
    normal: "<p>IDS (Intrusion Detection System) oppdager og varsler. IPS (Intrusion Prevention System) oppdager og stopper, fordi den står inline i trafikken.</p>",
    teknisk: "<p>En IPS er inline, så falske positiver blokkerer legitim trafikk, og en IPS som faller ut kan stoppe nettet (fail-open eller fail-closed må velges). Snort kan kjøres både som IDS og som IPS.</p>" } });

  add({
    key: "H2026-7", oppgave_nr: "Oppgave 7", del: D1,
    ark: "Skadevare", title: "Kode flettet inn i et program",
    points: 1, block: "angrep", tema: ["virus", "skadevare"],
    oppgave: "<p>En skadevare fletter sin egen kode inn i et eksisterende program, og kjører først når det infiserte programmet startes. Hva slags skadevare er dette?</p>",
    inspera: {
      type: "F1", regelTekst: "1 p for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      alternativer: ["Logisk bombe", "Datavirus", "Trojaner", "Dataorm"], svar: 1,
      explain: ["Logisk bombe utløses av en betingelse (dato, hendelse), ikke ved å infisere andre programmer.", "Riktig: et virus infiserer en vert (et program) og kjører når verten kjøres.", "En trojaner later som den er et nyttig program; den infiserer ikke andre.", "En orm er et selvstendig program som sprer seg selv over nettet."]
    },
    losning: ["Infiserer en vert og trenger at verten kjøres = virus."],
    forstaa: {
      tester: "<p>Oppgaven tester om man skiller skadevaretypene på det som definerer dem. Et virus trenger et vertsprogram og at noen kjører verten. Distraktorene beskriver andre egenskaper: når skadevaren slår til (logisk bombe), hvordan den lurer brukeren (trojaner) og om den sprer seg selv (orm).</p>",
      mer: "<p>Typene beskriver ulike sider ved skadevaren, så de kan kombineres. En orm kan for eksempel ha med seg en logisk bombe. Det lønner seg å stille tre spørsmål: Hvordan sprer den seg? Når slår den til? Hva gjør den? Skadevaretyper var med på eksamen hvert år fra 2022 til 2025.</p>",
      lenker: [["04-angrep.html#fane=skadevare&oppg=fk-skadevaretre", "Skadevaretypene i tabell"], ["eksamen.html#oppg=o-H2025-19", "H2025 oppgave 19: skadevarescenario"]]
    }
  });
  P("7", { type: "eksamen", hvorfor: {
    eli5: "<p>Et virus gjemmer seg inni et annet program, som et virus i en celle, og våkner når programmet startes.</p>",
    normal: "<p>Kjennetegnet på et datavirus er at det trenger et vertsprogram og at noen kjører det. Ormen trenger ingen vert, og trojaneren lurer brukeren ved å se nyttig ut.</p>",
    teknisk: "<p>Klassiske virus skriver seg inn i kjørbare filer (f.eks. ved å endre inngangspunktet så viruskoden kjøres først og deretter hopper tilbake til originalkoden). Spredning krever at infiserte filer flyttes og kjøres, altså menneskelig deltagelse.</p>" } });

  add({
    key: "H2026-8", oppgave_nr: "Oppgave 8", del: D1,
    ark: "Orm vs trojaner", title: "Hva skiller en orm?",
    points: 1, block: "angrep", tema: ["orm", "virus", "trojaner"],
    oppgave: "<p>Hva skiller en dataorm fra et datavirus og en trojaner?</p>",
    inspera: {
      type: "F1", regelTekst: "1 p for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      alternativer: ["Ormen sprer seg automatisk uten brukerdeltagelse", "Ormen er alltid mer ødeleggende", "Ormen krever at en bruker starter et program", "Ormen kan bare ramme IoT-enheter"],
      svar: 0,
      explain: ["Riktig: ormen utnytter sårbarheter og sprer seg selv over nettverket.", "Skadeomfang avhenger av nyttelasten, ikke typen.", "Det gjelder virus og trojanere, ikke orm.", "Ormer rammer alle typer maskiner (WannaCry, Conficker)."]
    },
    losning: ["Orm = selvspredende, ingen bruker trengs."],
    forstaa: {
      tester: "<p>Oppgaven tester det ene kjennetegnet ved en orm: den sprer seg selv over nettet uten at en bruker gjør noe. Distraktorene prøver om man blander typen med hvor mye skade den gjør eller hva den angriper. Skadeomfanget avhenger av nyttelasten, ikke av typen.</p>",
      mer: "<p>Fordi ormen ikke trenger brukere, kan den nå svært mange maskiner på kort tid. Den sprer seg lettest i flate nett der mange maskiner har samme sårbare tjeneste åpen. Segmentering, lukkede porter og rask oppdatering bremser den. WannaCry i 2017 spredte seg gjennom en sårbarhet i SMB. <span class=\"tag\">Ikke pensum</span></p>",
      lenker: [["04-angrep.html#fane=skadevare&oppg=fk-skadevaretre", "Skadevaretypene i tabell"]]
    }
  });
  P("8", { type: "eksamen", hvorfor: {
    eli5: "<p>En orm kryper fra maskin til maskin helt av seg selv. Virus og trojanere trenger at noen klikker på noe.</p>",
    normal: "<p>Ormen er et selvstendig program som finner nye ofre og infiserer dem over nettverket uten at noen gjør noe. Derfor kan ormer spre seg ekstremt raskt.</p>",
    teknisk: "<p>Ormer utnytter typisk en fjernkjøringssårbarhet i en nettverkstjeneste (WannaCry brukte EternalBlue i SMBv1). Segmentering, lukkede porter og rask patching begrenser spredningen.</p>" } });

  add({
    key: "H2026-9", oppgave_nr: "Oppgave 9", del: D1,
    ark: "Pyramid of pain", title: "Biancos Pyramid of Pain",
    points: 3, block: "cyberops", tema: ["Pyramid of Pain", "IoC", "TTP", "CTI"],
    oppgave: "<p>Figuren viser David J. Biancos Pyramid of Pain, som rangerer indikatorer etter hvor vanskelig det er for en angriper å endre dem når forsvareren har oppdaget dem. Dra hvert av feltene til riktig nivå i pyramiden. TTP er forkortelse for «taktikk, teknikker og prosedyrer».</p><p><em>Hvert riktig plassert felt gir 0,5 poeng. Siden hver feil her fort vil telle «dobbelt», gir feil svar 0 poeng. Felt som ikke er plassert, gir 0 poeng.</em></p>",
    figur: { beskrivelse: "En pyramide med seks vannrette nivåer, hvert med en tom plass og en merkelapp til høyre. Fra toppen: 1 rød spiss «Tough!», 2 oransje «Challenging», 3 lys gul «Annoying», 4 lys grønn «Simple», 5 mørk grønn «Easy», 6 blå bunn «Trivial»." },
    inspera: {
      type: "D", regelTekst: "0,5 p per riktig, 0 for feil, maks 3.", regel: { riktig: 0.5, feil: 0, blankt: 0, min: 0, maks: 3 },
      tekst: null,
      bank: ["TTPs", "Tools", "Hash Values", "Nettverk/host-artefakter", "Domain name", "IP-adresser"],
      felt: [
        { etikett: "Nivå 1 (topp): Tough!", svar: 0, explain: "<p><strong>TTPs</strong> (taktikker, teknikker og prosedyrer): å endre hvordan man jobber, krever å lære nye vaner og bygge ny kapasitet. Det gjør mest vondt.</p>" },
        { etikett: "Nivå 2: Challenging", svar: 1, explain: "<p><strong>Tools</strong>: angriperen må finne eller utvikle nye verktøy.</p>" },
        { etikett: "Nivå 3: Annoying", svar: 3, explain: "<p><strong>Nettverk/host-artefakter</strong> (f.eks. særegne User-Agent-strenger, registernøkler, filnavn): irriterende å endre, men gjennomførbart.</p>" },
        { etikett: "Nivå 4: Simple", svar: 4, explain: "<p><strong>Domenenavn</strong>: koster litt og må registreres, men er enkelt.</p>" },
        { etikett: "Nivå 5: Easy", svar: 5, explain: "<p><strong>IP-adresser</strong>: nye fås raskt via VPN, proxy eller leid server.</p>" },
        { etikett: "Nivå 6 (bunn): Trivial", svar: 2, explain: "<p><strong>Hashverdier</strong>: endre én byte i filen, så er hashen ny.</p>" }
      ]
    },
    losning: ["Fra bunnen: Hash → IP → domene → artefakter → verktøy → TTP."],
    tips: ["Huskeregel: jo lenger opp, jo mer av angriperens «hvordan» og jo mindre av «hva». Hash og IP er lett å bytte; arbeidsmåten er vanskelig å bytte."],
    forstaa: {
      tester: "<p>Oppgaven tester om man forstår at en indikator er mer verdt jo mer det koster angriperen å bytte den. Toppen kan man resonnere seg fram til: arbeidsmåten (TTP) er vanskeligere å endre enn verktøyene, og verktøyene vanskeligere enn sporene de etterlater. Rekkefølgen nederst (hash, IP, domene) krever at man kjenner selve modellen.</p>",
      mer: "<p>Biancos pyramide står ikke på 2026-lysarkene. <span class=\"tag\">Ikke pensum</span> Ideen bak den gjør det. Kurset skiller mellom indikatorer som er lette å bytte (IP, domene, hash) og TTP-er som er vanskelige å bytte, og CTI-nivåene har samme logikk: teknisk informasjon er konkret, men kortlivet. Forsvar som kjenner igjen arbeidsmåten, tvinger angriperen til å lære nye vaner.</p>",
      lenker: [["10-cyberops-ki.html#fane=cti&oppg=fv-pyramide", "Pyramid of Pain"], ["10-cyberops-ki.html#fane=cti&oppg=viz-cti", "CTI-nivåene: hva er nyttig hvor lenge?"]]
    }
  });
  P("9", { type: "eksamen", hvorfor: {
    eli5: "<p>Hvis politiet kjenner bilskiltet til en tyv, bytter tyven skilt (lett). Kjenner de måten tyven bryter seg inn på, må tyven lære seg alt på nytt (vondt).</p>",
    normal: "<p>Pyramiden sier hvor mye det koster angriperen når forsvareren blokkerer en indikator. Hash og IP er nesten gratis å bytte, mens verktøy og særlig TTP-er krever mye arbeid. Forsvar som oppdager TTP-er, er derfor mest verdifullt.</p>",
    teknisk: "<p>Indikatorene nederst er typiske IoC-er i trusseletterretning: lette å dele og blokkere, men kortlivede. Atferdsbasert deteksjon (TTP-er, f.eks. kartlagt med MITRE ATT&amp;CK) er dyrere å bygge, men tvinger angriperen til å endre arbeidsmåte.</p>" } });

  /* =====================================================================
     DEL 2: KRYPTOGRAFI OG PKI
     ===================================================================== */

  add({
    key: "H2026-10", oppgave_nr: "Oppgave 10", del: D2,
    ark: "Nøkler", title: "Krypter og signer: hvilken nøkkel?",
    points: 3, block: "krypto", tema: ["asymmetrisk kryptering", "digital signatur", "privat nøkkel", "offentlig nøkkel"],
    gjenganger: ["H2025-9", "H2024-19"],
    oppgave: "<p>Flytt riktig begrep til riktig plass. Boksene kan gjenbrukes.</p><p><em>0,5 p per riktig, -0,5 per feil.</em></p>",
    inspera: {
      type: "D", regelTekst: "0,5 p per riktig, -0,5 per feil, maks 3, min 0. Boksene kan gjenbrukes.", regel: r(3),
      tekst: "<p>Bob {0} en melding med Alice sin {1} nøkkel. Deretter signerer han med sin {2} nøkkel og sender over meldingen. Alice {3} signaturen med Bobs {4} nøkkel, og dekrypterer meldingen med sin {5} nøkkel.</p>",
      bank: ["krypterer", "verifiserer", "hemmelige", "signerer", "offentlige", "private"],
      felt: [
        { etikett: "Bob … en melding", svar: 0, explain: "<p>Bob <strong>krypterer</strong>, Alice dekrypterer til slutt.</p>" },
        { etikett: "Alice sin … nøkkel", svar: 4, explain: "<p>Krypter med mottakerens <strong>offentlige</strong> nøkkel.</p>" },
        { etikett: "signerer med sin … nøkkel", svar: 5, explain: "<p>Signer med egen <strong>private</strong> nøkkel.</p>" },
        { etikett: "Alice … signaturen", svar: 1, explain: "<p>Mottakeren <strong>verifiserer</strong> signaturen.</p>" },
        { etikett: "med Bobs … nøkkel", svar: 4, explain: "<p>Verifiser med avsenderens <strong>offentlige</strong> nøkkel.</p>" },
        { etikett: "dekrypterer med sin … nøkkel", svar: 5, explain: "<p>Dekrypter med egen <strong>private</strong> nøkkel.</p>" }
      ]
    },
    losning: ["Kryptering: mottakers offentlige inn, mottakers private ut.", "Signatur: avsenders private inn, avsenders offentlige ut.", "«hemmelige» (symmetrisk) og «signerer» er distraktorer."],
    tips: ["Samme oppgave som H2025 9, nesten ordrett. Den som gjør noe bare én person skal kunne (dekryptere, signere), bruker sin private nøkkel."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kan utlede nøkkelvalget fra målet med operasjonen i stedet for å pugge det. Hemmelighold betyr at bare mottakeren skal kunne lese, så mottakerens nøkkelpar brukes. Autentisitet betyr at bare avsenderen kan lage signaturen, så avsenderens nøkkelpar brukes. «Hemmelige» hører til symmetrisk kryptering og er en distraktor.</p>",
      mer: "<p>Signaturen gir mer enn en MAC. Siden bare Bob har den private nøkkelen, kan Bob ikke senere nekte for å ha signert. Det kalles ubenektelighet. En MAC bruker en delt nøkkel, så begge parter kunne ha laget den, og en tredjepart kan ikke kontrollere den.</p>",
      lenker: [["02-krypto.html#fane=signatur&oppg=viz-signatur", "Krypter og signer: hvilken nøkkel?"], ["02-krypto.html#fane=signatur&oppg=viz-mekmatrise", "MAC mot digital signatur"], ["eksamen.html#oppg=o-H2025-9", "H2025 oppgave 9: nesten samme oppgave"]]
    }
  });
  P("10", { type: "eksamen", hvorfor: {
    eli5: "<p>Alice har en åpen postkasse (offentlig) og nøkkelen til den (privat). Bob legger brevet i postkassen og setter sitt eget segl på, som alle kan sjekke.</p>",
    normal: "<p>Kryptering gir konfidensialitet og bruker mottakerens nøkkelpar. Signatur gir autentisitet og bruker avsenderens nøkkelpar.</p>",
    teknisk: "<p>C = E(M, K<sup>A</sup><sub>pub</sub>), S = Sig(Hash(M), K<sup>B</sup><sub>priv</sub>). Alice verifiserer S med K<sup>B</sup><sub>pub</sub> og får M = D(C, K<sup>A</sup><sub>priv</sub>).</p>" } });

  add({
    key: "H2026-11", oppgave_nr: "Oppgave 11", del: D2,
    ark: "Shannons blokkchiffer", title: "SP-nettverk: substitusjon og permutasjon",
    points: 3, block: "krypto", tema: ["SP-nettverk", "Shannon", "konfusjon", "diffusjon", "AES"],
    oppgave: "<p>I Shannons blokkchiffer SP-nettverk, hva står SP for, og hva er hensikten med S og P? Maks fire setninger.</p>",
    inspera: { type: "E", regelTekst: "Maks 3 p.", regel: { min: 0, maks: 3 },
      deler: [{ del: "", poeng: 3, sporsmal: "<p>Hva står SP for, og hva er hensikten med S og P?</p>", grense: "maks fire setninger" }] },
    losning: ["Navn: Substitusjon–Permutasjon.", "S gir konfusjon, P gir diffusjon, og rundene gjentas med nøkkelbits."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kan forklare <em>hvorfor</em> et blokkchiffer trenger to ulike operasjoner, ikke bare navngi dem. Substitusjon skjuler sammenhengen mellom nøkkel og chiffertekst (forvirring). Permutasjon sprer virkningen av hver bit utover hele blokken (spredning). En vanlig feil er å bytte om hvilken operasjon som gir hva.</p>",
      mer: "<p>Hver operasjon er svak alene. Bare permutasjon flytter bitene uten å endre dem. Bare substitusjon på små biter lar mønstre overleve. Når de gjentas i mange runder med nøkkelen blandet inn, avhenger hver bit i chifferteksten av alle bitene i klarteksten og nøkkelen. AES er bygd på denne måten.</p>",
      lenker: [["02-krypto.html#fane=symmetrisk&oppg=viz-bitflipp", "Shannon, SP-nettverk og AES"]]
    }
  });
  P("11", { type: "skjonn",
    svar: [{ del: "", tekst: "<p>SP står for <b>substitusjon og permutasjon</b>. Substitusjon (S-bokser) bytter ut små blokker med andre etter en ikke-lineær tabell og gir <b>konfusjon</b>: sammenhengen mellom nøkkel/klartekst og chiffertekst blir skjult. Permutasjon (P) flytter bitene rundt i blokken og gir <b>diffusjon</b>: endres én bit i klarteksten, endres mange bit i chifferteksten. Ved å gjenta S og P i mange runder med nøkkelbits blandet inn viskes statistiske mønstre ut (AES bygger på dette).</p>",
      poeng: ["SP = substitusjon og permutasjon (1p)", "S: erstatter blokker, gir konfusjon (1p)", "P: flytter bit, gir diffusjon / sprer endringer (1p)"] }],
    hvorfor: {
      eli5: "<p>S bytter bokstaver ut med andre etter en hemmelig tabell. P stokker om rekkefølgen. Gjør du det mange ganger, ser resultatet helt tilfeldig ut.</p>",
      normal: "<p>Én runde substitusjon og permutasjon er svak, men gjentatt 10–20 ganger med nøkkelen blandet inn blir det umulig å se sammenhengen mellom klartekst og chiffertekst. S skjuler sammenhengen (konfusjon), P sprer endringer utover hele blokken (diffusjon).</p>",
      teknisk: "<p>Kryptolysarket (s. 25–26): S-boksene er den ikke-lineære delen; uten dem ville chifferet vært et lineært ligningssystem som kan løses. Permutasjonslaget sørger for at utgangen fra én S-boks går inn i flere S-bokser i neste runde, så lavineffekten oppstår. AES bruker SubBytes (S), ShiftRows og MixColumns (diffusjon) og AddRoundKey.</p>" } });

  add({
    key: "H2026-12", oppgave_nr: "Oppgave 12", del: D2,
    ark: "Perfekt kryptering", title: "Engangsnøkkel med XOR",
    points: 6, block: "krypto", tema: ["one-time pad", "XOR", "perfekt kryptering", "Vernam"],
    oppgave: "<p>A) (1 p) Med nøkkel K = 111 og melding M = 010, hva blir chifferteksten? (C = M ⊕ K)</p><p>B) (1 p) Hvordan dekrypterer vi nå meldingen?</p><p>C) (2 p) Hvorfor heter perfekt kryptering perfekt kryptering?</p><p>D) (2 p) Hvis vi skal sende en ny melding nå, M' = 1000, hvordan vil vi gjøre dette?</p>",
    inspera: { type: "E", regelTekst: "Maks 6 p.", regel: { min: 0, maks: 6 },
      deler: [
        { del: "A)", poeng: 1, sporsmal: "<p>C = M ⊕ K med K = 111, M = 010</p>", grense: "" },
        { del: "B)", poeng: 1, sporsmal: "<p>Hvordan dekrypterer vi?</p>", grense: "" },
        { del: "C)", poeng: 2, sporsmal: "<p>Hvorfor «perfekt»?</p>", grense: "" },
        { del: "D)", poeng: 2, sporsmal: "<p>Ny melding M' = 1000</p>", grense: "" }
      ] },
    losning: ["010 ⊕ 111 = 101.", "M = C ⊕ K = 101 ⊕ 111 = 010.", "Tilfeldig nøkkel, like lang, brukt én gang → chifferteksten sier ingenting om klarteksten.", "Ny, tilfeldig nøkkel på minst 4 bit; aldri gjenbruk 111."],
    forstaa: {
      tester: "<p>A og B tester at man kan regne XOR og ser at samme operasjon både krypterer og dekrypterer. C og D tester om man kan de tre vilkårene for perfekt kryptering og bruke dem. I D brytes to av dem samtidig: nøkkelen 111 er for kort til en melding på fire bit, og den er allerede brukt. Svaret må derfor være en ny, tilfeldig nøkkel, ikke en forlenget eller gjenbrukt nøkkel.</p>",
      mer: "<p>«Perfekt» betyr at sikkerheten ikke avhenger av regnekraft. AES er sikker fordi ingen kan regne seg gjennom nøkkelrommet i praksis. Engangsnøkkelen er sikker fordi chifferteksten ikke inneholder informasjon om klarteksten i det hele tatt. Prisen er at man må dele like mye tilfeldig nøkkelmateriale på forhånd som man skal sende.</p>",
      lenker: [["02-krypto.html#fane=symmetrisk&oppg=viz-xorov", "XOR steg for steg"], ["02-krypto.html#fane=symmetrisk&oppg=viz-xor", "Hvorfor bare én gang?"]]
    }
  });
  P("12", { type: "skjonn",
    svar: [
      { del: "A)", tekst: "<p>C = 010 ⊕ 111 = <b>101</b> (bitvis: 0⊕1=1, 1⊕1=0, 0⊕1=1).</p>", poeng: ["101 (1p)"] },
      { del: "B)", tekst: "<p>XOR chifferteksten med samme nøkkel: M = C ⊕ K = 101 ⊕ 111 = <b>010</b>. Det virker fordi K ⊕ K = 0, så (M ⊕ K) ⊕ K = M.</p>", poeng: ["C ⊕ K med samme nøkkel (1p)"] },
      { del: "C)", tekst: "<p>Når nøkkelen er helt tilfeldig, minst like lang som meldingen og bare brukes én gang, er hvert bit i chifferteksten like sannsynlig 0 som 1 uansett klartekst. Alle klartekster av den lengden er like sannsynlige gitt chifferteksten, så den lekker ingen informasjon. Chifferet kan ikke knekkes selv med uendelig regnekraft (Shannons perfekte hemmelighetssikkerhet).</p>", poeng: ["Vilkårene: tilfeldig, like lang, brukt én gang (1p)", "Chifferteksten gir ingen informasjon om klarteksten / ubrytbart uansett regnekraft (1p)"] },
      { del: "D)", tekst: "<p>Vi må lage en <b>ny, helt tilfeldig nøkkel på minst 4 bit</b> (like lang som M'), utveksle den sikkert med mottakeren på forhånd, og beregne C' = M' ⊕ K'. Den gamle nøkkelen 111 kan ikke brukes: den er for kort, og gjenbruk av en engangsnøkkel bryter perfekt sikkerhet (C ⊕ C' lekker M ⊕ M').</p>", poeng: ["Ny tilfeldig nøkkel minst like lang som meldingen (1p)", "Ikke gjenbruk / sikker utveksling på forhånd (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>XOR er som en bryter: samme nøkkel slår av og på igjen. Bruker du en ny, tilfeldig nøkkel hver gang, kan ingen gjette hva som sto der.</p>",
      normal: "<p>Engangsnøkkelen er bevist ubrytbar, men bare hvis alle tre vilkårene holder. Problemet i praksis er å lage og dele så mye tilfeldig nøkkelmateriale på forhånd. Derfor kan ikke Bob bare sende en ny melding med samme nøkkel.</p>",
      teknisk: "<p>Gjenbruk: C ⊕ C' = (M ⊕ K) ⊕ (M' ⊕ K) = M ⊕ M', og med kjent struktur i meldingene kan begge gjenvinnes (Venona). Kryptolysarket s. 20: hvert bit har 50 % sjanse for å bli flippet uansett klartekst. Strømchiffer etterligner dette med en pseudotilfeldig nøkkelstrøm, men er da ikke lenger perfekte.</p>" } });

  add({
    key: "H2026-13", oppgave_nr: "Oppgave 13", del: D2,
    ark: "PKI", title: "Nøkkelbruk, selvsignering og egen CA",
    points: 6, block: "pki", tema: ["PKI", "selvsignert", "mellomliggende CA", "rotsertifikat", "nøkkelbruk"],
    oppgave: "<p>A) (1 p) Hvor mange anvendelser er det anbefalt å ha per nøkkel?</p><p>B) (1 p) Hvor mye sikkerhet gir selvsignering?</p><p>C) (1 p) Hvem kan autentisere sertifikatet til et mellomliggende CA?</p><p>D) (3 p) Bob Inc. har blitt et stort konsern og har satt opp sin egen sertifikatutsteder (CA). Konsernet vil at alle egne, sentralt administrerte klientmaskiner skal stole på sertifikatene CA-en utsteder. Hvordan kan Bob Inc. få det til, og hva kreves? Tekniske tiltak, ikke organisatoriske. Maks tre linjer.</p>",
    inspera: { type: "E", regelTekst: "Maks 6 p.", regel: { min: 0, maks: 6 },
      deler: [
        { del: "A)", poeng: 1, sporsmal: "<p>Anvendelser per nøkkel</p>", grense: "" },
        { del: "B)", poeng: 1, sporsmal: "<p>Sikkerhet fra selvsignering</p>", grense: "" },
        { del: "C)", poeng: 1, sporsmal: "<p>Hvem autentiserer et mellomliggende CA-sertifikat?</p>", grense: "" },
        { del: "D)", poeng: 3, sporsmal: "<p>Egen CA for konsernets klienter</p>", grense: "maks tre linjer" }
      ] },
    losning: ["A: én.", "B: ingen.", "C: CA-en over den (som signerte det), til slutt rot-CA.", "D: legg rotsertifikatet i tillitslageret på alle klientene, sentralt (GPO/MDM)."],
    forstaa: {
      tester: "<p>A til C tester grunnreglene for nøkler og sertifikater. D er en overføringsoppgave: man må forstå at validering alltid ender i et rotsertifikat klienten allerede stoler på. Løsningen er derfor å få den egne roten inn i tillitslageret på alle klientene, og å gjøre det på en autentisk måte. En vanlig feil er å tro at en offentlig CA må signere de interne sertifikatene.</p>",
      mer: "<p>Kurset viser samme mekanisme ved TLS-inspeksjon: proxyen har en intern CA som er lagt inn som klarert rot på de interne maskinene. Når alle klientene stoler på roten, blir CA-ens private nøkkel svært verdifull. Den som stjeler den, kan lage gyldige sertifikater for hva som helst. Verktøyene for sentral utrulling, som gruppepolicy og MDM, står ikke på lysarkene. <span class=\"tag\">Ikke pensum</span></p>",
      lenker: [["03-pki.html#fane=kjede&oppg=fv-kjede", "Klikkbar sertifikatkjede"], ["03-pki.html#fane=tillit&oppg=viz-modeller", "Tillitsmodeller og egen CA i konsern"]]
    }
  });
  P("13", { type: "skjonn",
    svar: [
      { del: "A)", tekst: "<p><b>Én</b>: én nøkkel, én anvendelse (f.eks. egne nøkler til signering og til kryptering).</p>", poeng: ["Én (1p)"] },
      { del: "B)", tekst: "<p><b>Ingen</b>. Hvem som helst kan selvsignere et sertifikat med hvilket navn som helst; signaturen beviser bare at det ikke er utilsiktet korrupt.</p>", poeng: ["Ingen sikkerhet (1p)"] },
      { del: "C)", tekst: "<p>Den overordnede CA-en som har signert det, altså <b>rot-CA-en</b> (eller en mellomliggende CA over den i kjeden). Man verifiserer signaturen med den overordnede CA-ens offentlige nøkkel.</p>", poeng: ["Overordnet/rot-CA (1p)"] },
      { del: "D)", tekst: "<p>Bob Inc. må installere sitt eget <b>rot-CA-sertifikat som klarert rot i tillitslageret (trust store)</b> på alle klientene, og distribuere det sentralt og autentisk, f.eks. med gruppepolicy (GPO) i Active Directory eller MDM. Mellomliggende CA-sertifikater kan også distribueres, og CA-ens private nøkkel må beskyttes godt (f.eks. i HSM), siden alle klientene nå stoler blindt på den.</p>",
        poeng: ["Rotsertifikatet i tillitslageret på klientene (1p)", "Sentral, autentisk distribusjon (GPO/MDM) (1p)", "Krav: beskyttet CA-nøkkel / riktige sertifikatfelt / mellomliggende sertifikater (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>Datamaskinene har en liste over hvem de stoler på. Bob må få sin egen CA på den lista på alle maskinene.</p>",
      normal: "<p>Validering av sertifikater starter i et rotsertifikat som allerede ligger lagret hos klienten. Bob Inc.s CA er ikke blant rotene som følger med operativsystemet og nettleseren, så det må legges inn. Når maskinene er sentralt administrert, kan IT dytte det ut til alle samtidig.</p>",
      teknisk: "<p>PKI-lysarket: én nøkkel per anvendelse (s. 19), selvsignering gir ingen sikkerhet (s. 36), og validering starter fra roten som er forhåndslagret (s. 33). Rotsertifikatet er selvsignert; det er tilliten i tillitslageret, ikke signaturen, som gjør det autentisk. Distribusjonskanalen må være autentisk, ellers kan en angriper plante sin egen rot. Merk at enkelte programmer (f.eks. Firefox) har eget tillitslager og må konfigureres for seg.</p>" } });

  /* =====================================================================
     DEL 3: NETTVERKS-, SYSTEM- OG KOMMUNIKASJONSSIKKERHET
     ===================================================================== */

  var FW = "iptables -P INPUT DROP\niptables -P FORWARD DROP\niptables -P OUTPUT ACCEPT\niptables -A INPUT -i lo -j ACCEPT\n" +
    "iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -p tcp -s 10.0.14.0/24 --dport ssh -j ACCEPT\n" +
    "iptables -A OUTPUT -p tcp --dport smtp -j DROP\n# Trafikk mellom nettene\niptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\n" +
    "iptables -A FORWARD -p tcp -s 10.0.14.0/24 -d 10.0.50.0/24 --dport http -j ACCEPT\niptables -A FORWARD -p tcp -s 10.0.14.0/24 -d 10.0.50.0/24 --dport https -j ACCEPT\n" +
    "iptables -A FORWARD -p tcp -d 10.0.50.0/24 --dport ssh -j DROP\niptables -A FORWARD -p tcp -s 10.0.14.0/24 -d 10.0.50.0/24 --dport ssh -j ACCEPT\n" +
    "iptables -A FORWARD -p tcp -s 10.0.14.0/24 -d 10.0.50.0/24 --dport ms-wbt-server -j ACCEPT\niptables -A FORWARD -p tcp -d 10.0.50.0/24 --dport microsoft-ds -j REJECT\n" +
    "iptables -A FORWARD -p tcp --dport telnet -j DROP\niptables -A FORWARD -p udp -s 10.0.14.0/24 -d 10.0.50.0/24 --dport smtp -j ACCEPT\n" +
    "iptables -A FORWARD -p tcp ! -s 10.0.14.0/24 -d 10.0.50.0/24 --dport ftp -j ACCEPT\niptables -A FORWARD -j DROP\niptables -I FORWARD 2 -p tcp --dport telnet -j ACCEPT";
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  add({
    key: "H2026-14", oppgave_nr: "Oppgave 14", del: D3,
    ark: "Brannmurregler", title: "iptables: slipper tilkoblingen gjennom?",
    points: 6, block: "nettverk", tema: ["iptables", "brannmur", "FORWARD", "INPUT", "regelrekkefølge"],
    gjenganger: ["H2025-19", "H2024-24"],
    oppgave: "<p>Bob Inc. har en Linux-brannmur mellom to nett:</p><ul><li>Klientnettet 10.0.14.0/24, brannmuren har 10.0.14.1</li><li>Servernettet 10.0.50.0/24, brannmuren har 10.0.50.1</li></ul><p>Kommandoene kjøres i rekkefølgen de står:</p><pre><code>" + esc(FW) + "</code></pre><p>Alle tilkoblingene er nye. Slipper de gjennom (ja/nei)? <em>0,5 p per riktig, -0,5 per feil.</em></p>",
    inspera: {
      type: "M", regelTekst: "0,5 p per riktig, -0,5 per feil, maks 6, min 0.", regel: r(6),
      kolonner: ["Ja", "Nei"], multi: false,
      rader: [
        { s: "FTP fra 10.0.14.5 til 10.0.50.10", svar: [1], explain: "<p>FTP-regelen har <code>! -s 10.0.14.0/24</code>: den slipper bare FTP fra <em>andre</em> nett enn klientnettet. Ingen annen regel matcher, så siste <code>-j DROP</code> tar den. <strong>Nei.</strong></p>" },
        { s: "HTTPS fra 10.0.14.5 til 10.0.50.10", svar: [0], explain: "<p>Egen ACCEPT-regel for https fra klientnett til servernett. <strong>Ja.</strong></p>" },
        { s: "HTTP fra 10.0.14.5 til brannmuren (10.0.14.1)", svar: [1], explain: "<p>Trafikk <em>til</em> brannmuren går i INPUT. Der slippes bare lo, etablerte og SSH fra klientnettet; policy er DROP. <strong>Nei.</strong></p>" },
        { s: "SMTP fra 10.0.14.5 til 10.0.50.10", svar: [1], explain: "<p>SMTP går over TCP, men ACCEPT-regelen gjelder <code>-p udp</code>. Ingen TCP-regel matcher, så DROP. (OUTPUT-regelen for smtp er irrelevant, den gjelder trafikk fra brannmuren selv.) <strong>Nei.</strong></p>" },
        { s: "SMB fra 10.0.14.5 til 10.0.50.10", svar: [1], explain: "<p>SMB = microsoft-ds (tcp/445), som får REJECT. <strong>Nei.</strong></p>" },
        { s: "SSH fra 10.0.14.5 til brannmuren (10.0.14.1)", svar: [0], explain: "<p>INPUT har ACCEPT for SSH fra 10.0.14.0/24. <strong>Ja.</strong></p>" },
        { s: "RDP fra 10.0.14.5 til 10.0.50.10", svar: [0], explain: "<p>RDP = ms-wbt-server (tcp/3389), som har ACCEPT fra klientnettet. <strong>Ja.</strong></p>" },
        { s: "HTTP fra 10.25.34.55 til 10.0.50.10", svar: [1], explain: "<p>HTTP-regelen krever kilde i 10.0.14.0/24. 10.25.34.55 er utenfor, så DROP. <strong>Nei.</strong></p>" },
        { s: "SSH fra 10.0.14.5 til 10.0.50.10", svar: [1], explain: "<p>Regelen <code>-d 10.0.50.0/24 --dport ssh -j DROP</code> står <em>før</em> ACCEPT-regelen for SSH fra klientnettet og matcher først. ACCEPT-regelen er skygget. <strong>Nei.</strong></p>" },
        { s: "SSH fra 10.0.50.10 til brannmuren (10.0.50.1)", svar: [1], explain: "<p>INPUT slipper bare SSH fra klientnettet 10.0.14.0/24, ikke fra servernettet. <strong>Nei.</strong></p>" },
        { s: "HTTP fra 10.0.14.5 til 10.0.50.10", svar: [0], explain: "<p>ACCEPT-regel for http fra klientnett til servernett. <strong>Ja.</strong></p>" },
        { s: "Telnet fra 10.0.14.5 til 10.0.50.10", svar: [0], explain: "<p>Siste kommando er <code>-I FORWARD 2</code>: den <em>settes inn</em> som regel 2, rett etter ESTABLISHED-regelen og før telnet-DROP. Telnet treffer ACCEPT først. <strong>Ja.</strong></p>" }
      ]
    },
    losning: [
      "Bestem kjede: til brannmurens egen IP = INPUT, mellom nettene = FORWARD.",
      "Skriv opp FORWARD i faktisk rekkefølge: 1 ESTABLISHED, 2 telnet ACCEPT (satt inn med -I), 3 http, 4 https, 5 ssh DROP, 6 ssh ACCEPT (skygget), 7 RDP, 8 SMB REJECT, 9 telnet DROP, 10 udp smtp, 11 ftp fra ikke-klientnett, 12 DROP.",
      "Første regel som matcher vinner. Ja: HTTPS, SSH til 10.0.14.1, RDP, HTTP fra klientnettet, Telnet. Resten nei."
    ],
    tips: ["Fellene: -I setter inn (ikke legger til), ! snur kildebetingelsen, udp ≠ tcp, og en DROP før en ACCEPT skygger den.", "Lær portnavnene: ms-wbt-server = RDP 3389, microsoft-ds = SMB 445."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kan kjøre en pakke gjennom regelsettet slik brannmuren gjør. Først velges kjede: går pakken til brannmuren selv (INPUT) eller gjennom den (FORWARD)? Deretter vinner første regel som treffer, og standardpolicyen tar resten. I tillegg krever flere rader detaljer: <code>-I FORWARD 2</code> setter inn en regel foran de andre, <code>!</code> snur kildebetingelsen, portene står som tjenestenavn, og SMTP går over TCP, ikke UDP.</p>",
      mer: "<p>Lysarkene viser porter som tall og regler lagt til med <code>-A</code>. <code>-I</code>, <code>-P</code>, <code>!</code> og tjenestenavnene fra <code>/etc/services</code> (for eksempel <code>ms-wbt-server</code> = RDP 3389 og <code>microsoft-ds</code> = SMB 445) må man kunne fra før. <span class=\"tag\">Ikke pensum</span> Med -0,5 per feil er ren gjetting null verdt i snitt. Står man uten grunnlag mellom ja og nei, kan raden like gjerne stå tom.</p>",
      lenker: [["09-nettverk.html#fane=brannmur&oppg=viz-iptables", "iptables-treneren"], ["09-nettverk.html#fane=brannmur&oppg=fx-iptables-kjeder", "Én pakke gjennom fem regler"], ["eksamen.html#oppg=o-H2025-24", "H2025 oppgave 24: iptables med portnummer"]]
    }
  });
  P("14", { type: "eksamen", hvorfor: {
    eli5: "<p>Brannmuren er en dørvakt med en liste. Hun leser lista ovenfra og gjør det første som passer. Den siste linja ble limt inn øverst, så den gjelder før de andre.</p>",
    normal: "<p>Avgjør først om pakken skal <em>til</em> brannmuren (INPUT) eller <em>gjennom</em> den (FORWARD). Les så reglene i rekkefølge; første treff bestemmer. Ingen treff gir policy (DROP).</p>",
    teknisk: "<p><code>-A</code> legger til nederst, <code>-I KJEDE n</code> setter inn på plass n og skyver resten ned. <code>! -s</code> matcher alt som ikke er i nettet. Protokollmatch (<code>-p udp</code>) må stemme: SMTP er TCP/25. REJECT og DROP stopper begge, REJECT sender i tillegg en feilmelding tilbake. ESTABLISHED,RELATED-regelen gjelder ikke nye tilkoblinger.</p>" } });

  add({
    key: "H2026-15", oppgave_nr: "Oppgave 15", del: D3,
    ark: "Datadiode", title: "Hvilken protokoll gjennom en datadiode?",
    points: 1, block: "nettverk", tema: ["datadiode", "UDP", "TCP", "enveis"],
    oppgave: "<p>Du har en ekte datadiode mellom to nettverk: trafikk kan sendes fra A til B, men det er fysisk umulig å sende fra B til A. Dioden er eneste forbindelse. Hvilken protokoll kan brukes direkte gjennom dioden?</p>",
    inspera: {
      type: "F1", regelTekst: "1 p for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      alternativer: ["UDP", "RDP", "TCP", "Alle"], svar: 0,
      explain: ["Riktig: UDP er forbindelsesløs og trenger ingen svar tilbake.", "RDP går over TCP og er dessuten interaktivt (skjermbilde én vei, tastetrykk den andre).", "TCP krever treveis håndtrykk (SYN, SYN-ACK, ACK) og kvitteringer tilbake.", "TCP-baserte protokoller virker ikke direkte."]
    },
    losning: ["Bare en protokoll som aldri trenger svar, virker: UDP."],
    forstaa: {
      tester: "<p>Oppgaven tester om man vet hva en protokoll trenger av trafikk tilbake. TCP setter opp forbindelsen med et treveis håndtrykk og kvitterer for data, så den trenger trafikk begge veier. UDP bare sender. RDP er en distraktor: det er en applikasjonsprotokoll som går over TCP. Oppgaven forutsetter at man kjenner forskjellen på TCP og UDP fra nettverksfag.</p>",
      mer: "<p>En datadiode brukes for å få data ut av (eller inn i) et svært beskyttet nett uten at noe kan komme tilbake, for eksempel logger fra et kontrollsystem. I praksis står det en proxy på hver side som gjør om vanlig trafikk til en enveis overføring. <span class=\"tag\">Ikke pensum</span></p>",
      lenker: [["09-nettverk.html#fane=brannmur&oppg=viz-iptables", "Datadiode (rett under iptables-treneren)"], ["09-nettverk.html#fane=lag&oppg=ex-lag", "Internettstakken"]]
    }
  });
  P("15", { type: "eksamen", hvorfor: {
    eli5: "<p>Gjennom en enveis-luke kan du kaste inn brev, men aldri få svar. TCP vil alltid ha «mottatt!» tilbake, så det virker ikke. UDP bare kaster.</p>",
    normal: "<p>TCP må få SYN-ACK og ACK tilbake fra mottakeren, men ingenting kan gå fra B til A. UDP sender datagrammer uten håndtrykk og kvittering.</p>",
    teknisk: "<p>Ekte datadioder (f.eks. optiske, med bare sender på den ene siden) brukes for å hente ut data fra skjermede nett, f.eks. logger fra et kontrollsystem. Applikasjoner som bruker TCP, kan brukes via proxyer på hver side som «avslutter» TCP lokalt og sender UDP over dioden, ofte med fremoverrettet feilkorreksjon, men ikke direkte.</p>" } });

  add({
    key: "H2026-16", oppgave_nr: "Oppgave 16", del: D3,
    ark: "Logger", title: "DNS-tunnelering i loggene",
    points: 7, block: "cyberops", tema: ["DNS", "DNS-tunnelering", "eksfiltrering", "logganalyse"],
    oppgave: "<p>Utdraget under er hentet fra Bob.incs interne logger. Noe mistenkelig aktivitet skal ha funnet sted.</p>" +
      "<pre><code>04-Nov-2026 15:41:58.112 client 10.0.9.14#50122  query: outlook.office365.com IN A + (10.0.0.53)\n04-Nov-2026 15:41:59.004 client 10.0.9.22#50871  query: teams.microsoft.com IN A + (10.0.0.53)\n04-Nov-2026 15:42:01.233 client 10.0.12.37#53410 query: 0000-BEGIN-dbcreds-txt.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:01.902 client 10.0.9.14#50140  query: www.vg.no IN A + (10.0.0.53)\n04-Nov-2026 15:42:02.615 client 10.0.12.37#53410 query: 0001-host-dbprod01.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:03.741 client 10.0.12.37#53410 query: 0002-user-sa.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:04.388 client 10.0.9.31#51002  query: fs.uio.no IN A + (10.0.0.53)\n04-Nov-2026 15:42:05.120 client 10.0.12.37#53410 query: 0003-pass-Sommer2026.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:06.004 client 10.0.9.22#50904  query: settings-win.data.microsoft.com IN A + (10.0.0.53)\n04-Nov-2026 15:42:06.577 client 10.0.12.37#53410 query: 0004-db-Teknologi.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:07.943 client 10.0.12.37#53410 query: 0005-domain-bob.inc.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:08.610 client 10.0.9.14#50160  query: graph.microsoft.com IN A + (10.0.0.53)\n04-Nov-2026 15:42:09.188 client 10.0.12.37#53410 query: 0006-svcacct-backup.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:10.502 client 10.0.12.37#53410 query: 0007-key-AKIA4417ODIN.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:11.775 client 10.0.12.37#53410 query: 0008-END-dbcreds-txt.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:12.330 client 10.0.9.31#51044  query: no.wikipedia.org IN A + (10.0.0.53)\n04-Nov-2026 15:42:14.611 client 10.0.12.37#53410 query: report-complete.telemetry.update-cache.io IN A + (10.0.0.53)\n04-Nov-2026 15:42:15.230 client 10.0.9.22#50980  query: login.microsoftonline.com IN A + (10.0.0.53)</code></pre>" +
      "<p>A) (3 p) Identifiser den mistenkelige aktiviteten. Hvilken klient (IP) er involvert, hvilken teknikk er dette, og hvilken protokoll er det som misbrukes? Svar kort.</p><p>B) (3 p) Rekonstruer hva som ble stjålet. Skriv ut innholdet av filen slik det kan settes sammen fra spørringene. Er det noe spesielt med brukerne? Maks tre setninger.</p><p>C) (1 p) Hvilken ressurs må angriperen kontrollere, og hvorfor er svaret på spørringene uvesentlig?</p>",
    inspera: { type: "E", regelTekst: "Maks 7 p.", regel: { min: 0, maks: 7 },
      deler: [
        { del: "A)", poeng: 3, sporsmal: "<p>Klient, teknikk og protokoll</p>", grense: "" },
        { del: "B)", poeng: 3, sporsmal: "<p>Rekonstruer filen; noe spesielt med brukerne?</p>", grense: "maks tre setninger" },
        { del: "C)", poeng: 1, sporsmal: "<p>Hvilken ressurs, og hvorfor er svaret uvesentlig?</p>", grense: "" }
      ] },
    losning: ["Se etter én klient med nummererte, lange underdomener under samme domene.", "Sett sammen delene i rekkefølge 0000–0008.", "Dataene ligger i spørsmålet; angriperen trenger bare å se det."],
    forstaa: {
      tester: "<p>A tester om man kjenner igjen DNS-tunnelering i en logg man ikke har sett før: én klient, lange nummererte underdomener under samme ukjente domene, tett i tid. B tester at man kan lese ut dataene og se hva som er alvorlig ved kontoene. C tester om man forstår veien en DNS-spørring tar: den ender hos den autoritative navnetjeneren for domenet, og den eier angriperen. Dataene ligger i selve spørsmålet, så svaret er uten betydning.</p>",
      mer: "<p>Teknikken virker fordi DNS nesten alltid slipper ut, og fordi den interne DNS-tjeneren videresender spørringen for klienten. Kurset omtaler den som en skjult kanal. To ting krever kunnskap utenfor lysarkene: at <code>sa</code> er den innebygde administratorkontoen i Microsoft SQL Server, og at DNS har et hierarki med autoritative navnetjenere. <span class=\"tag\">Ikke pensum</span> Forsvaret er å se etter lange eller tilfeldige navn og mange oppslag mot samme domene.</p>",
      lenker: [["10-cyberops-ki.html#fane=dnstunnel&oppg=viz-dnstunnel", "DNS-tunnelering og eksfiltrering"], ["05-system.html#fane=kanaler&oppg=ex-kanaler", "Skjulte kanaler og sidekanaler"]]
    }
  });
  P("16", { type: "skjonn",
    svar: [
      { del: "A)", tekst: "<p>Klient <b>10.0.12.37</b> sender en serie nummererte spørringer med data i underdomenene til <code>telemetry.update-cache.io</code>. Teknikken er <b>DNS-tunnelering</b>, brukt til <b>dataeksfiltrering</b> (lekke data ut). Protokollen som misbrukes er <b>DNS</b> (port 53), som nesten alltid slippes ut og sjelden blir inspisert.</p>", poeng: ["10.0.12.37 (1p)", "DNS-tunnelering / eksfiltrering (1p)", "DNS (1p)"] },
      { del: "B)", tekst: "<p>Brukerne er spesielle fordi de er <b>svært privilegerte</b>: <code>sa</code> er standard systemadministrator-kontoen i SQL Server, og <code>backup</code> er en tjenestekonto som typisk har lesetilgang til alt og passord som aldri byttes. Passordet «Sommer2026» er i tillegg svakt (sesong + år), og <code>AKIA…</code> ligner en skynøkkel (AWS-tilgangsnøkkel, <i>ikke pensum</i>).</p><p>Filen <code>dbcreds.txt</code>, satt sammen i rekkefølge 0000–0008 (mellom BEGIN og END):</p>", kode: "host: dbprod01\nuser: sa\npass: Sommer2026\ndb: Teknologi\ndomain: bob.inc\nsvcacct: backup\nkey: AKIA4417ODIN",
        poeng: ["Rekonstruert innhold (2p)", "Brukerne er privilegerte: sa er databasens systemadministrator, backup er en tjenestekonto, og passordet er svakt (1p)"] },
      { del: "C)", tekst: "<p>Angriperen må kontrollere den <b>autoritative navnetjeneren for domenet update-cache.io</b>. Bobs interne DNS-server (10.0.0.53) videresender spørringene rekursivt dit, så angriperen leser dataene rett ut av spørsmålet i loggen sin. Svaret er uvesentlig fordi informasjonen allerede er levert i selve spørringen (svaret kan like gjerne være NXDOMAIN).</p>", poeng: ["Autoritativ DNS-server for domenet + data ligger i spørringen (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>Tenk at noen skriver hemmeligheter på adressefeltet til brev. Postkontoret leser adressen og leverer brevet til tyvens postkasse. Tyven trenger ikke svare; hen har allerede lest adressen.</p>",
      normal: "<p>DNS er laget for å slå opp navn, men navnet kan inneholde hva som helst. Maskinen 10.0.12.37 deler en fil i biter, nummererer dem (0000–0008, med BEGIN og END) og pakker dem inn som underdomener. Spørringene går via Bobs egen DNS-server og ut på internett til navnetjeneren som eier domenet, altså angriperen.</p>",
      teknisk: "<p>Kjennetegn på DNS-tunnelering: én klient, mange unike underdomener under samme domene, lange eller kodede etiketter, sekvensnummer og jevn takt. Mottiltak: overvåke DNS-loggene (som her), blokkere direkte DNS ut og bare tillate interne resolvere, DNS-filtrering/RPZ, og varsle på høy entropi eller volum per domene. Hendelsen betyr også at alle legitimasjonene i filen må byttes umiddelbart og at 10.0.12.37 må isoleres og undersøkes.</p>" } });

  add({
    key: "H2026-17", oppgave_nr: "Oppgave 17", del: D3,
    ark: "Bobs laptop", title: "Mistet laptop uten diskkryptering",
    points: 4, block: "system", tema: ["diskkryptering", "fysisk tilgang", "BitLocker", "LUKS", "Secure Boot"],
    oppgave: "<p>Bob mister laptopen sin på toget. Maskinen er sikret slik:</p><ul><li>Brukerkontoen krever passord for innlogging</li><li>UEFI Secure Boot er på, og BIOS hindrer oppstart fra andre medier (USB, CD)</li><li>BIOS-innstillingene er beskyttet med et sterkt passord</li><li>Harddisken er ikke kryptert</li></ul><p>a) (3 p) Forklar hvordan en angriper med fysisk tilgang kan få tak i dataene, til tross for tiltakene.</p><p>b) (1 p) Hva burde Bob ha gjort? Forklar kort hvilket tiltak som ville hindret angrepet, og nevn minst ett konkret program som utfører dette.</p>",
    inspera: { type: "E", regelTekst: "Maks 4 p.", regel: { min: 0, maks: 4 },
      deler: [
        { del: "a)", poeng: 3, sporsmal: "<p>Hvordan får angriperen tak i dataene?</p>", grense: "" },
        { del: "b)", poeng: 1, sporsmal: "<p>Hva burde Bob ha gjort?</p>", grense: "" }
      ] },
    losning: ["Alle tiltakene beskytter oppstarten av <em>denne</em> maskinen. Disken selv er ubeskyttet.", "Full diskkryptering: BitLocker, LUKS, FileVault, VeraCrypt."],
    forstaa: {
      tester: "<p>Oppgaven tester om man ser hva tiltakene faktisk beskytter. Passord, Secure Boot og BIOS-passord styrer oppstarten av <em>denne</em> maskinen, men dataene ligger ukryptert på disken. Angriperen kan ta ut disken og lese den i en annen maskin. Det er en felle å bruke tid på å knekke BIOS-passordet. Del b krever full diskkryptering og navnet på et konkret program.</p>",
      mer: "<p>Sikker oppstart og diskkryptering hører sammen. Med en TPM kan krypteringsnøkkelen bindes til maskinen og til en uendret oppstart. Da kan disken bare låses opp i riktig maskin, og ikke hvis noen har tuklet med oppstarten.</p>",
      lenker: [["05-system.html#fane=tiltrodd&oppg=viz-oppstart", "Sikker oppstart, TPM og BitLocker"]]
    }
  });
  P("17", { type: "skjonn",
    svar: [
      { del: "a)", tekst: "<p>Angriperen skrur ut harddisken/SSD-en og kobler den til en annen datamaskin (f.eks. med en USB-adapter). Der monteres den som en vanlig datadisk, og alle filene kan leses direkte. Innloggingspassordet, Secure Boot og BIOS-passordet styrer bare hvordan <em>Bobs maskin</em> starter, og gjelder ikke når disken leses fra en annen maskin; siden disken ikke er kryptert, ligger dataene i klartekst. (Alternativt kan BIOS nullstilles via jumper/CMOS-batteri og maskinen startes fra USB.)</p>",
        poeng: ["Ta ut disken og les den i en annen maskin (1p)", "Forklarer at tiltakene bare beskytter oppstart/innlogging på denne maskinen (1p)", "Data ligger ukryptert i klartekst på disken (1p)"] },
      { del: "b)", tekst: "<p><b>Full diskkryptering</b>, helst bundet til TPM og med PIN eller passord ved oppstart, slik at disken er uleselig uten nøkkelen. Eksempler: <b>BitLocker</b> (Windows), <b>LUKS</b> (Linux), FileVault (macOS) eller VeraCrypt.</p>", poeng: ["Full diskkryptering + ett program (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>Bob låste døra til huset, men tyven tok med seg hele safen. Uten kode på selve safen (kryptering) kan tyven åpne den hjemme.</p>",
      normal: "<p>Tilgangskontroll i operativsystemet virker bare når det operativsystemet kjører. Den som har disken i hånda, kan lese den med et annet system. Bare kryptering beskytter data i ro mot fysisk tyveri.</p>",
      teknisk: "<p>Pentestlysarket (boot-angrep, s. 21): fysisk tilgang lar deg starte et alternativt OS; mottiltaket er sikker oppstart <em>og</em> full diskkryptering. Secure Boot sikrer integriteten til oppstartskjeden, ikke konfidensialiteten til dataene. TPM-bundet kryptering uten PIN beskytter mot uttak av disken, men PIN ved oppstart gir i tillegg vern mot angrep på den påslåtte maskinen.</p>" } });

  add({
    key: "H2026-18", oppgave_nr: "Oppgave 18", del: D3,
    ark: "pcap", title: "Finn FTP-passordet i en stor pcap",
    points: 3, block: "nettverk", tema: ["pcap", "Wireshark", "tshark", "FTP", "klartekst"],
    oppgave: "<p>I oblig 4 lå det et FTP-passord gjemt i en pcap-fil. Anta at du skal gjøre samme prosess på nytt, men at filen er ti ganger så stor og for lang til å prosesseres manuelt.</p><p>(2 p) Beskriv kort hvordan du går frem for å finne det, inkludert hvilke verktøy du bruker.</p><p>(1 p) Forklar kort hvorfor passordet var lesbart.</p><p><i>PS: Akkurat som du ikke skal gjøre obliger i LLMer, kan du heller ikke gjøre det her.</i></p>",
    inspera: { type: "E", regelTekst: "Maks 3 p.", regel: { min: 0, maks: 3 },
      deler: [
        { del: "1)", poeng: 2, sporsmal: "<p>Fremgangsmåte og verktøy</p>", grense: "kort" },
        { del: "2)", poeng: 1, sporsmal: "<p>Hvorfor var passordet lesbart?</p>", grense: "kort" }
      ] },
    losning: ["Filtrer i stedet for å lese: Wireshark-/tshark-filter på FTP og PASS-kommandoen.", "FTP er ukryptert."],
    forstaa: {
      tester: "<p>Oppgaven tester to ting. Man må forstå hvorfor passordet var lesbart: FTP sender brukernavn og passord ukryptert. Og man må vise at man kan skalere arbeidet ved å filtrere i stedet for å bla gjennom pakkene. Poenget er å filtrere på protokollen og på kommandoen som sender passordet.</p>",
      mer: "<p>Kurset nevner Wireshark og Tcpdump, men ikke filtersyntaksen. Konkrete filtre som <code>ftp.request.command == \"PASS\"</code>, kommandolinjeverktøyet tshark og søk med <code>strings</code> og <code>grep</code> må man kunne fra før. <span class=\"tag\">Ikke pensum</span> Samme lærdom gjelder Telnet, HTTP og andre ukrypterte protokoller: alle som ser trafikken, kan lese innholdet.</p>",
      lenker: [["verktoy.html#fane=kartlegging&oppg=vt-wireshark-h", "Wireshark i verktøyoversikten"], ["09-nettverk.html#fane=ids&oppg=scen-nett-pentest", "IPS og analyse av store pcap-filer"], ["eksamen.html#oppg=o-H2025-23", "H2025 oppgave 23: kryptert eller ukryptert protokoll"]]
    }
  });
  P("18", { type: "skjonn",
    svar: [
      { del: "1)", tekst: "<p>Åpne filen i <b>Wireshark</b> og bruk et visningsfilter, f.eks. <code>ftp</code> eller <code>ftp.request.command == \"PASS\"</code>, så bare innloggingen vises; «Follow TCP Stream» viser USER og PASS. For en svært stor fil kan det samme gjøres på kommandolinja med <b>tshark</b>, eller med <code>strings</code>/<code>grep</code>:</p>",
        kode: "tshark -r stor.pcap -Y 'ftp.request.command == \"PASS\"' -T fields -e ip.src -e ftp.request.arg",
        poeng: ["Filtrer på FTP / PASS i stedet for manuell gjennomgang (1p)", "Konkret verktøy: Wireshark/tshark (eller grep/strings) (1p)"] },
      { del: "2)", tekst: "<p>FTP sender alt, også brukernavn og passord (kommandoene USER og PASS på kontrollkanalen, port 21), i <b>klartekst</b> uten kryptering. Den som fanger trafikken, kan lese det direkte. Bruk SFTP eller FTPS i stedet.</p>", poeng: ["FTP er ukryptert/klartekst (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>I stedet for å lese hele boka ser du bare etter ordet «PASS». Og passordet står der fordi FTP sender alt som et postkort, ikke i en konvolutt.</p>",
      normal: "<p>Store opptak leses ikke linje for linje. Man filtrerer på protokollen og kommandoen man leter etter. FTP-passord er lesbare fordi protokollen ikke krypterer noe.</p>",
      teknisk: "<p>Wireshark har egne dissektorer for FTP (<code>ftp.request.command</code>, <code>ftp.request.arg</code>). tshark er Wireshark uten grafisk grensesnitt og egner seg for skripting og store filer. Krypterte alternativer: FTPS (FTP over TLS) og SFTP (filoverføring over SSH).</p>" } });

  add({
    key: "H2026-19", oppgave_nr: "Oppgave 19", del: D3,
    ark: "Lokasjon", title: "Angrepet kom fra Sverige, men angriperen?",
    points: 3, block: "cyberops", tema: ["attribusjon", "VPN", "Tor", "botnett", "proxy"],
    oppgave: "<p>Bob Inc. har vært utsatt for et cyberangrep. Analyse av logger og samarbeid med internettleverandører bekrefter at all angrepstrafikk kom fra servere som fysisk befant seg i Sverige.</p><p>A) (1 p) Forklar i én setning hvorfor det likevel ikke er sikkert at angriperen befant seg i Sverige.</p><p>B) (2 p) Beskriv minst to metoder en angriper kan bruke for å skjule sin egentlige lokasjon. Én setning om hver.</p>",
    inspera: { type: "E", regelTekst: "Maks 3 p.", regel: { min: 0, maks: 3 },
      deler: [
        { del: "A)", poeng: 1, sporsmal: "<p>Hvorfor ikke sikkert?</p>", grense: "én setning" },
        { del: "B)", poeng: 2, sporsmal: "<p>To metoder for å skjule lokasjon</p>", grense: "én setning per metode" }
      ] },
    losning: ["Serverne er bare siste hopp; angriperen kan styre dem fra hvor som helst.", "VPN/proxy, Tor, kaprede maskiner/botnett, leide servere."],
    forstaa: {
      tester: "<p>Oppgaven tester skillet mellom hvor trafikken kom fra og hvor angriperen er. Serverne i Sverige er bare det siste leddet i kjeden. Man skal kunne nevne konkrete måter å legge ledd imellom på, som VPN, Tor, kaprede maskiner og leide servere. Én setning om hver holder.</p>",
      mer: "<p>Derfor er attribusjon vanskelig. Etterforskere ser på andre spor enn IP-adressen: verktøy og arbeidsmåte, tidssoner, språk i koden og gjenbruk av infrastruktur fra tidligere angrep. Ofte trengs samarbeid mellom land for å følge kjeden bakover.</p>",
      lenker: [["10-cyberops-ki.html#fane=aktorer&oppg=viz-aktorer", "Hvem ser hva i kjeden?"], ["09-nettverk.html#fane=ipsec&oppg=sp-tor", "Sky-VPN og Tor"]]
    }
  });
  P("19", { type: "skjonn",
    svar: [
      { del: "A)", tekst: "<p>Serverne i Sverige kan bare være mellomledd (kaprede maskiner, leide servere eller VPN-noder) som angriperen fjernstyrer fra et helt annet land, så de viser bare siste hopp, ikke hvor angriperen sitter.</p>", poeng: ["Mellomledd / siste hopp (1p)"] },
      { del: "B)", tekst: "<ul><li><b>VPN eller proxy:</b> trafikken går kryptert til en tjener i et annet land, og offeret ser bare tjenerens IP-adresse.</li><li><b>Tor (løkruting):</b> trafikken sendes gjennom flere krypterte hopp, og ingen enkeltnode kjenner både avsender og mottaker.</li><li><b>Kaprede maskiner / botnett som hoppepunkter:</b> angriperen angriper fra andres kompromitterte servere, gjerne i flere ledd.</li><li><b>Leide skyservere/VPS</b> betalt anonymt i landet man vil se ut som man kommer fra.</li></ul>", poeng: ["Én metode forklart (1p)", "Én metode til forklart (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>Det er som å sende et brev via en venn i Sverige. Poststempelet sier Sverige, men du bor et helt annet sted.</p>",
      normal: "<p>IP-adresser forteller hvor siste maskin i kjeden står, ikke hvor personen bak tastaturet er. Angripere bruker bevisst mellomledd for å skjule seg og for å gjøre attribusjon vanskelig.</p>",
      teknisk: "<p>Attribusjon er derfor en egen disiplin i trusseletterretning: man ser på TTP-er, verktøy, infrastruktur over tid, språk, arbeidstider og etterretning, ikke bare IP. Statsaktører bruker gjerne også falske flagg (bevisst plantede spor som peker mot andre).</p>" } });

  /* =====================================================================
     DEL 4: AUTENTISERING OG IAM
     ===================================================================== */

  add({
    key: "H2026-20", oppgave_nr: "Oppgave 20", del: D4,
    ark: "Passnøkler", title: "Arkitektur for passnøkler",
    points: 3, block: "autentisering", tema: ["passnøkler", "FIDO", "WebAuthn", "challenge-respons", "autentikator"],
    oppgave: "<p>Figuren viser en enkel arkitektur for online brukerautentisering med passnøkler. Flytt tekstelementene til riktig plass.</p><p><em>0,5 p per riktig, -0,5 per feil, 3 p for alle riktig.</em></p>",
    figur: { beskrivelse: "Tre parter på rekke fra venstre mot høyre: Bruker (personikon), Klient (boks med laptop) og Autentiseringstjenere (boks med tre servere). En bred pil fra bruker til klient er merket «Bruker autentiserer til klient», og en bred pil fra klient til tjener er merket «Klient autentiserer til tjener». Over den siste går en buet pil fra tjener til klient, og under går en buet pil fra klient til tjener. Tomme plasser: ved pilen mellom bruker og klient, inne i klientboksen, på hver av de to buede pilene, og inne i tjenerboksen." },
    inspera: {
      type: "D", regelTekst: "0,5 p per riktig, -0,5 per feil, 3 p for alle riktig.", regel: r(3, { alleRiktig: 3 }),
      tekst: null,
      bank: ["Autentikator", "Passnøkler", "Challenge", "Respons", "Offentlige nøkler"],
      felt: [
        { etikett: "Ved pilen bruker → klient", svar: 0, explain: "<p>Brukeren autentiserer seg lokalt til klienten med en <strong>autentikator</strong> (PIN, fingeravtrykk, ansikt) før klienten får bruke passnøkkelen. Første etappe.</p>" },
        { etikett: "Inne i klientboksen", svar: 1, explain: "<p>Klienten (eller en brikke) lagrer <strong>passnøkler</strong>, altså private nøkler, én per autentiseringstjener.</p>" },
        { etikett: "Buet pil tjener → klient (over)", svar: 2, explain: "<p>Tjeneren sender en tilfeldig <strong>challenge</strong> til klienten.</p>" },
        { etikett: "Buet pil klient → tjener (under)", svar: 3, explain: "<p>Klienten signerer challengen med passnøkkelen og sender en signert <strong>respons</strong>.</p>" },
        { etikett: "Inne i tjenerboksen", svar: 4, explain: "<p>Tjenerne har bare <strong>offentlige nøkler</strong> for klienten og verifiserer signaturen med dem. Det finnes ingen hemmelighet på serversiden som kan lekke.</p>" }
      ]
    },
    losning: ["Etappe 1 (lokal): bruker → klient med autentikator.", "Etappe 2 (online): tjeneren sender challenge, klienten signerer med passnøkkelen, tjeneren verifiserer med offentlig nøkkel."],
    avvik: "Avskriften viser fem elementer og fem tomme plasser, men poengsummen (0,5 per felt, maks 3) tilsier seks. Plasseringen følger figuren på autentiseringslysarket s. 21.",
    tips: ["Passnøkkel = privat nøkkel på klienten. Tjeneren lagrer aldri passnøkkelen, bare den offentlige nøkkelen."],
    forstaa: {
      tester: "<p>Oppgaven tester om man forstår at innlogging med passnøkkel har to etapper. Først låser brukeren opp klienten lokalt med PIN eller biometri. Så signerer klienten en utfordring fra tjeneren med en privat nøkkel som bare gjelder det ene domenet. En vanlig feil er å plassere passnøkkelen hos tjeneren. Tjeneren har bare den offentlige nøkkelen.</p>",
      mer: "<p>Arkitekturen forklarer hvorfor passnøkler motstår phishing: nøkkelen er knyttet til domenet, så en falsk side får ikke en gyldig signatur. Lekker tjenerens database, får angriperen bare offentlige nøkler, som ikke kan brukes til å logge inn. Biometrien forlater aldri klienten.</p>",
      lenker: [["07-autentisering.html#fane=fido&oppg=fv-fido", "Passnøkkelfiguren forklart"], ["eksamen.html#oppg=o-H2025-25", "H2025 oppgave 25: samme figur"]]
    }
  });
  P("20", { type: "eksamen", hvorfor: {
    eli5: "<p>Du låser opp telefonen med fingeren. Så får telefonen et spørsmål fra nettsiden og svarer med en hemmelig underskrift som bare telefonen kan lage. Nettsiden sjekker underskriften med en offentlig «fasit».</p>",
    normal: "<p>Passnøkler er nøkkelpar. Den private delen (passnøkkelen) bor i klienten og forlater den aldri. Tjeneren kjenner bare den offentlige nøkkelen. Innlogging er challenge-respons: tjeneren sender et tilfeldig tall, klienten signerer det, tjeneren verifiserer.</p>",
    teknisk: "<p>Autentiseringslysarket s. 20–22: to etapper, lokal brukerautentisering og online klientautentisering. Passnøkkelen er bundet til tjenerens domenenavn, så klienten nekter å signere for en falsk nettside; det er derfor passnøkler er phishing-resistente. Utfordringen er synkronisering og gjenoppretting av passnøkler mellom enheter.</p>" } });

  add({
    key: "H2026-21", oppgave_nr: "Oppgave 21", del: D4,
    ark: "Biometri", title: "Iris-skanner: FMR, FNMR og terskel",
    points: 7, block: "autentisering", tema: ["biometri", "FMR", "FNMR", "EER", "terskel"],
    oppgave: "<p>Pernille tester en iris-skanner som skal styre adgangen til reaktorrommet til Bobs Kjernekraftverk AS. Leverandøren oppgir FMR (False Match Rate) og FNMR (False Non-Match Rate).</p><p>a) (2 p) Forklar hva FMR og FNMR er.</p><p>b) (1 p) Hvilken er et sikkerhetsproblem, og hvilken er et brukervennlighetsproblem? Begrunn.</p><p>c) (1 p) Pernille justerer terskelen slik at systemet krever et tettere treff for å godkjenne. Hva skjer med FMR og FNMR?</p><p>d) (2 p) Hvordan bør terskelen settes for adgang til reaktorrommet, og hva er ulempen med dette valget? Nevn også ett tiltak som demper ulempen.</p><p>e) (1 p) Hva kalles punktet der FMR og FNMR er like store, og hva brukes det til?</p>",
    inspera: { type: "E", regelTekst: "Maks 7 p.", regel: { min: 0, maks: 7 },
      deler: [
        { del: "a)", poeng: 2, sporsmal: "<p>FMR og FNMR</p>", grense: "" },
        { del: "b)", poeng: 1, sporsmal: "<p>Sikkerhet vs brukervennlighet</p>", grense: "" },
        { del: "c)", poeng: 1, sporsmal: "<p>Strengere terskel</p>", grense: "" },
        { del: "d)", poeng: 2, sporsmal: "<p>Terskel for reaktorrommet</p>", grense: "" },
        { del: "e)", poeng: 1, sporsmal: "<p>Punktet der de er like</p>", grense: "" }
      ] },
    losning: ["FMR = feil person godtas, FNMR = rett person avvises.", "Strengere terskel: FMR ned, FNMR opp.", "Reaktorrom: streng terskel + reserveløsning.", "EER brukes til å sammenligne systemer."],
    forstaa: {
      tester: "<p>Oppgaven tester om man forstår FMR og FNMR som to feiltyper som trekker hver sin vei når terskelen flyttes. FMR slipper inn feil person og er et sikkerhetsproblem. FNMR avviser rett person og går ut over brukervennligheten. Del d krever en avveining i en konkret situasjon og et tiltak man må finne på selv.</p>",
      mer: "<p>EER er et sammenligningstall. Det sier hvor godt et system skiller mellom personer, men det er sjelden riktig terskel i drift. Et reaktorrom tåler nesten ingen falske treff, så man velger lav FMR og godtar flere avvisninger. Ulempen kan dempes med en reserveløsning, for eksempel en vakt eller en ekstra faktor.</p>",
      lenker: [["07-autentisering.html#fane=biometri&oppg=viz-biometri", "Terskel, FMR og FNMR"]]
    }
  });
  P("21", { type: "skjonn",
    svar: [
      { del: "a)", tekst: "<p><b>FMR</b> er andelen forsøk der systemet feilaktig godkjenner en <em>annen</em> person som en registrert bruker (falsk match). <b>FNMR</b> er andelen forsøk der systemet feilaktig avviser den <em>riktige</em> personen (falsk ikke-match).</p>", poeng: ["FMR riktig (1p)", "FNMR riktig (1p)"] },
      { del: "b)", tekst: "<p>FMR er sikkerhetsproblemet, fordi en uvedkommende slipper inn. FNMR er brukervennlighetsproblemet, fordi legitime ansatte blir stående utenfor og må prøve igjen.</p>", poeng: ["FMR = sikkerhet, FNMR = brukervennlighet med begrunnelse (1p)"] },
      { del: "c)", tekst: "<p>FMR går <b>ned</b> (færre uvedkommende godtas), og FNMR går <b>opp</b> (flere legitime avvises).</p>", poeng: ["FMR ned, FNMR opp (1p)"] },
      { del: "d)", tekst: "<p>Terskelen bør settes <b>strengt</b> (høy terskel, svært lav FMR), fordi en uvedkommende i reaktorrommet kan få alvorlige konsekvenser. Ulempen er høyere FNMR: ansatte blir oftere avvist, noe som er irriterende og i verste fall forsinker arbeid i en nødsituasjon. Tiltak: kombinere med en annen faktor og ha en reserveprosedyre, f.eks. adgangskort + PIN med manuell kontroll av vakt når skanneren avviser, eller flere forsøk.</p>", poeng: ["Streng terskel / lav FMR begrunnet (1p)", "Ulempe høy FNMR + ett avbøtende tiltak (1p)"] },
      { del: "e)", tekst: "<p><b>EER</b> (Equal Error Rate). Det er et samlet mål på hvor nøyaktig et biometrisk system er, og brukes til å <b>sammenligne systemer</b>: lavere EER betyr bedre system. (Det er ikke nødvendigvis terskelen man bør bruke i drift.)</p>", poeng: ["EER + sammenligne nøyaktighet (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>En dørvakt som slipper inn noen som bare ligner deg, er farlig (FMR). En dørvakt som ikke kjenner deg igjen, er irriterende (FNMR). Gjør du vakten strengere, slipper færre feil folk inn, men du blir oftere stoppet selv.</p>",
      normal: "<p>Systemet sammenligner et mål mot en lagret mal og gir en likhetsskår. Er skåren over terskelen, godkjennes personen. Terskelen er en vippe mellom sikkerhet (lav FMR) og brukervennlighet (lav FNMR); man kan ikke få begge lave samtidig med samme system.</p>",
      teknisk: "<p>Autentiseringslysarket s. 36–37: skår S, terskel T, match når S ≥ T. Øker T, krymper området av impostor-fordelingen over T (FMR) og vokser området av genuin-fordelingen under T (FNMR). EER er der kurvene krysser; et system med smalere, mer adskilte fordelinger har lavere EER. Kurset bruker FMR/FNMR, ikke FAR/FRR. Merk at FMR ikke sier noe om presentasjonsangrep (falske iriser); det krever liveness/PAD.</p>" } });

  /* =====================================================================
     DEL 5: IS-LEDELSE OG RISIKOSTYRING
     ===================================================================== */

  add({
    key: "H2026-22", oppgave_nr: "Oppgave 22", del: D5,
    ark: "NIS2 og sikkerhetsloven", title: "Trusselkilder i NIS2 og sikkerhetsloven",
    points: 1, block: "risiko", tema: ["NIS2", "sikkerhetsloven", "trusselkilder", "all hazards"],
    oppgave: "<p>Hva er den viktigste forskjellen mellom hvordan NIS2-direktivet og sikkerhetsloven ser på trusselkilder i risikovurderinger?</p>",
    inspera: {
      type: "F1", regelTekst: "1 p for riktig svar.", regel: { riktig: 1, feil: 0, blankt: 0, min: 0, maks: 1 },
      alternativer: [
        "Sikkerhetsloven fokuserer kun på tilsiktede handlinger, mens NIS2 også inkluderer tekniske feil, systematiske feil og naturhendelser",
        "NIS2 fokuserer kun på tilsiktede handlinger, mens sikkerhetsloven inkluderer tekniske feil og naturhendelser",
        "NIS2 og sikkerhetsloven har identisk tilnærming",
        "NIS2 omfatter bare naturhendelser og tekniske feil, mens sikkerhetsloven omfatter alle typer trusler"
      ],
      svar: 0,
      explain: ["Riktig: sikkerhetsloven handler om tilsiktede handlinger (security), NIS2 har en «alle farer»-tilnærming.", "Omvendt.", "De er forskjellige.", "Feil: NIS2 omfatter også tilsiktede angrep."]
    },
    losning: ["Sikkerhetsloven = tilsiktede handlinger mot nasjonale sikkerhetsinteresser. NIS2 = alle farer (all hazards)."],
    forstaa: {
      tester: "<p>Oppgaven tester skillet mellom tilsiktede handlinger og utilsiktede hendelser, brukt på to regelverk. Sikkerhetsloven handler om tilsiktede handlinger mot nasjonale interesser. NIS2 krever at man vurderer alle farer. Ingen av regelverkene står på 2026-lysarkene, men ordbruken gir et hint: på tidligere eksamener betyr «sikkerhet» vern mot tilsiktede handlinger.</p>",
      mer: "<p>Tidligere eksamener skiller mellom sikkerhet (security, mot tilsiktede handlinger) og trygghet (safety, mot ulykker). Sikkerhetsloven dekker spionasje, sabotasje og terror. NIS2 dekker i tillegg tekniske feil, menneskelige feil og naturhendelser. NIS2 er et EU-direktiv som i Norge gjennomføres med digitalsikkerhetsloven. <span class=\"tag\">Ikke pensum</span></p>",
      lenker: [["06-risiko.html#fane=rammeverk&oppg=fk-csf-nsm", "NIS2 og sikkerhetsloven (under sammenligningen)"], ["01-grunnbegreper.html#fane=trygghet&oppg=ex-trygghet", "Sikkerhet og trygghet"]]
    }
  });
  P("22", { type: "eksamen", hvorfor: {
    eli5: "<p>Sikkerhetsloven ser bare etter skurker. NIS2 ser etter skurker, men også etter strømbrudd, feil og uvær.</p>",
    normal: "<p>Sikkerhetsloven skal beskytte nasjonale sikkerhetsinteresser mot tilsiktede, skadelige handlinger som spionasje og sabotasje. NIS2 krever at virksomheter i viktige sektorer håndterer all risiko mot nettverk og informasjonssystemer, også utilsiktede hendelser.</p>",
    teknisk: "<p>NIS2 artikkel 21 bygger på en «all-hazards approach»: risikostyringstiltakene skal beskytte både mot angrep og mot hendelser som systemfeil, menneskelige feil og fysiske hendelser som brann og flom. Det er samme skille som sikkerhet (security) mot trygghet (safety).</p>" } });

  add({
    key: "H2026-23", oppgave_nr: "Oppgave 23", del: D5,
    ark: "Utdaterte systemer i kritisk drift", title: "Windows XP som ikke kan fjernes",
    points: 4, block: "risiko", tema: ["kompenserende tiltak", "segmentering", "risikoaksept", "legacy"],
    oppgave: "<p>Du er CISO i Bob Inc. Tre maskiner kjører fortsatt Windows XP, uten støtte og med kjente sårbarheter som aldri blir rettet. Maskinene er kritiske for driften, kan verken slås av eller oppgraderes, og er koblet til det interne nettverket.</p><p>a) (3 p) Foreslå og begrunn kort tre konkrete tiltak som reduserer risikoen uten at maskinene slås av eller oppgraderes. Maks én setning per tiltak, teknisk eller organisatorisk.</p><p>b) (1 p) Hvilken beslutning bør du be ledelsen om å ta når tiltakene er innført? Maks to linjer.</p>",
    inspera: { type: "E", regelTekst: "Maks 4 p.", regel: { min: 0, maks: 4 },
      deler: [
        { del: "a)", poeng: 3, sporsmal: "<p>Tre tiltak</p>", grense: "maks én setning per tiltak" },
        { del: "b)", poeng: 1, sporsmal: "<p>Beslutning fra ledelsen</p>", grense: "maks to linjer" }
      ] },
    losning: ["Isoler, reduser angrepsflate, overvåk.", "Ledelsen må formelt akseptere restrisikoen (og helst vedta en utfasingsplan)."],
    forstaa: {
      tester: "<p>Oppgaven tester risikohåndtering når sårbarheten ikke kan fjernes. Da må man redusere sannsynligheten for at den utnyttes og konsekvensen hvis den blir det. Det gjøres med kompenserende tiltak som segmentering, mindre angrepsflate og overvåking. Del b tester hvem som eier risikoen: ledelsen må formelt akseptere restrisikoen, ikke CISO-en. Tiltak som krever oppdatering eller moderne programvare, faller bort.</p>",
      mer: "<p>Dette er forsvar i dybden i praksis. Hvert tiltak alene kan svikte, men sammen gjør de det vanskelig å nå maskinene og lett å se forsøkene. En plan og en frist for å erstatte maskinene gjør aksepten til en midlertidig beslutning, ikke en permanent.</p>",
      lenker: [["06-risiko.html#fane=prosess&oppg=viz-prosess", "Gamle systemer som ikke kan rettes"], ["09-nettverk.html#fane=brannmur&oppg=viz-dmz", "Segmentering og DMZ"]]
    }
  });
  P("23", { type: "skjonn",
    svar: [
      { del: "a)", tekst: "<ul><li><b>Segmentering:</b> flytt maskinene til et eget isolert nettsegment bak brannmur som bare slipper den trafikken driften trenger (hviteliste), og ingen internettilgang, så sårbarhetene ikke kan nås fra resten av nettet.</li><li><b>Redusere angrepsflaten:</b> slå av unødvendige tjenester og porter (f.eks. SMBv1, RDP), sperr USB og bruk applikasjonshviteliste, så færre sårbarheter kan utnyttes.</li><li><b>Overvåking og streng tilgang:</b> overvåk trafikken til og fra segmentet med IDS og logging, og gi bare få navngitte personer tilgang via en sikker hoppserver med MFA, så misbruk oppdages og færre kan nå maskinene.</li></ul><p class=\"small muted\">Også godt: fysisk sikring av maskinene, sikkerhetskopier/reserveplan, virtualisering av XP-maskinen.</p>",
        poeng: ["Tiltak 1 med begrunnelse (1p)", "Tiltak 2 med begrunnelse (1p)", "Tiltak 3 med begrunnelse (1p)"] },
      { del: "b)", tekst: "<p>Ledelsen (risikoeieren) bør ta en formell, dokumentert beslutning om å <b>akseptere restrisikoen</b>, og helst samtidig vedta og finansiere en plan for å erstatte maskinene innen en frist.</p>", poeng: ["Formell risikoaksept av restrisiko (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>Har du et gammelt hus med dårlig lås som du ikke kan bytte, bygger du et gjerde rundt, setter opp kamera og gir nøkkel til færrest mulig. Og sjefen må si «ja, vi lever med resten av risikoen».</p>",
      normal: "<p>Når sårbarheten ikke kan fjernes, reduserer man sannsynligheten for at den utnyttes (isolering, færre tjenester) og konsekvensen av at den blir det (overvåking, backup). Risikoen blir aldri null, og det er ledelsen, ikke CISO, som eier og må akseptere restrisikoen.</p>",
      teknisk: "<p>Dette er kompenserende tiltak. I ISO 27005-språk er det risikomodifikasjon fulgt av risikoaksept. Segmentering er det viktigste tiltaket fordi ormer som WannaCry (SMBv1) ellers kan nå XP-maskinene fra hvilken som helst infisert klient. Beslutningen bør dokumenteres og revurderes jevnlig.</p>" } });

  add({
    key: "H2026-24", oppgave_nr: "Oppgave 24", del: D5,
    ark: "Tjenestene", title: "NSM, PST og E-tjenesten",
    points: 3, block: "cyberops", tema: ["NSM", "PST", "Etterretningstjenesten", "EOS"],
    gjenganger: ["H2025-7"],
    oppgave: "<p>Putt inn riktig ansvarsområde for NSM, PST og E-tjenesten.</p><p><em>1 p per riktig, -1 per feil.</em></p>",
    inspera: {
      type: "M", regelTekst: "1 p per riktig, -1 per feil, maks 3, min 0.", regel: { riktig: 1, feil: -1, blankt: 0, min: 0, maks: 3 },
      kolonner: ["NSM", "PST", "E-tjenesten"], multi: false,
      rader: [
        { s: "Ansvar for håndtering av større dataangrep mot kritisk infrastruktur", svar: [0], explain: "<p><strong>NSM</strong> (Nasjonal sikkerhetsmyndighet), med NCSC, håndterer større dataangrep mot kritisk infrastruktur.</p>" },
        { s: "Følger med på utenlandske trusselaktører", svar: [2], explain: "<p><strong>Etterretningstjenesten</strong> har ansvar for etterretning i utlandet og følger utenlandske trusselaktører.</p>" },
        { s: "Ansvar for intern, nasjonal sikkerhet", svar: [1], explain: "<p><strong>PST</strong> (Politiets sikkerhetstjeneste) har ansvar for intern, nasjonal sikkerhet.</p>" }
      ]
    },
    losning: ["NSM = forebygge og håndtere cyberangrep, PST = innenlands, E-tjenesten = utenlands."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kjenner ansvarsdelingen mellom de tre tjenestene. NSM arbeider med forebyggende sikkerhet og håndtering av cyberangrep. PST har ansvar for trusler innenlands, og Etterretningstjenesten følger trusler fra utlandet. Den vanlige feilen er å bytte om PST og Etterretningstjenesten. Med -1 per feil koster det mye å gjette.</p>",
      mer: "<p>De tre tjenestene samarbeider i Felles cyberkoordineringssenter (FCKS). Skillet mellom innland og utland gjelder fordi tjenestene har ulike lovhjemler. PST er en del av politiet, mens Etterretningstjenesten er underlagt Forsvaret. <span class=\"tag\">Ikke pensum</span></p>",
      lenker: [["10-cyberops-ki.html#fane=cti&oppg=ex-cti", "NSM, PST og Etterretningstjenesten"], ["eksamen.html#oppg=o-H2025-7", "H2025 oppgave 7: NSM"]]
    }
  });
  P("24", { type: "eksamen", hvorfor: {
    eli5: "<p>NSM er brannvesenet for dataangrep. PST passer på inne i Norge. E-tjenesten ser ut av landet.</p>",
    normal: "<p>De tre EOS-tjenestene deler ansvaret etter hvor trusselen er og hva oppgaven er: NSM forebygger og håndterer angrep, PST ser innover, E-tjenesten utover. De samarbeider i Felles cyberkoordineringssenter (FCKS).</p>",
    teknisk: "<p>Cyberops-lysarket: NSM er myndighet for nasjonale sikkerhetshendelser og eier VDI (Varslingssystem for digital infrastruktur). PST forebygger lovbrudd som kan true rikets sikkerhet. E-tjenesten har ansvar for etterretningsoppdrag i utlandet og følger APT-er, som ofte styres av andre lands etterretningstjenester.</p>" } });

  add({
    key: "H2026-25", oppgave_nr: "Oppgave 25", del: D5,
    ark: "Risikostyring", title: "ALE for tre strømtiltak",
    points: 7, block: "risiko", tema: ["ALE", "SLE", "ARO", "kost-nytte", "risikooverføring", "forsikring"],
    oppgave: "<p>Alle beløp i tusen kroner. Serverrommet rammes i snitt av 2 strømbrudd i året, og hvert koster 500 i tapt drift og gjenoppretting. Tre tiltak vurderes:</p><ul><li><b>X, ekstra strømtilførsel:</b> koster 400 i året, reduserer til 1 strømbrudd i året, kostnad per brudd fortsatt 500.</li><li><b>Y, nødstrøm (UPS og dieselaggregat):</b> koster 200 i året, fortsatt 2 brudd i året, kostnad per brudd synker til 100.</li><li><b>Z, både X og Y:</b> koster 600 i året, 1 brudd i året, hvert koster 100.</li></ul><p>a) (1 p) Regn ut ALE uten tiltak.</p><p>b) (3 p) Regn ut ALE og samlet årlig kostnad (tiltakskostnad + ALE) for hvert tiltak.</p><p>c) (2 p) Hvilket tiltak bør velges ut fra regnestykket? Forklar også hvorfor X og Y påvirker risikoen på ulike måter.</p><p>d) (1 p) Et forsikringsselskap tilbyr å dekke hele tapet ved alle strømbrudd for 450 i året. Hva kalles denne måten å håndtere risiko på? Er forsikringen et bedre valg enn tiltaket i c)?</p>",
    inspera: { type: "E", regelTekst: "Maks 7 p.", regel: { min: 0, maks: 7 },
      deler: [
        { del: "a)", poeng: 1, sporsmal: "<p>ALE uten tiltak</p>", grense: "" },
        { del: "b)", poeng: 3, sporsmal: "<p>ALE og samlet kostnad for X, Y og Z</p>", grense: "" },
        { del: "c)", poeng: 2, sporsmal: "<p>Valg og forklaring</p>", grense: "" },
        { del: "d)", poeng: 1, sporsmal: "<p>Forsikring</p>", grense: "" }
      ] },
    losning: ["ALE = ARO × SLE.", "Uten: 2 × 500 = 1000. X: 500 → 900. Y: 200 → 400. Z: 100 → 700.", "Velg Y (400). X senker sannsynlighet, Y senker konsekvens.", "Forsikring = risikooverføring; 450 > 400, så Y er bedre."],
    forstaa: {
      tester: "<p>Oppgaven tester kvantitativ risikovurdering: forventet årlig tap er antall hendelser per år ganget med tapet per hendelse. Tiltakene skal sammenlignes på samlet årlig kostnad, altså tiltakskostnad pluss tapet som er igjen. Del c tester at X senker sannsynligheten og Y senker konsekvensen. Del d tester at forsikring er å overføre risiko, og at den sammenlignes på samme måte. Forkortelsen ALE blir ikke forklart i oppgaven.</p>",
      mer: "<p>ALE (annual loss expectancy) = ARO (antall hendelser per år) × SLE (tap per hendelse). Forkortelsene sto ikke i 2026-materialet og var sist på eksamen i 2019. <span class=\"tag\">Ikke pensum</span> Tallet er et gjennomsnitt over mange år. Et valg bør også ta hensyn til det tallene ikke fanger opp, for eksempel at en forsikring ikke dekker tapt omdømme.</p>",
      lenker: [["06-risiko.html#fane=vurdering&oppg=viz-kalk", "Sammenlign tiltak med ALE"], ["06-risiko.html#fane=prosess&oppg=viz-handling", "Fire måter å håndtere en risiko på"]]
    }
  });
  P("25", { type: "skjonn",
    svar: [
      { del: "a)", tekst: "<p>ALE = ARO × SLE = 2 × 500 = <b>1000</b> (tusen kr) i året.</p>", poeng: ["1000 (1p)"] },
      { del: "b)", tekst: "<div class=\"table-wrap\"><table class=\"tbl\"><thead><tr><th>Tiltak</th><th>ALE = ARO × SLE</th><th>Tiltakskostnad</th><th>Samlet årlig kostnad</th></tr></thead><tbody>" +
          "<tr><td>Ingen</td><td>2 × 500 = 1000</td><td>0</td><td>1000</td></tr>" +
          "<tr><td>X</td><td>1 × 500 = 500</td><td>400</td><td>900</td></tr>" +
          "<tr><td>Y</td><td>2 × 100 = 200</td><td>200</td><td><b>400</b></td></tr>" +
          "<tr><td>Z</td><td>1 × 100 = 100</td><td>600</td><td>700</td></tr></tbody></table></div>",
        poeng: ["X: ALE 500, samlet 900 (1p)", "Y: ALE 200, samlet 400 (1p)", "Z: ALE 100, samlet 700 (1p)"] },
      { del: "c)", tekst: "<p><b>Y</b> bør velges: lavest samlet kostnad (400), og det sparer 600 i året sammenlignet med å ikke gjøre noe. X reduserer <b>sannsynligheten</b> (hvor ofte strømbrudd rammer, ARO fra 2 til 1), mens Y reduserer <b>konsekvensen</b> (hva hvert brudd koster, SLE fra 500 til 100), fordi strømbruddene fortsatt skjer, men nødstrømmen holder driften i gang.</p>", poeng: ["Y med begrunnelse i tallene (1p)", "X = sannsynlighet/frekvens, Y = konsekvens (1p)"] },
      { del: "d)", tekst: "<p>Det er <b>risikooverføring</b> (deling av risiko med en tredjepart). Forsikringen er <b>ikke</b> bedre: 450 er dyrere enn Y (400), og den hindrer ikke selve nedetiden, så omdømmetap og ulemper for kundene blir der fortsatt.</p>", poeng: ["Risikooverføring + nei, Y (400) er billigere enn 450 (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>Du regner ut hvor mye strømbrudd koster i året, og legger til prisen på tiltaket. Det billigste totalt vinner. Y gjør ikke at strømmen går sjeldnere, men at det nesten ikke merkes når den går.</p>",
      normal: "<p>ALE (årlig forventet tap) = hvor ofte noe skjer i året × hva det koster hver gang. Et tiltak lønner seg hvis tiltakskostnad + ny ALE er lavere enn gammel ALE. Her er Y klart best. Forsikring flytter tapet over på andre mot en premie, men gjør ingenting med hendelsen selv.</p>",
      teknisk: "<p>Z er et nyttig eksempel på avtagende nytte: den reduserer ALE mest (til 100), men den ekstra reduksjonen fra Y til Z (100 i året) koster 400 ekstra i året. Risikohåndteringsstrategiene i kurset er å redusere (X og Y), overføre (forsikring), unngå og akseptere. En forsikring mot hele tapet til 450 er en god pris mot ALE 1000 uten tiltak, men dårligere enn Y. Merk også at Y (UPS + aggregat) er nøyaktig det fysisk-sikkerhetslysarket anbefaler mot strømbrudd.</p>" } });

  /* =====================================================================
     DEL 6: FYSISK SIKKERHET
     ===================================================================== */

  add({
    key: "H2026-26", oppgave_nr: "Oppgave 26", del: D6,
    ark: "TEMPEST og emisjonssikkerhet", title: "Kan TEMPEST lese et passord bak TLS?",
    points: 3, block: "fysisk", tema: ["TEMPEST", "elektromagnetisk stråling", "emisjonssikkerhet", "TLS"],
    gjenganger: ["H2025-35"],
    oppgave: "<p>Bob taster inn passordet sitt på et eksternt tastatur for å logge på en tjeneste. Forbindelsen er kryptert med TLS. Hans er i nærheten, men har ingen tilgang til Bobs maskin eller nettverk.</p><p>A) (1 p) Hva er TEMPEST?</p><p>B) (2 p) Kan Hans i prinsippet lese passordet i klartekst ved hjelp av TEMPEST-metoder? Begrunn.</p>",
    inspera: { type: "E", regelTekst: "Maks 3 p.", regel: { min: 0, maks: 3 },
      deler: [
        { del: "A)", poeng: 1, sporsmal: "<p>Hva er TEMPEST?</p>", grense: "" },
        { del: "B)", poeng: 2, sporsmal: "<p>Kan Hans lese passordet?</p>", grense: "" }
      ] },
    losning: ["TEMPEST = avlytting av (og vern mot) elektromagnetisk stråling fra utstyr.", "Ja: tastaturet stråler før dataene krypteres. TLS beskytter bare nettverket."],
    forstaa: {
      tester: "<p>A tester begrepet. B tester om man forstår hvor TLS beskytter. TLS krypterer dataene inne i maskinen før de sendes ut på nettet. Mellom tastaturet og maskinen er passordet fortsatt klartekst, og det er der strålingen oppstår. Fellen er å svare nei fordi forbindelsen er kryptert.</p>",
      mer: "<p>Kryptering beskytter bare den delen av veien den dekker. TEMPEST er en sidekanal: den angriper endepunktet, der dataene finnes ukryptert. Vernet er skjerming, avstand og kontroll over hvem som kan komme nær utstyret.</p>",
      lenker: [["01-grunnbegreper.html#fane=fysisk", "Fysisk skjerming og TEMPEST"], ["05-system.html#fane=kanaler&oppg=ex-kanaler", "Sidekanaler og skjulte kanaler"], ["eksamen.html#oppg=o-H2025-35", "H2025 oppgave 35: emisjonssikkerhet"]]
    }
  });
  P("26", { type: "skjonn",
    svar: [
      { del: "A)", tekst: "<p>TEMPEST er betegnelsen (opprinnelig NATO/USA) på avlytting av kompromitterende elektromagnetisk stråling fra elektronisk utstyr, og på standardene for å beskytte utstyr mot slik avlytting (emisjonssikkerhet).</p>", poeng: ["Elektromagnetisk stråling fra utstyr som kan avlyttes / vern mot det (1p)"] },
      { del: "B)", tekst: "<p><b>Ja, i prinsippet.</b> Tastaturet og kabelen sender ut elektromagnetiske signaler for hvert tastetrykk, og de kan fanges opp på avstand med riktig utstyr. Tastetrykkene er i klartekst på dette stedet, fordi TLS først krypterer dataene inne i datamaskinen før de sendes over nettverket; TLS beskytter overføringen, ikke tastaturet eller skjermen. Hans trenger derfor ingen tilgang til maskinen eller nettverket.</p>", poeng: ["Ja (1p)", "Begrunnelse: strålingen skjer før kryptering / TLS beskytter bare nettverket (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>TLS er en lukket konvolutt for posten, men Hans står og ser over skulderen før du putter brevet i konvolutten. Bare at han «ser» med en antenne.</p>",
      normal: "<p>Kryptering beskytter data der den brukes. Fra tastaturet til datamaskinen er passordet ukryptert, og elektronikken lekker signaler som kan tolkes. Det er en sidekanal som går helt utenom nettverket.</p>",
      teknisk: "<p>Fysisk-sikkerhetslysarket s. 30: alt elektromagnetisk utstyr stråler, og strålingen kan fanges opp på flere hundre meters hold. Mottiltak er skjerming (Faraday-bur), avstand (soner), fiber i stedet for kobber, og TEMPEST-godkjent utstyr. Det er et angrep på konfidensialitet uten tilgang til systemet, som raden «TEMPEST-målinger» i oppgave 1.</p>" } });

  add({
    key: "H2026-27", oppgave_nr: "Oppgave 27", del: D6,
    ark: "Bobs serverrom", title: "Glassvegg, låst dør og innbrudd",
    points: 5, block: "fysisk", tema: ["fysisk sikkerhet", "lag på lag", "avskrekking", "hendelseshåndtering"],
    oppgave: "<p>Serverrommet har vegger og dør av glass. En ansatt sier: «Hvis noen virkelig vil inn, kan de jo bare kaste en stol gjennom glasset. Hvorfor skal vi da låse døren?»</p><p>a) (1 p) Drøft argumentet. Forklar hvorfor en låst dør fortsatt er et viktig tiltak, selv om glasset kan knuses.</p><p>b) (4 p) En morgen har noen kastet en stol gjennom glassveggen. Hva bør Bob Inc. gjøre? Ta med både fysisk og logisk sikkerhet, opptil 2 p for hver.</p>",
    inspera: { type: "E", regelTekst: "Maks 5 p.", regel: { min: 0, maks: 5 },
      deler: [
        { del: "a)", poeng: 1, sporsmal: "<p>Hvorfor låse døren?</p>", grense: "" },
        { del: "b)", poeng: 4, sporsmal: "<p>Hva gjør Bob Inc. etter innbruddet? (fysisk og logisk, 2 p hver)</p>", grense: "" }
      ] },
    losning: ["Låsen hever terskelen og tvinger innbruddet til å bli synlig og støyende.", "Fysisk: sikre åstedet, politi, kamera/logg, inventar, utbedre. Logisk: anta kompromittering, se etter implantater, logger, bytt nøkler/passord."],
    forstaa: {
      tester: "<p>Del a tester om man forstår hva fysiske sperrer skal oppnå. Målet er ikke å gjøre innbrudd umulig. Låsen avskrekker, forsinker og tvinger fram et synlig og støyende innbrudd. Del b tester om man tenker hendelseshåndtering i to spor. Den som har hatt fysisk tilgang til serverne, kan også ha gjort noe logisk.</p>",
      mer: "<p>Etter fysisk tilgang må man regne med at det kan være plantet utstyr, som en keylogger eller en nettverksplugg, eller at data er kopiert. Derfor sjekker man maskinene, går gjennom loggene og bytter passord og nøkler, i tillegg til å reparere veggen.</p>",
      lenker: [["01-grunnbegreper.html#fane=fysisk&oppg=ov-grunn-10", "Hvilket mål støtter tiltaket?"], ["01-grunnbegreper.html#fane=fysisk", "Fysisk skjerming og forsvar i dybden"]]
    }
  });
  P("27", { type: "skjonn",
    svar: [
      { del: "a)", tekst: "<p>Argumentet blander sammen «umulig» og «vanskelig». En låst dør stopper alle uten vilje til å begå et synlig innbrudd: nysgjerrige, opportunister og folk som går inn ved en feil. Den som vil inn, må knuse glass, som er støyende, tar tid, gir spor og blir lett oppdaget, så låsen både <b>avskrekker</b>, <b>forsinker</b> og gjør angrep <b>synlige</b>. Ingen tiltak er perfekte alene; poenget er lag på lag.</p>", poeng: ["Låsen hever terskelen / avskrekker / gjør innbrudd synlig og sporbart (1p)"] },
      { del: "b) fysisk", tekst: "<ul><li>Sikre åstedet og varsle vakt og politi; ikke rydd før spor og bevis er sikret.</li><li>Gå gjennom kameraopptak og adgangslogger for å finne ut når og hvem.</li><li>Ta inventar: mangler det utstyr, disker eller sikkerhetskopier, eller er noe <em>lagt til</em> (keylogger, nettverksplugg, ukjent enhet)?</li><li>Utbedre midlertidig (vakt, sperring) og varig: sterkere vegg (laminert/armert glass eller mur), alarm med glassbruddsensor, kamera og adgangskontroll.</li></ul>",
        poeng: ["Sikre åstedet, politi og gjennomgang av opptak/logger (1p)", "Inventar og varig utbedring av sikringen (1p)"] },
      { del: "b) logisk", tekst: "<ul><li>Start hendelseshåndtering og anta at systemene kan være kompromittert: angriperen har hatt fysisk tilgang til serverne.</li><li>Sjekk system- og nettverkslogger for innlogginger på konsoll, nye USB-enheter, omstarter og uvanlig trafikk; se etter implantert maskinvare eller endringer.</li><li>Bytt passord, nøkler og sertifikater som kan ha vært eksponert, og vurder å reinstallere berørte servere fra kjent god kilde og å sjekke at disker er krypterte.</li><li>Varsle ledelsen og ved behov myndigheter (f.eks. Datatilsynet innen 72 timer ved brudd på personopplysningssikkerheten, NSM/NCSC).</li></ul>",
        poeng: ["Anta kompromittering: logger og undersøkelse av systemene (1p)", "Bytt legitimasjon / reinstaller / varsle (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>En lås på sykkelen stopper ikke en tyv med boltekutter, men den stopper de fleste, og den som kutter, blir lagt merke til. Har noen brutt seg inn, må du både fikse vinduet og sjekke om de har gjort noe med datamaskinene.</p>",
      normal: "<p>Fysisk sikkerhet handler om å avskrekke, forsinke, oppdage og reagere. Låsen gjør de tre første. Etter et innbrudd er det fysiske sporet bare halve saken: med fysisk tilgang til servere kan angriperen ha stjålet disker eller plantet utstyr, så hendelsen må også håndteres som et mulig dataangrep.</p>",
      teknisk: "<p>Fysisk tilgang slår mange logiske tiltak (boot-angrep, uttak av disker, maskinvareimplantater). Derfor må et fysisk innbrudd i et serverrom utløse samme hendelseshåndtering som et nettverksinnbrudd: identifisere, begrense, utrydde, gjenopprette og lære. Glassvegger gir innsyn og kan også være et konfidensialitetsproblem (skjermer kan sees utenfra).</p>" } });

  /* =====================================================================
     DEL 7: BOBS PIZZERIA
     ===================================================================== */

  add({
    key: "H2026-28", oppgave_nr: "Oppgave 28", del: D7,
    ark: "Bobs pizzeria", title: "Pentesteren havner i kjernekraftverket",
    points: 10, block: "pentest", tema: ["pentest", "omfang", "skriftlig tillatelse", "straffeloven § 204", "fullmakt", "etikk"],
    oppgave: "<p>Bob Inc. eier blant annet Bobs Pizzeria AS og Bobs Kjernekraftverk AS. Mathilde er hyret inn for å penetrasjonsteste Bobs Pizzeria. Avtalen er signert av Alice, daglig leder i pizzeriaen, som har gjort IT-ansvarlig Gunnar til kontaktperson. Underveis kommer Mathilde inn i et nytt nettverkssegment, med klare tegn på at det kan være produksjonsnettet til et annet selskap i Bob Inc. Hun mistenker Bobs Kjernekraftverk AS, men er ikke sikker.</p>" +
      "<p>a) (3 p) Mathilde vil lete litt videre for å finne ut hvor hun egentlig er. Kan hun gjøre det? Begrunn.</p><p>b) (3 p) Hva bør Mathilde gjøre nå? Beskriv konkrete steg og begrunn hvert.</p><p>c) (2 p) Gunnar ringer: «Bare fortsett, siden du først er inne. Alice har gitt meg fullmakt til å ta beslutninger i denne testen. Verken hun eller jeg jobber for kjernekraftverket, men vi jobber jo alle for Bob, og jeg vil gjerne vite om du kommer deg helt inn i kontrollsegmentet til kraftverket.» Bør Mathilde gjøre som Gunnar sier? Begrunn.</p><p>d) (2 p) Mathilde vurderer å slette sporene etter seg i det nye segmentet. Bør hun gjøre det? Begrunn.</p>",
    inspera: { type: "E", regelTekst: "Maks 10 p.", regel: { min: 0, maks: 10 },
      deler: [
        { del: "a)", poeng: 3, sporsmal: "<p>Kan hun lete videre?</p>", grense: "" },
        { del: "b)", poeng: 3, sporsmal: "<p>Konkrete steg</p>", grense: "" },
        { del: "c)", poeng: 2, sporsmal: "<p>Gunnars telefon</p>", grense: "" },
        { del: "d)", poeng: 2, sporsmal: "<p>Slette sporene?</p>", grense: "" }
      ] },
    losning: [
      "Nøkkelen er omfanget i den skriftlige tillatelsen: den gjelder pizzeriaen, gitt av Alice, som bare har myndighet over pizzeriaen.",
      "Alt utenfor omfanget er uberettiget tilgang (straffeloven § 204), og her mot mulig kritisk infrastruktur.",
      "Stopp, dokumenter, varsle, vent på skriftlig avklaring fra noen med myndighet. Ikke slett spor."
    ],
    tips: ["Pentestlysarket: få skriftlig tillatelse på forhånd, og sørg for at den som gir den faktisk har myndighet. Muntlig «bare fortsett» er verken skriftlig eller fra rett person."],
    forstaa: {
      tester: "<p>Oppgaven tester om man kan bruke prinsippet om at en pentest-tillatelse bare gjelder det den som signerte, har myndighet over. Alice har myndighet over pizzeriaen, ikke over kraftverket. Alt Mathilde gjør i det nye segmentet, er derfor uberettiget tilgang. Gunnars muntlige «bare fortsett» er verken skriftlig eller fra noen med myndighet. Å slette spor vil ødelegge bevis som kraftverket trenger.</p>",
      mer: "<p>At selskapene har samme eier, endrer ikke dette. Hvert selskap er en egen juridisk person med egen ledelse. Når målet kan være kritisk infrastruktur, er risikoen stor: et uventet angrep kan utløse full hendelseshåndtering, og i et kontrollsystem kan feil få fysiske følger. Riktig rekkefølge er å stoppe, dokumentere, varsle og vente på skriftlig avklaring.</p>",
      lenker: [["04-angrep.html#fane=pentest&oppg=viz-bokser", "Når testen havner utenfor avtalen"], ["01-grunnbegreper.html#fane=lov&oppg=viz-lov", "§ 204-sjekk for pentest"], ["eksamen.html#oppg=o-H2025-13", "H2025 oppgave 13: straffeloven § 204"]]
    }
  });
  P("28", { type: "skjonn",
    svar: [
      { del: "a)", tekst: "<p><b>Nei.</b> Tillatelsen hennes gjelder bare Bobs Pizzeria, og Alice har bare myndighet til å tillate testing av pizzeriaens systemer. Et segment som tilhører et annet selskap, er utenfor omfanget, så videre leting, selv «bare for å se hvor hun er», er uberettiget tilgang og kan rammes av straffeloven § 204 (bot eller fengsel inntil 2 år). I tillegg kan aktivitet i et produksjonsnett, kanskje et kjernekraftverk, forstyrre kritiske kontrollsystemer og få alvorlige konsekvenser.</p>",
        poeng: ["Nei: utenfor omfang/avtale (1p)", "Alice har ikke myndighet over et annet selskap / § 204 (1p)", "Risiko for drift i kritisk infrastruktur (1p)"] },
      { del: "b)", tekst: "<ol><li><b>Stoppe all aktivitet</b> i segmentet med en gang, og ikke gjøre noe mer der, for å unngå mer uautorisert tilgang og skade.</li><li><b>Dokumentere</b> nøyaktig hva hun har gjort, når, og hvordan hun kom dit (vei inn, tidspunkter, kommandoer), slik at hun kan vise at det skjedde i god tro og så eieren kan undersøke.</li><li><b>Varsle oppdragsgiver</b> (Alice, via kontaktpersonen Gunnar) skriftlig og raskt, og be om at eieren av segmentet (Bob Inc./kraftverket) varsles; at pizzeriaen kan nå et annet selskaps produksjonsnett er i seg selv et alvorlig funn (manglende segmentering).</li><li><b>Vente</b> på skriftlig avklaring. Fortsettelse i segmentet krever en ny, skriftlig tillatelse fra noen med myndighet over det nettet.</li></ol>",
        poeng: ["Stoppe (1p)", "Dokumentere (1p)", "Varsle oppdragsgiver/eier skriftlig og vente på avklaring (1p)"] },
      { del: "c)", tekst: "<p><b>Nei.</b> Gunnar kan bare videreformidle Alices myndighet, og Alice har ingen myndighet over Bobs Kjernekraftverk AS; at alle «jobber for Bob» gjør dem ikke til samme juridiske person. Beskjeden er dessuten muntlig, mens tillatelse til pentest alltid må være skriftlig og på forhånd. Mathilde trenger skriftlig tillatelse fra noen som faktisk har myndighet over kraftverket (eller konsernet), og et slikt oppdrag mot kritisk infrastruktur bør planlegges som en egen test.</p>",
        poeng: ["Nei: Gunnar/Alice mangler myndighet over kraftverket (1p)", "Krever skriftlig tillatelse på forhånd, ikke muntlig (1p)"] },
      { del: "d)", tekst: "<p><b>Nei.</b> Å slette logger er å endre et system hun ikke har lov til å være i, og ødelegger bevis eieren trenger for å forstå hva som har skjedd og se om andre også har vært der. Det får henne også til å se ut som en ondsinnet angriper som skjuler seg, mens dokumentasjon og åpenhet er det som skiller en pentester fra en kriminell. Hun bør i stedet rapportere hva hun har gjort, og la eieren av systemet bestemme oppryddingen.</p>",
        poeng: ["Nei: sletting endrer systemet og ødelegger bevis (1p)", "Åpenhet/rapportering skiller pentest fra angrep; eier rydder (1p)"] }
    ],
    hvorfor: {
      eli5: "<p>Mathilde fikk lov til å sjekke låsene på pizzeriaen. Plutselig står hun inne i naboens kraftverk. Da skal hun ikke se seg rundt, men gå ut, skrive ned hva som skjedde og si fra. At en ansatt i pizzeriaen sier «bare fortsett», hjelper ikke; det er ikke hans kraftverk.</p>",
      normal: "<p>En pentest er bare lovlig fordi eieren har gitt skriftlig tillatelse til et bestemt omfang. Utenfor omfanget er Mathilde i samme juridiske situasjon som en hvilken som helst angriper. Riktig respons er stopp, dokumenter, varsle og vent. Hun skal heller ikke skjule noe; det er åpenheten som gjør henne til en «hvit hatt».</p>",
      teknisk: "<p>Pentestlysarket (s. 6–9): straffeloven § 204 rammer uberettiget tilgang, tillatelsen må være skriftlig og på forhånd, og den som gir tillatelse må ha tilstrekkelig myndighet («get out of jail free card»). Selskapene i et konsern er egne juridiske personer, så daglig leder i pizzeriaen kan ikke samtykke på vegne av kraftverket. Kraftverket er trolig også omfattet av sikkerhetsloven og kraftberedskapsforskriften, som gjør uautorisert aktivitet enda mer alvorlig (<i>detaljene om kraftberedskap er ikke pensum</i>). Funnet at et pizzerianett når et kraftverks produksjonsnett, er en kritisk sårbarhet som bør rapporteres høyt og raskt.</p>" } });
})();
