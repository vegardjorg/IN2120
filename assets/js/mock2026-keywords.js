/* Stikkord hentet fra de synlige vurderingsmomentene, med vanlige norske og
   engelske varianter. Bare forslag: stikkord kan forekomme i en feil forklaring. */
(function () {
  "use strict";
  var IN = window.IN;
  function r() { return Array.prototype.map.call(arguments, function (g) { return g.split("|"); }); }
  function set(n, rules) {
    var o = IN.MOCK2026.oppgaver[n - 1];
    if (rules.length !== o.inspera.sjekkliste.length) throw new Error("Feil stikkordantall for " + o.key);
    o.inspera.stikkord = rules;
    o.inspera.deler.forEach(function (d) {
      d.ramme = /én regel/.test(d.grense) ? "Regel:\n[skriv her]" : /to korte punkter|to korte begreper/.test(d.grense) ? "1) [skriv her]\n\n2) [skriv her]" : /ett begrep|én setning/.test(d.grense) ? "Svar: [skriv her]" : "Konklusjon: [skriv her]\n\nBegrunnelse: [skriv her]";
    });
  }
  set(5, [r("angriper|svindler|phish", "utgir|direktør|falsk"), r("mangler|manglende|svakhet", "kontroll|rutine|spør"), r("ledelse|ledelsen|rutine|kontroll|varsling|opplæring", "trygt|trygg|kjent kanal|kontroller|stoppe"), r("reduser|senker|hindrer|unngå", "risiko|falsk|varsle|svindel|phish")]);
  set(6, [r("nei|ikke", "Anna|unikt|beviser|skiller|nøkkelholder"), r("alle|tre|begge", "nøkkel|hemmelig", "lage|generer"), r("Anna|egen|sin", "privat", "signer"), r("Anna|avsender", "offentlig", "verif|kontroller"), r("nei|ikke", "konfidensial|skjul|krypter")]);
  set(7, [r("øktnøkl|sesjonsnøkl|session key", "fersk|uavheng|ny|nye"), r("slett", "langtids|privat", "ikke|umulig"), r("RSA|statisk", "privat", "dekrypter|dekod", "øktnøkkel|sesjonsnøkkel"), r("MitM|mann i midten|man in the middle", "hver part|hver av|to|med hver"), r("signatur|signer|sertifikat", "autentis|motpart|binding")]);
  set(8, [r("like", "klartekstblokk", "chiffertekstblokk"), r("mønster|struktur|gjenkjenn|gjentatt"), r("XOR|kanseller", "M|melding|klartekst"), r("lekk|kjent klartekst|avslør|avslør")]);
  set(9, [r("offentlig nøkkel", "domene|identitet|binding"), r("ikke", "ærlig|ærlighet|pålitelig|garanti"), r("tilbakekall|revoker", "sertifikat"), r("nytt|ny|nye", "nøkkelpar|nøkkel", "sertifikat")]);
  set(10, [r("SQL injeksjon|SQL injection|SQLi"), r("bruker|klient|nettleser", "kontroller|kontroll|deaktiver|endre"), r("proxy|forespørsel|HTTP", "direkte|endret|sende|sendes|omgå"), r("parameter|bundne"), r("data", "struktur|kode|tolk")]);
  set(11, [r("XSS", "lagr|kommentar", "skript|script|kjør"), r("innlogg|sesjon|session", "kontekst|vegne|handling|poste"), r("encoding|escaping|saniter|escape|kontekstriktig", "tolk|tekst|hindr|kjør")]);
  set(12, [r("rootkit", "skjul|påvirk|manipuler"), r("ikke", "logg|spor|ren|fravær"), r("bakdør|skjult|skjulte", "kan|mulig|finnes"), r("gjenoppbygg|reinstaller|installasjon", "betrodd|kjent|ren"), r("andre maskiner|andre systemer|andre deler|spredning|andre berørte"), r("inngangsvei|hvordan|tilgang", "undersøk|finn|lukke")]);
  set(13, [r("443", "regel 1|første|tillat|accept"), r("22", "regel 2|andre regel|første treff|før det|før regel 3", "stopp|drop|blokker"), r("drop", "policy|standard"), r("flytt|før|foran", "accept|unntak", "drop"), r("input", "forward|videresend|rutes", "selv|selve|brannmurmaskin")]);
  set(14, [r("alert", "tcp", "external net", "any"), r("10 20 30 40", "3389", "1000001"), r("nei|ikke", "alarm|deteksjon", "blokk|drop|IPS")]);
  set(15, [r("DMZ", "database", "intern|separat|skil"), r("port|forbindelse|trafikk", "bare|begrens|blokker|nødvendig"), r("angrep|test", "trening|trenings|normalmodell|lær"), r("senere|lignende|reelle", "oversett|svak|avvik|vars|alarm"), r("TLS|kryptert", "ikke", "les|innhold|streng"), r("applikasjonslogg|endepunkt|termineringspunkt|terminering")]);
  set(16, [r("gjett", "hash|sammenlign"), r("salt|rask|billig|forhåndsberegn"), r("treg|langsom|Argon|bcrypt|scrypt|PBKDF", "salt"), r("salt", "forhåndsberegn|like|regnbue", "ikke|fortsatt")]);
  set(17, [r("klient|nettleser", "domene|tjeneste", "knytt|binding|binder|riktig"), r("privat|hemmelig", "ikke", "send|utlever|passord"), r("nei|ikke", "reserve|alternativ|svakere|gjenopprett", "protokoll|bryt|knekk"), r("reserve|gjenopprett|ekstra autentikator", "kontroll|beskytt|forhåndsregistr|tilsvarende")]);
  set(18, [r("OIDC", "autentis|identitet|ID token"), r("OAuth", "deleg|tilgang|access token"), r("ABAC", "attributt|avdeling|rolle|enhet"), r("autorisering|tilgangsautorisering", "spesifis|policy|konfigur", "tilgangskontroll", "håndhev|bruksfase")]);
  set(19, [r("lekkasje|oppgav", "konfidensial"), r("karakter|endring", "integritet"), r("DDoS|tjenestenekt", "tilgjengelig"), r("uvedkommende|legitim|uautorisert", "lese|endre|bruk|hemmelig"), r("phishingresistent|passnøkkel|FIDO|WebAuthn|MFA|flerfaktor", "phish|passord"), r("innsider|rettighet|endring", "kontroll|godkjenn|avgrens", "MFA|innlogging|autentis"), r("100000|100 000", "år|per ar"), r("usikker|alvorlig|enkelt tap|maksimum|gjennomsnitt|kriteri", "aksept|kriteri|hensyn|avgjør")]);
  set(20, [r("27001", "27002", "krav|styringssystem", "tiltak"), r("brannmur|teknisk tiltak", "ikke|erstatter ikke", "ansvar|risikovurder|oppfølging|styringssystem"), r("check", "undersøk|evalu|måling|avdekk"), r("act", "forbedr|korrig|endre", "funn|bakgrunn|basert")]);
  set(21, [r("NX", "hindr|nekt|stopp", "kjør|execute"), r("ASLR", "adresse|minneadresse", "forutsig|tilfeldig|random"), r("ikke|fortsatt", "feil|buffer", "fjerner|rette"), r("contain", "kjern|vertskjern", "isolasjon|flere|vert")]);
  set(22, [r("deloppgav|trinn|del jobben|deler", "frakob|løft|flytt|tilkobl"), r("risiko", "tiltak|reduser"), r("adgang|ledsag|tilgang", "avgrens|nødvendig|ledsag|begrens")]);
  set(23, [r("rekognoser|reconnaissance"), r("kommando og kontroll|C2|command and control"), r("IP|adresse", "leid|delt|kompromitter|infrastruktur", "ikke"), r("taktikk|teknikk|prosedyre|TTP", "mønster|operer|sammenhold|andre observasjon")]);
  set(24, [r("prompt injection|prompt injeksjon", "ekstern|artikkel|ubetrodd|indirekte"), r("under bruk|bruk|inferens", "trening|læringsgrunnlag"), r("avgrens|begrens|kontroll", "filtilgang|verktøy|rettighet|sende|lekkasje")]);
  set(25, [r("Erik", "før", "krypter"), r("Siri", "etter|terminer", "server|tjeneste"), r("Nora", "kryptert"), r("Omar", "ikke|bare", "videresend|kryptert|øktnøkl"), r("Omar", "klartekst|innsyn"), r("to|separate", "TLS", "terminer|dekrypter"), r("ikke", "langtids|nøkkel", "tidligere|gamle"), r("efem|slett", "øktnøkl|sesjonsnøkl|uavheng"), r("Erik", "endepunkt|maskin|skadevare", "tiltak|betrodd|gjenopprett|hindr"), r("Siri|server|tjeneste", "klartekst", "begrens|endres|endre|tilgang")]);
  function frame(n, frames) { frames.forEach(function (text, i) { if (text) IN.MOCK2026.oppgaver[n - 1].inspera.deler[i].ramme = text; }); }
  frame(5, ["Trussel: [skriv her]\n\nSårbarhet: [skriv her]", "Tiltak: [skriv her]\n\nVirkning: [skriv her]"]);
  frame(6, [null, "Avsender bruker: [skriv her]\n\nMottaker bruker: [skriv her]", null]);
  frame(7, ["Oppsett 1: [skriv her]\n\nOppsett 2: [skriv her]\n\nAvgjørende forskjell: [skriv her]", null]);
  frame(13, ["Trafikk til 443: [skriv her]\n\nTrafikk til 22: [skriv her]", null, "Endring: [skriv her]\n\nBegrunnelse: [skriv her]"]);
  frame(19, ["Første hendelse: [skriv her]\n\nAndre hendelse: [skriv her]\n\nTredje hendelse: [skriv her]\n\nBegrunnelse for én kobling: [skriv her]", "Første tiltak: [skriv her]\n\nAndre tiltak: [skriv her]\n\nHvorfor ett tiltak ikke løser begge: [skriv her]", "Beregning med enhet: [skriv her]\n\nVurdering: [skriv her]"]);
  frame(25, ["Erik: [skriv her]\n\nNora: [skriv her]\n\nOmar: [skriv her]\n\nSiri: [skriv her]", "Hva endres: [skriv her]\n\nHvorfor: [skriv her]", "Konklusjon: [skriv her]\n\nBegrunnelse: [skriv her]", "Vurdering av forslaget: [skriv her]\n\nTiltak mot Erik: [skriv her]\n\nTiltak rettet mot Siris innsyn: [skriv her]"]);
})();
