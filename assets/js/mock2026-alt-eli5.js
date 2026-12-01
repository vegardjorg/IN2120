/* ELI5 er selve løsningssvaret på valgt nivå, ikke bare en begrunnelse nederst.
   Bare presentasjonen endres; oppgaver, rettenøkler og lagrede svar er de samme. */
(function () {
  "use strict";
  var IN = window.IN, ex = IN.MOCK2026_ALT;
  if (!ex) return;
  var answers = {
    1: [
      '<p><b>Spør først: Hvem gjør dette, og hva vil de oppnå?</b> Et angrep kan se likt ut selv om angriperne har forskjellige motiver. Her velger vi aktørtypen som passer best til opplysningene i hver historie.</p>' +
      '<ol><li><b>Innsider:</b> Administratoren har allerede tilgang gjennom jobben. Han misbruker en nøkkel han har fått, i stedet for å bryte seg inn utenfra.</li>' +
      '<li><b>Hacktivist:</b> Gruppen vil protestere mot naturinngrep. Saken de kjemper for, er kjennetegnet.</li>' +
      '<li><b>Amatør:</b> Ungdommen bruker et ferdig angrepsskript uten å måtte forstå eller utvikle angrepet selv.</li>' +
      '<li><b>Statlig aktør/APT er beste valg her:</b> Langvarig skjult spionasje mot en forsvarsleverandør peker i den retningen. I en virkelig etterforskning ville dette likevel ikke alene bevist hvilket land eller hvilken aktør som sto bak.</li>' +
      '<li><b>Cyberkriminell:</b> Løsepengeviruset brukes for å tjene penger.</li>' +
      '<li><b>Cyberkriminell:</b> Aktøren kjøper tilgang og selger data for fortjeneste.</li></ol>'
    ],
    2: [
      '<p><b>Bruk tre enkle spørsmål:</b> Skal tiltaket hindre at noen <b>leser</b>, hindre at noen <b>endrer</b>, eller sørge for at noe <b>virker</b>?</p>' +
      '<ol><li><b>Diskkryptering → konfidensialitet.</b> Tyven kan ta PC-en, men skal ikke kunne lese filene. Tenk på en låst dagbok. Kryptering hindrer ikke at tyven ødelegger disken.</li>' +
      '<li><b>Hashkjede med beskyttet kontrollpunkt → integritet.</b> Hver logglinje avhenger av den forrige. Endrer noen en gammel linje, stemmer ikke kjeden med kontrollpunktet. Kontrollpunktet må være beskyttet: Hvis angriperen kan skrive om både hele loggen og kontrollpunktet, forsvinner denne kontrollen.</li>' +
      '<li><b>Reservetjener → tilgjengelighet.</b> Når den ene tjeneren stopper, tar den andre over. Tjenesten kan fortsatt brukes.</li>' +
      '<li><b>Signerte programvarepakker → integritet.</b> Mottakeren kan kontrollere at pakken kommer fra riktig utgiver og ikke er endret. Signaturen skjuler ikke innholdet.</li></ol>'
    ],
    3: [
      '<p><b>A: Velg at dataeier eller administrator bestemmer rettighetene.</b> Tenk på et adgangskort: Først bestemmer sjefen hvilke dører du har lov til å åpne. Det er <b>autorisering</b>. Når systemet sjekker hvem du er, er det autentisering. Når kortleseren faktisk åpner eller holder døren lukket, håndhever den tilgangskontrollen.</p>' +
      '<p><b>B: Jonas er ikke autorisert, og konfidensialiteten er brutt.</b> Han kjenner kollegaens passord, men har ikke dermed fått kollegaens tillatelse eller rettigheter som person. Det er som å låne et adgangskort i smug: At kortleseren godtar kortet, betyr ikke at du har lov til å gå inn. Personalmappene blir lest av en uvedkommende, selv om systemet fulgte reglene for kontoen han brukte.</p>'
    ],
    4: [
      '<p><b>Vi skal oversette «antall nøkler» til «hvor mange bit».</b> Én ekstra bit dobler antall muligheter: 3 bit gir 2³ = 8 muligheter, mens 4 bit gir 16. Derfor leter vi etter en toerpotens som er omtrent like stor som 29!.</p>' +
      '<ol><li>Vi får oppgitt <b>29! ≈ 8,8 · 10³⁰</b>. Du trenger ikke regne ut fakultetet.</li>' +
      '<li>Skriv 10³⁰ som <b>(10³)¹⁰</b>. Det er ti grupper med tre nuller i eksponenten.</li>' +
      '<li>Bruk hjelpetallet <b>10³ ≈ 2¹⁰</b>. Da blir (10³)¹⁰ omtrent (2¹⁰)¹⁰ = <b>2¹⁰⁰</b>. Når en potens opphøyes i en ny potens, ganger vi eksponentene: 10 · 10 = 100.</li>' +
      '<li>Vi har fortsatt faktoren 8,8 foran. Rund den grovt til 8, som er <b>2³</b>.</li>' +
      '<li>Da får vi 2³ · 2¹⁰⁰ = <b>2¹⁰³</b>. Når vi ganger toerpotenser, legger vi sammen eksponentene: 3 + 100 = 103.</li></ol>' +
      '<p><b>Svar: omtrent 103 bit.</b> Med logaritme og de nøyaktige tallene blir det omtrent 102,8 bit; 103 er den forventede avrundingen.</p>',
      '<p><b>AES-128 har 128 bit, mens dette nøkkelrommet har omtrent 103 bit.</b> Forskjellen er 128 − 103 = 25 bit. Hver bit dobler antall nøkler, så AES har omtrent 2²⁵, altså 33 millioner, ganger flere muligheter.</p>' +
      '<p>Men «mindre enn AES» betyr ikke «lite». Også 2¹⁰³ er et enormt antall nøkler å prøve én og én. <b>Rent uttømmende søk er derfor upraktisk.</b> Denne konklusjonen gjelder bare leting gjennom nøkkelrommet; den sier ikke at selve chifferet er godt laget.</p>',
      '<p><b>Problemet er at bokstavene etterlater spor.</b> Hvis alle E-er alltid blir til Q, blir en vanlig bokstav fortsatt vanlig i chifferteksten. Bokstavnavnet er skjult, men antall forekomster og mange mønstre er bevart.</p>' +
      '<p>En angriper kan telle hvilke tegn som brukes mest, se etter gjentatte ordmønstre og prøve dem mot det vi vet om norsk språk. Dette kalles <b>frekvensanalyse</b>. Tenk på å bytte navn på alle personene i en historie: Selv om navnene er nye, kan du kjenne igjen historien på hendelsene. Med nok tekst kan strukturen røpe løsningen uten at angriperen prøver alle 29! nøkler.</p>'
    ],
    5: [
      '<p><b>Tillitsankeret er plattformnøkkelen, PK, som ligger i UEFI.</b> UEFI er programvaren som starter først når du slår på maskinen. Den må ha et utgangspunkt for hvem den skal stole på.</p>' +
      '<p>Tenk på PK som kontrollen over skolens godkjenningslister: Den beskytter hvem som får endre listene over godkjent og sperret oppstartskode. Listene heter <b>db</b> og <b>dbx</b>. Det er disse som brukes når oppstartskoden kontrolleres. PK er altså ikke en nøkkel som direkte sjekker hver programfil; den beskytter tillitsoppsettet som kontrollen bygger på.</p>',
      '<p><b>Sikker oppstart bestemmer hva som får starte. Målt oppstart registrerer hva som faktisk startet.</b></p>' +
      '<p>Sikker oppstart er som en dørvakt med en godkjenningsliste. Oppstartskode som ikke godtas, blir stoppet. Målt oppstart er mer som en kontrollbok: Maskinen lager digitale fingeravtrykk av oppstartsstegene og bygger dem inn i TPM-ens beskyttede måleregistre, kalt PCR.</p>' +
      '<p>Registreringen gjør at tilstanden kan kontrolleres senere, eller brukes som vilkår for å låse opp en nøkkel. Men <b>måling alene stopper ikke ukjent kode</b>. Det er forskjellen mellom å nekte noen adgang og å dokumentere hvem som gikk inn.</p>'
    ],
    6: [
      '<p><b>Riktige påstander er 1, 3, 4 og 6.</b> Mirai overtok mange små nettilkoblede enheter, som kameraer, og fikk dem til å sende store mengder trafikk samtidig.</p>' +
      '<ul><li><b>1 er riktig:</b> Mange enheter hadde fortsatt kjente standardpassord. Det er som å kjøpe en lås og la nøkkelen fra butikken ligge synlig ved døren.</li>' +
      '<li><b>2 er feil:</b> Angrepet handlet her om å hindre bruk av tjenester, ikke om å lese hemmelige brukerdata.</li>' +
      '<li><b>3 er riktig:</b> En C2-infrastruktur er angriperens styringssystem som forteller de overtatte enhetene hva de skal gjøre.</li>' +
      '<li><b>4 er riktig:</b> DNS oversetter navn som netflix.com til IP-adresser. Hvis denne «telefonkatalogen» ikke svarer, kan brukeren mislykkes i å finne tjenesten selv om selve nettjeneren fungerer.</li>' +
      '<li><b>5 er feil:</b> Ett sperret IP-nummer stopper ikke titusenvis av andre avsendere.</li>' +
      '<li><b>6 er riktig:</b> Når brukerne ikke får brukt tjenesten, rammes tilgjengeligheten.</li>' +
      '<li><b>7 er feil:</b> Kryptering og løsepengekrav beskriver løsepengevirus, ikke dette DDoS-angrepet.</li></ul>'
    ],
    7: [
      '<p><b>Gjør de samme tre stegene for hver rad:</b> Legg sammen de to oppgitte nivåene, slå opp summen i bokstavtabellen, og sammenlign bokstaven med akseptgrensen M. Bruk oppgavens skala — du skal ikke finne på egne sannsynligheter eller gange nivåtallene.</p>' +
      '<ol><li><b>H1:</b> Sannsynlighet 4 + konsekvens 2 = <b>6</b>. Tabellen sier at 6 gir <b>M</b>. Grensen sier «M og lavere», så også selve M godtas. Velg <b>Nei</b> på krav om ytterligere håndtering.</li>' +
      '<li><b>H2:</b> 1 + 4 = <b>5</b>. Sum 5 gir <b>L</b>. L er lavere enn M, så velg <b>Nei</b>.</li>' +
      '<li><b>H3:</b> 3 + 5 = <b>8</b>. Sum 8 gir <b>VH</b>. Det er over M, så velg <b>Ja</b>.</li>' +
      '<li><b>H4:</b> 2 + 5 = <b>7</b>. Sum 7 gir <b>H</b>. Også H er over M, så velg <b>Ja</b>.</li></ol>' +
      '<p>«Nei» betyr her at risikoen ligger innenfor den oppgitte akseptgrensen. Det betyr ikke at hendelsen er umulig eller at eksisterende sikkerhetstiltak kan fjernes.</p>'
    ],
    8: [
      '<p><b>Angriperen vil endre 5 til 69 uten å vite hele nøkkelen.</b> XOR fungerer bit for bit: Like biter gir 0, ulike biter gir 1. XOR med 0 lar en bit være i fred; XOR med 1 snur den.</p>' +
      '<ol><li>Skriv gammel og ønsket verdi under hverandre:<br><code>5:  0000 0101</code><br><code>69: 0100 0101</code></li>' +
      '<li>De er bare forskjellige i én bit. XOR gir derfor endringsmasken <b>0100 0000</b>.</li>' +
      '<li>Legg akkurat denne endringen på den fangede chifferteksten:<br><code>1101 0010</code><br><code>⊕ 0100 0000</code><br><code>= 1001 0010</code></li></ol>' +
      '<p><b>Angriperen sender 1001 0010.</b> Under dekryptering blir den samme biten snudd i klarteksten, slik at mottakeren får 0100 0101, altså 69.</p>',
      '<p><b>Krypteringen skjuler innholdet, men beskytter ikke mot denne endringen.</b> Tenk at hver bit har en skjult bryter som enten snur eller ikke snur biten. Angriperen trenger ikke å kjenne bryteren for å snu resultatet én gang til.</p>' +
      '<p>Den hemmelige nøkkelstrømmen brukes fortsatt likt ved mottak. Derfor gir en bit som snus i chifferteksten, den tilsvarende snudde biten i klarteksten. Siden angriperen kjenner både den gamle og ønskede klarteksten, vet hun hvilke biter hun skal endre. Dette kalles <b>formbarhet</b>.</p>',
      '<p><b>Mottakeren trenger en kontroll som avslører at meldingen er endret.</b> Bruk for eksempel autentisert kryptering, som AEAD/AES-GCM, eller en korrekt laget MAC-løsning.</p>' +
      '<p>Tenk på en pakke med en forsegling som angriperen ikke kan lage på nytt. Hun kan endre pakken, men da stemmer ikke forseglingen lenger. Mottakeren må <b>kontrollere og avvise</b> den endrede meldingen, ikke bare dekryptere den og stole på tallet. Mer kryptering uten en slik integritetskontroll løser ikke hovedproblemet.</p>'
    ],
    9: [
      '<p><b>Spør om nøkkelen er en hemmelighet eller noe som skal kunne deles.</b> En hemmelig nøkkel må både skjules og beskyttes mot endring. En offentlig nøkkel trenger ikke skjules, men vi må vite at den er ekte.</p>' +
      '<ol><li><b>TLS-øktnøkkel → hemmelig og uendret.</b> Den brukes til å beskytte forbindelsens innhold. En avlytter som får nøkkelen, kan lese innholdet den beskytter.</li>' +
      '<li><b>Rotsertifikat → kan være kjent, men må være ekte og uendret.</b> Alle kan lese det. Faren er at noen bytter det ut med en rot de selv kontrollerer.</li>' +
      '<li><b>AES-nøkkel for backup → hemmelig og uendret.</b> Den er nøkkelen som låser opp sikkerhetskopiene.</li>' +
      '<li><b>Bobs offentlige DH-verdi → kan være kjent, men må autentiseres.</b> Den sendes åpent. Hvis angriperen kan bytte den ut, kan han prøve å plassere seg mellom partene.</li>' +
      '<li><b>CA-ens private signeringsnøkkel → hemmelig og uendret.</b> Med den kan en angriper lage falske sertifikater som ser ekte ut.</li>' +
      '<li><b>Alices offentlige nøkkel → kan være kjent, men må være riktig nøkkel for Alice.</b> Det er som et offentlig telefonnummer: Nummeret trenger ikke være hemmelig, men det hjelper lite hvis noen har byttet det til sitt eget.</li></ol>'
    ],
    10: [
      '<p><b>Alice lager beviset; Bob kontrollerer det.</b> Hashen er et kort digitalt fingeravtrykk av meldingen. Den er ikke en kryptert kopi som Bob skal lese.</p>' +
      '<ol><li><b>Alice lager fingeravtrykket:</b> Hun beregner H(M) fra meldingen M.</li>' +
      '<li><b>Alice signerer:</b> Hun bruker sin private signeringsnøkkel til å signere fingeravtrykket. Så sender hun både meldingen og signaturen til Bob.</li>' +
      '<li><b>Bob lager sitt eget fingeravtrykk:</b> Han hasher meldingen han faktisk mottok. Hvis meldingen er endret, blir fingeravtrykket annerledes.</li>' +
      '<li><b>Bob kontrollerer signaturen:</b> Han bruker Alices offentlige nøkkel til å sjekke at signaturen er gyldig for den mottatte meldingen og fingeravtrykket.</li></ol>' +
      '<p>Husk retningen: <b>Alices private nøkkel lager signaturen. Alices offentlige nøkkel kontrollerer den.</b> Bob bruker ikke sin egen private nøkkel til å verifisere Alices signatur. Han må også ha grunn til å stole på at den offentlige nøkkelen faktisk tilhører Alice.</p>',
      '<p><b>Forskjellen er hvem som kan lage beviset.</b> Ved digital signatur har bare Alice den private signeringsnøkkelen. Bob og en tredjepart kan kontrollere signaturen med den offentlige nøkkelen, uten selv å kunne lage en ny signatur som Alice.</p>' +
      '<p>Ved MAC har både Alice og Bob den samme hemmelige nøkkelen. Dermed kan begge lage en gyldig MAC. Hvis Bob viser en melding med MAC til en tredjepart, kan tredjeparten ikke vite om Alice eller Bob laget den. Det er som et stempel begge har en identisk kopi av. Signaturens bevisverdi forutsetter selvfølgelig at Alices private nøkkel er beskyttet og knyttet riktig til henne.</p>'
    ],
    11: [
      '<p><b>«Mod 13» betyr resten etter deling på 13.</b> For eksempel er 16 mod 13 lik 3, fordi 16 = 13 + 3.</p>' +
      '<ol><li><b>Alices offentlige verdi:</b> A = 2⁴ mod 13. Først er 2⁴ = 16. Resten etter deling på 13 er <b>3</b>, så A = 3.</li>' +
      '<li><b>Bobs offentlige verdi:</b> B = 2⁵ mod 13. Først er 2⁵ = 32. To trettenere er 26, og 32 − 26 = <b>6</b>, så B = 6.</li>' +
      '<li><b>Felles hemmelighet hos Alice:</b> Hun tar B og opphøyer i sin egen hemmelighet a: K = 6⁴ mod 13.</li>' +
      '<li>Regn i små biter: 6² = 36. Ta bort to trettenere: 36 − 26 = <b>10</b>.</li>' +
      '<li>Siden 6⁴ = (6²)², kan vi fortsette med 10² = 100. Sju trettenere er 91. Resten er 100 − 91 = <b>9</b>.</li></ol>' +
      '<p><b>Svar: A = 3, B = 6 og K = 9.</b> Bob får samme K ved å regne 3⁵ mod 13: 3³ = 27 gir rest 1, så 3⁵ = 3³ · 3² gir rest 1 · 9 = 9. Det er lov å ta resten underveis; du trenger ikke håndtere et stort tall helt til slutt.</p>',
      '<p><b>Avlytteren ser p, g, A og B.</b> Dette er tallene partene kan dele åpent. De private tallene a og b sendes ikke, og heller ikke den ferdige hemmeligheten K.</p>' +
      '<p>I lekeeksemplet er tallene så små at en avlytter kan prøve 2¹, 2², 2³, 2⁴ og så videre modulo 13 til hun finner den offentlige verdien. Da finner hun også en brukbar privat eksponent og kan regne ut hemmeligheten. Derfor brukes en egnet stor gruppe med et svært stort primtall i praktisk klassisk DH: Å gå fra de offentlige tallene tilbake til hemmeligheten må være upraktisk.</p>' +
      '<p>DH alene sier likevel ikke <i>hvem</i> du utveksler tall med. Mot en aktiv angriper som bytter ut tallene, må utvekslingen også autentiseres.</p>'
    ],
    12: [
      '<p><b>Modellen kalles silo-hierarkier.</b> Tenk på flere uavhengige trær, der hver rot er en rot-CA som nettleseren allerede stoler på.</p>' +
      '<p>Et nettsted viser sertifikatet sitt. Nettleseren undersøker om det finnes en gyldig kjede av signaturer opp til en av de betrodde røttene. Den kontrollerer også blant annet at sertifikatet gjelder riktig nettsted og er gyldig. Det er altså nok å komme til <b>én</b> betrodd rot; nettstedet trenger ikke godkjenning fra alle røttene.</p>',
      '<p><b>CA-enes tillit gjelder vanligvis ikke bare en liten kundeliste.</b> En betrodd CA eller en ubegrenset mellomliggende CA kan utstede sertifikater for mange forskjellige domenenavn.</p>' +
      '<p>Hvis angriperen stjeler signeringsnøkkelen, kan han derfor forsøke å lage et falskt sertifikat også for en nettbank som aldri har vært kunde hos NordRot. Nettleseren ser da en signaturkjede til en rot den stoler på. Et slikt falskt sertifikat kan brukes i et mann-i-midten-angrep dersom angriperen også får plassert seg i forbindelsen. Navnebegrensninger på CA-en kan begrense omfanget; oppgaven forutsetter at de aktuelle CA-ene ikke er avgrenset slik.</p>',
      '<p><b>Det finnes to veier til tillit.</b> Den ene går fra det falske nettstedssertifikatet via den kompromitterte CA-en til NordRot. Den andre går via et kryss-sertifikat til EuroTrust.</p>' +
      '<p>Hvis bare NordRot stenger sin vei, kan nettleseren fortsatt finne den andre. Det er som å sperre ett av to adgangskort til samme rom: Det andre kortet virker fremdeles. Også EuroTrusts kryss-sertifikat må håndteres, eller den kompromitterte nøkkelen må sperres på annen effektiv måte, slik at den alternative kjeden ikke lenger godtas.</p>'
    ],
    13: [
      '<p><b>Kryptering skjuler også skadevaretrafikk for nettverkskontrollen.</b> En brannmur kan se at en PC snakker HTTPS, men ikke nødvendigvis om innholdet er en uskyldig nettside eller stjålne kundedata.</p>' +
      '<p>En legitim grunn til TLS-inspeksjon er å åpne trafikken i en kontrollert proxy og se etter skadevare, kontakt med angriperens styringstjener eller datalekkasje. Tenk på en kontrollstasjon som undersøker en forsendelse før den pakkes inn på nytt. Det gir innsyn, men innebærer også at proxyen får tilgang til svært følsomt innhold.</p>',
      '<p><b>Den som står i midten, kan også misbruke innsynet.</b> En kompromittert proxy kan lese det ansatte sender, eller endre svarene de får tilbake.</p>' +
      '<p>En angriper kan forsøke å få klienten til å stole på angriperens rotsertifikat. Da kan angriperen lage et nytt sertifikat som klienten godtar for den forbindelsen. Brukeren ser fortsatt HTTPS, men krypteringen går til mellommannen i stedet for direkte til nettstedet. Et slikt innsyn er bare mulig når angriperen også får kontroll over den nødvendige tilliten eller proxyen; hvem som helst på nettet kan ikke gjøre dette uten videre.</p>',
      '<p><b>Se på hvem som har utstedt nettstedets sertifikat.</b> Åpne sertifikatinformasjonen i nettleseren og undersøk feltet «Issuer» eller «Utsteder» og sertifikatkjeden.</p>' +
      '<p>Hvis en ekstern nettside viser et sertifikat signert av arbeidsgiverens interne CA, tyder det på at forbindelsen termineres og opprettes på nytt gjennom bedriftens proxy. Du ser altså etter hvem som har satt sitt godkjenningsstempel på forbindelsen, ikke bare om HTTPS er slått på.</p>'
    ],
    14: [
      '<p><b>En IP-adresse finner maskinen. Et portnummer finner tjenesten på maskinen.</b> Det ligner gatenummer og leilighetsnummer: Først må posten til riktig bygning, deretter til riktig leilighet.</p>' +
      '<p>Portnumrene står i TCP- eller UDP-delen av kommunikasjonen. Vanlig HTTPS kjører over TCP og bruker normalt port <b>443</b> for nettjenesten.</p>' +
      '<p><b>IPsec beskytter på IP-laget, ett lag nedenfor.</b> Det laget bruker IP-adresser og protokollnumre; ESP/AH har ikke egne TCP-/UDP-porter. Derfor har ikke IPsec i seg selv en tjenesteport slik HTTPS har. IPsec kan likevel bruke støtteprotokoller som IKE over UDP, og ESP kan pakkes i UDP ved NAT-traversering. Det endrer ikke hvilket lag IPsec-beskyttelsen hører til.</p>'
    ],
    15: [
      '<p><b>FMR betyr at feil person slipper inn. FNMR betyr at riktig person blir avvist.</b> Det viktigste er å dele på riktig gruppe, ikke på alle de 1 400 forsøkene samlet.</p>' +
      '<ol><li><b>FMR:</b> Av 1 000 forsøk fra uvedkommende ble 8 godtatt. Brøken er 8 / 1 000 = 0,008. For å få prosent ganger vi med 100: 0,008 · 100 = <b>0,8 %</b>. Skriv <b>0,8</b> i feltet, siden prosenttegnet står der fra før.</li>' +
      '<li><b>FNMR:</b> Av 400 forsøk fra rettmessige brukere ble 10 avvist. Brøken er 10 / 400 = 1 / 40 = 0,025. Gang med 100: 0,025 · 100 = <b>2,5 %</b>. Skriv <b>2,5</b>.</li>' +
      '<li><b>Snillere terskel:</b> Når det blir lettere å bli godtatt, slipper flere riktige brukere inn, men også flere feil personer. Dermed <b>øker FMR og FNMR synker</b>.</li></ol>' +
      '<p>Tenk på en dørvakt som sjekker ansikter mindre strengt: Færre venner avvises, men flere fremmede kommer gjennom. Systemet har ikke dermed blitt bedre til å skille dem. Derfor forbedres ikke EER bare ved at du flytter terskelen.</p>'
    ],
    16: [
      '<p><b>Silo betyr at hver tjeneste har sin egen innlogging. Føderert betyr at tjenester stoler på innlogging fra en identitetstilbyder.</b> Tenk på egne nøkkelkort for hvert bygg, sammenlignet med et kort flere bygg godtar.</p>' +
      '<ol><li><b>Én identitet på tvers av tjenester → føderert.</b> Innloggingen kan gjenbrukes hos flere tjenestetilbydere.</li>' +
      '<li><b>Separate innlogginger hos hver tjeneste → silo.</b> Hver tjeneste holder orden på sine egne brukere.</li>' +
      '<li><b>Feide → føderert.</b> Tjenesten stoler på innlogging via Feide i stedet for å kreve et separat lokalt passord.</li>' +
      '<li><b>Tjenesten er sin egen autentiseringstjener → silo.</b> Innlogging og tjeneste ligger i samme «boks».</li>' +
      '<li><b>Kompromittert identitetstilbyder kan ramme mange tjenester → føderert.</b> Tilliten er samlet, så et viktig felles ledd kan påvirke mange andre.</li>' +
      '<li><b>Enkelt å starte én frittstående tjeneste uten eksterne avtaler → silo.</b> Du trenger ikke først etablere samarbeid med en ekstern identitetstilbyder.</li></ol>'
    ],
    17: [
      '<p><b>Skill mellom strømkvalitet, omkoblingstid og hvor lenge strømmen varer.</b> En UPS er en reserveforsyning, men typen alene forteller ikke hvor mange timer batteriet holder.</p>' +
      '<ol><li><b>Flere døgn utover batteritiden → bare G-UPS.</b> Generatoren kan fortsette når batteriet går tomt, forutsatt nok drivstoff og kapasitet. Batteriet bygger bro mens generatoren starter.</li>' +
      '<li><b>Moderat spenningsfall uten batteriovergang → LI, O og G.</b> LI kan justere spenningen innenfor sitt reguleringsområde. O og G bruker dobbelkonvertering. En F-UPS kan gå på batteri, men det er nettopp ikke løsningen denne raden spør etter.</li>' +
      '<li><b>Strømbrudd innenfor dimensjonert batteritid → alle fire.</b> Alle har batteristøtte. Et stort batteri ved liten last kan holde lenger enn et lite batteri ved stor last.</li>' +
      '<li><b>Null omkoblingstid → O og G.</b> Lasten forsynes allerede fra vekselretteren. F og LI trenger en kort overgang når de går på batteri.</li>' +
      '<li><b>Kontinuerlig frekvensregulering uten batteriovergang → O og G.</b> De lager utgående vekselstrøm gjennom dobbelkonverteringen. LI regulerer spenning, men følger normalt nettfrekvensen mens den bruker nettet.</li>' +
      '<li><b>For høy nettspenning, med batteriovergang tillatt → alle fire.</b> Ulike typer regulerer eller går på batteri. Batteriløsningen kan ikke vare lenger enn den tilgjengelige energien.</li></ol>' +
      '<p>Et enkelt bilde: <b>F bytter til reserve, LI justerer også spenningen, O lager strømmen gjennom en kontinuerlig omforming, og G legger til langvarig energiforsyning.</b></p>'
    ],
    18: [
      '<p><b>Riktige påstander er 1, 3, 4 og 6.</b> Nøkkelen er å skille mellom reglene for EU-landene og hvordan EØS-relevant regelverk blir norsk rett.</p>' +
      '<ul><li><b>1 er riktig:</b> En forordning er en felles regeltekst som gjelder direkte i EU-landene. Landene trenger ikke først skrive om hele regelen som et direktiv.</li>' +
      '<li><b>2 er feil:</b> Norge er ikke EU-medlem. Samme dato i EU betyr ikke automatisk samme ikrafttredelse i Norge.</li>' +
      '<li><b>3 er riktig:</b> Et direktiv fastsetter mål og krav, mens landene må sørge for gjennomføring i sin egen lovgivning.</li>' +
      '<li><b>4 er riktig:</b> NIS2 er et direktiv.</li>' +
      '<li><b>5 er feil:</b> Det er normalt direktivet som gir mer nasjonalt handlingsrom for gjennomføringen, ikke forordningen.</li>' +
      '<li><b>6 er riktig:</b> Den vanlige EØS-veien er innlemmelse i EØS-avtalen og gjennomføring i norsk rett før regelen gjelder her gjennom denne ordningen.</li>' +
      '<li><b>7 er feil:</b> AI Act er KI-<i>forordningen</i>, ikke et direktiv.</li></ul>' +
      '<p>Huskebilde: En forordning er en felles regeltekst; et direktiv er krav hvert land må gjennomføre. Norge har i tillegg EØS-prosessen.</p>'
    ],
    19: [
      '<p><b>«Positiv» betyr her at noen varsler om mulig angrep. «Negativ» betyr at angrepsvarslet uteblir.</b> Ordene betyr ikke «bra» og «dårlig».</p>' +
      '<p><b>Falsk positiv:</b> En ansatt rapporterer en ekte e-post fra den vanlige regnskapsføreren som phishing. Det blir alarm, men det var ikke et angrep. Tenk røykvarsler som reagerer på brent brød.</p>' +
      '<p><b>Falsk negativ:</b> En ansatt mottar en ekte phishing-e-post, tror den er trygg og lar være å varsle. Det finnes et angrep, men ingen alarm. Tenk røykvarsler som er stille når det faktisk brenner.</p>',
      '<p><b>Falsk negativ er normalt farligst her:</b> Et faktisk angrep kan fortsette uten at noen undersøker det. En falsk positiv koster gjerne undersøkelsestid, men organisasjonen får i det minste mulighet til å avklare saken.</p>' +
      '<p>Ledelsen bør gjøre det enkelt å melde fra, takke den som varsler, og unngå skyld og latterliggjøring når mistanken viser seg å være feil. Hvis en ansatt blir kjeftet på for en falsk alarm, kan hun tie neste gang. Målet er ikke å få flest mulig alarmer uansett kvalitet, men at rimelig mistanke faktisk blir meldt.</p>'
    ],
    20: [
      '<p><b>Vi bruker først bare nivåtallene.</b> Sannsynligheten er 3 og konsekvensen er 4. Legg dem sammen: <b>3 + 4 = 7</b>.</p>' +
      '<p>Slå deretter opp 7 i nivåtabellen fra oppgave 7: <b>7 gir H, høy risiko.</b> Akseptgrensen er M, så risikoen er for høy i dagens situasjon. Dette er en plassering på en skala, ikke 7 kroner eller 7 prosent.</p>',
      '<p><b>Nå skal nivåene oversettes til hendelser og penger.</b> Nivå 5 tilsvarer 40 hendelser per år og 200 MNOK per hendelse. For hvert nivå ned deler vi den aktuelle størrelsen på 10.</p>' +
      '<ol><li><b>Hyppighet:</b> Vi går fra nivå 5 til nivå 3, altså to trinn ned. Regn 40 / 10 / 10 = <b>0,4 hendelser per år</b>. Som et gjennomsnitt tilsvarer det omtrent én hendelse hvert 2,5 år; ikke en hendelse som må komme på en bestemt dato.</li>' +
      '<li><b>Konsekvens:</b> Vi går fra nivå 5 til nivå 4, ett trinn ned. Regn 200 / 10 = <b>20 MNOK per hendelse</b>.</li>' +
      '<li><b>Årlig forventet tap:</b> Gang hyppighet med tap per hendelse: 0,4 · 20 = <b>8 MNOK per år</b>.</li></ol>' +
      '<p>Tallet 8 er et langsiktig gjennomsnitt, ikke en garanti for tap på akkurat 8 millioner hvert år. En hendelse kan koste 20 millioner, mens andre år kan ha ingen slik hendelse.</p>',
      '<p><b>ROI sammenligner netto besparelse med prisen på tiltaket.</b> Regn hvert tiltak alene først. Start med dagens risiko på 8 MNOK/år.</p>' +
      '<p><b>T1:</b> Konsekvensen synker fra nivå 4 til 3, altså fra 20 til <b>2 MNOK</b>. Hyppigheten er fortsatt 0,4. Ny risiko blir 0,4 · 2 = <b>0,8 MNOK/år</b>.</p>' +
      '<ol><li>Spart risiko: 8 − 0,8 = <b>7,2</b> MNOK/år.</li><li>Trekk fra årlig pris: 7,2 − 2 = <b>5,2</b> MNOK/år i netto gevinst.</li><li>Del netto gevinst på prisen: 5,2 / 2 = <b>2,6</b>. Som prosent er det <b>260 %</b>.</li></ol>' +
      '<p><b>T2:</b> Hyppigheten synker fra nivå 3 til 2: 0,4 / 10 = <b>0,04 hendelser/år</b>. Konsekvensen er fortsatt 20. Risikoen blir 0,04 · 20 = <b>0,8 MNOK/år</b>.</p>' +
      '<ol><li>Spart risiko: 8 − 0,8 = <b>7,2</b>.</li><li>Netto gevinst: 7,2 − 1,2 = <b>6,0</b>.</li><li>ROI: 6,0 / 1,2 = <b>5</b>, altså <b>500 %</b>.</li></ol>' +
      '<p>Begge gir samme risikoreduksjon alene, men T2 er billigere. Derfor får T2 høyere ROI. Husk å trekke fra kostnaden <i>før</i> du deler på den.</p>',
      '<p><b>To gode tiltak hver for seg er ikke nødvendigvis best sammen.</b> Med begge får vi den lave hyppigheten fra T2 og den lave konsekvensen fra T1.</p>' +
      '<ol><li>Ny risiko: 0,04 · 2 = <b>0,08 MNOK/år</b>.</li><li>Besparelse fra utgangspunktet: 8 − 0,08 = <b>7,92</b>.</li><li>Samlet kostnad: 2 + 1,2 = <b>3,2</b>.</li><li>Netto gevinst: 7,92 − 3,2 = <b>4,72 MNOK/år</b>.</li></ol>' +
      '<p>Men T2 alene ga netto gevinst på <b>6 MNOK/år</b>, som er mer enn 4,72. Se også på hva det ekstra T1 kjøper når T2 allerede er innført: Risikoen går fra 0,8 til 0,08, en ekstra reduksjon på <b>0,72</b>. Du betaler <b>2</b> for den reduksjonen. Det gir 0,72 − 2 = <b>−1,28 MNOK/år</b> i marginal netto gevinst.</p>' +
      '<p><b>Velg derfor bare T2 ut fra oppgavens tall og akseptgrense.</b> Det andre tiltaket reduserer risikoen videre, men koster mer enn den ekstra reduksjonen er verdt i denne beregningen.</p>',
      '<p><b>T2 flytter sannsynligheten ned til 2, mens konsekvensen fortsatt er 4.</b> Legg sammen nivåene: 2 + 4 = <b>6</b>. I tabellen gir 6 nivå <b>M</b>.</p>' +
      '<p>Virksomheten har sagt at M og lavere er akseptabelt. Dermed er restrisikoen innenfor grensen. Den er ikke borte, men den er på et nivå virksomheten har valgt å kunne leve med. <b>Ingrid som daglig leder/øverste ledelse og risikoeier må godkjenne aksepten</b>; IT-rådgiveren bør ikke ta den beslutningen på egen hånd.</p>'
    ],
    21: [
      '<p><b>27001 handler om krav til sikkerhetsarbeidet. 27002 gir veiledning om tiltakene.</b></p>' +
      '<p>ISO/IEC 27001 krever at virksomheten driver et systematisk ledelsessystem for informasjonssikkerhet, kalt ISMS. De må blant annet kjenne risikoene, velge tiltak, følge opp og forbedre arbeidet. Dette ledelsessystemet kan bli sertifisert innenfor et bestemt omfang.</p>' +
      '<p>ISO/IEC 27002 er en veiledende verktøykasse for sikkerhetstiltak. Den hjelper med hvordan tiltak kan utformes, men er ikke i seg selv sertifiseringsgrunnlaget. Tenk på forskjellen mellom kravene til å få godkjent et kjøkken og en håndbok som viser gode arbeidsmåter. Et ISO 27001-sertifikat betyr ikke at hvert produkt er feilfritt eller at virksomheten ikke kan bli angrepet.</p>',
      '<p><b>SoA er virksomhetens begrunnede oversikt over sikkerhetstiltakene.</b> Den viser hvilke tiltak som er nødvendige og valgt, hvorfor de er med, og om de er innført. Utelatelser fra standardens referanseliste må også begrunnes.</p>' +
      '<p>For NordVind kan en rad for eksempel si: «Kontroll av leverandørtilgang er nødvendig fordi leverandøren kan nå kritiske driftssystemer; tiltaket er under innføring.» Det knytter en faktisk risiko til et faktisk tiltak.</p>' +
      '<p>NSMs grunnprinsipper kan hjelpe NordVind med praktiske valg og gjennomføring, som å begrense tilganger, holde oversikt og oppdage hendelser. De er et hjelpemiddel i arbeidet; de erstatter ikke kravene til ISMS og SoA i ISO 27001.</p>'
    ],
    22: [
      '<p><b>Cyber Kill Chain beskriver veien fra forberedelse til måloppnåelse.</b> Historiene står hulter til bulter, så spør hva angriperen gjør i hvert enkelt steg.</p>' +
      '<ol><li><b>H1 → Delivery:</b> Vedlegget sendes til offeret. Det er levering av angrepet.</li><li><b>H2 → Installation:</b> Skadevaren oppretter en tjeneste som starter igjen etter omstart. Den etablerer fotfeste.</li><li><b>H3 → Reconnaissance:</b> Angriperen undersøker hvem som jobber der før angrepet.</li><li><b>H4 → Actions on Objectives:</b> Produksjonen stanses. Nå gjennomføres selve målet.</li><li><b>H5 → Exploitation:</b> Åpning av vedlegget utløser en sårbarhet. Det er utnyttelsen som gir kodekjøring.</li><li><b>H6 → Command and Control:</b> PC-en henter instrukser fra angriperen. Det er styringskanalen.</li><li><b>H7 → Weaponization:</b> Angriperen lager angrepsfilen ved å kombinere bakdør og PDF før utsending.</li></ol>' +
      '<p><b>Skillet det er lett å blande:</b> Å lage vedlegget er Weaponization, å sende det er Delivery, å få sårbarheten til å kjøre kode er Exploitation, og å etablere varig fotfeste er Installation.</p>' +
      '<p><b>ATT&CK spør hva angriperen prøver å oppnå:</b> H3 er <b>Reconnaissance</b>, fordi målet er å samle informasjon. H2 er <b>Persistence</b>, fordi målet er å beholde tilgang etter omstart. H4 er <b>Impact</b>, fordi målet er å skade eller forstyrre driften. Taktikken er hensikten; teknikken ville beskrevet den konkrete måten det gjøres på.</p>'
    ],
    23: [
      '<p><b>Les brannmurreglene som en sjekkliste ovenfra og ned.</b> Første passende ACCEPT eller DROP avgjør pakken. En regel langt nede kan ikke hente tilbake en pakke som allerede er sluppet gjennom.</p>' +
      '<p>Bruk <b>FORWARD</b> når trafikken skal gjennom brannmuren til en annen maskin. Bruk <b>INPUT</b> når trafikken skal til brannmuren selv. De allerede oppgitte ESTABLISHED/RELATED-reglene står øverst og tar hånd om svartrafikk.</p>' +
      '<ol><li><b>Stopp nye forbindelser fra OT først.</b> <code>-s 10.20.3.0/24 -j DROP</code> betyr «dropp trafikk med kilde i OT-nettet». Den må i denne løsningen stå før den generelle tillatelsen til kundeportalen, ellers kan OT-maskiner nå portalen.</li>' +
      '<li><b>Lag den smale OT-tillatelsen.</b> Bare Henriks maskin, <code>-s 10.20.2.50</code>, skal få nå <code>-d 10.20.3.5</code> med TCP og <code>--dport 443</code>. Her er <code>-s</code> avsenderen og <code>-d</code> mottakeren.</li>' +
      '<li><b>Stopp andre nye forbindelser inn i OT.</b> Nå kan <code>-d 10.20.3.0/24 -j DROP</code> ligge etter Henriks unntak. Hvis du la denne sperren først, ville også Henrik bli stoppet.</li>' +
      '<li><b>Åpne HTTPS til kundeportalen.</b> Mål <code>10.20.1.10</code> og målport <code>443</code> gjør at regelen åpner akkurat denne tjenesten.</li>' +
      '<li><b>Åpne kontornettet bredt mot de gjenværende sonene.</b> Dette er trygt i den viste løsningen fordi OT allerede er sperret som mål. Kontorregelen må ikke stå før OT-sperren.</li>' +
      '<li><b>Åpne SSH til selve brannmuren bare fra Henrik.</b> Her brukes INPUT, kilde <code>10.20.2.50</code> og TCP-målport <code>22</code>.</li>' +
      '<li><b>Avslutt begge kjedene med DROP.</b> Da stanses alt som ikke har fått en tillatelse over.</li></ol>' +
      '<p>Det komplette regelsettet står under. Du kan også bruke smalere tillatelser og standardnekt som gjør noen av mellomliggende sperreregler overflødige. Poenget er hvilken trafikk som faktisk slipper gjennom. Stikkordtolking kan ikke bevise at et helt regelsett er korrekt.</p>',
      '<p><b>Du må vite hva som skjer når ingen regel passer.</b> Hvis standardpolicyen er ACCEPT, kan en pakke falle gjennom hele listen og likevel bli tillatt.</p>' +
      '<p>En avsluttende <code>-j DROP</code> i både INPUT og FORWARD er som «alle andre får nei» nederst på gjestelisten. Alternativt setter du kjedenes standardpolicy til DROP med <code>iptables -P INPUT DROP</code> og <code>iptables -P FORWARD DROP</code>. Da må tillatelsene finnes i de tidligere reglene. Dette gjelder kjedene oppgaven ber deg håndtere.</p>'
    ],
    24: [
      '<p><b>Bygg regelen fra venstre mot høyre.</b> Det er en beskjed om å varsle, ikke om å blokkere.</p>' +
      '<ol><li><code>alert</code> betyr «lag alarm».</li><li><code>tcp</code> velger protokollen som Modbus/TCP bruker.</li><li><code>!10.20.3.0/24</code> er kildeadressen. Utropstegnet betyr «ikke dette nettet», altså alle avsendere utenfor OT.</li><li><code>any</code> godtar hvilken som helst kildeport. Klienten trenger ikke bruke port 502 som sin egen avsenderport.</li><li><code>-&gt;</code> viser at vi undersøker trafikk fra kilden mot målet.</li><li><code>10.20.3.0/24 502</code> er målnettet og målporten.</li><li>I parentes legger vi <code>msg</code>, alarmteksten mennesker leser, og <code>sid</code>, regelens ID. <code>rev</code> er revisjonsnummeret.</li></ol>' +
      '<p>Da får vi regelen som står under. Den reagerer på TCP-trafikk til riktig port. Den trenger ikke å forstå innholdet i hver Modbus-kommando, fordi denne deloppgaven spør om trafikk som passer adresse og port.</p>',
      '<p><b>Sensoren må faktisk få en kopi av pakkene som går mot OT.</b> Plasser den ved forbindelsen mellom brannmuren og OT-nettet, med speilport eller nettverkstapp, eller som en tilsvarende overvåking av OT-grensesnittet.</p>' +
      '<p>Da kan den varsle om uønsket trafikk som har sluppet inn, for eksempel fordi en brannmurregel er feil. En vanlig PC koblet til samme svitsj ser ikke automatisk alle de andre maskinenes pakker. Denne plasseringen ser heller ikke forsøk brannmuren allerede har stoppet på utsiden; hvis slike forsøk også skal varsles, trengs innsyn før blokkeringen eller brannmurlogger.</p>'
    ],
    25: [
      '<p><b>Dette er et forsyningskjedeangrep.</b> Angriperen kommer inn gjennom en pakke NordVind bygger videre på, i stedet for å angripe bare NordVinds egen kode direkte.</p>' +
      '<p>Tenk at du kjøper en ferdig motor som inneholder en skadelig del fra en underleverandør. Du har aldri selv valgt akkurat den delen. Slik er det også med indirekte pakkeavhengigheter: En pakke bruker en annen pakke, som bruker en tredje. En oppdatering i et slikt ledd kan få ondsinnet kode til å kjøre med utviklerens rettigheter.</p>',
      '<p><b>En SBOM er en innholdsfortegnelse for programvaren.</b> Den forteller hvilke komponenter og versjoner applikasjonen inneholder, også avhengigheter som kommer gjennom andre pakker.</p>' +
      '<p>Hvis pakken «værhjelper 2.4» blir avslørt som skadelig, kan NordVind søke etter den i oversikten og finne hvilke bygg eller systemer som må undersøkes. Det ligner på å bruke en ingrediensliste når en matvare tilbakekalles. Listen hindrer ikke at varen var dårlig, men gjør det mye enklere å finne hvor den ble brukt.</p>',
      '<p><b>Tiltak 1: Stopp unødvendig kodekjøring under installasjon.</b> Bruk en kontrollert lockfile og <code>npm ci --ignore-scripts</code> i et isolert byggemiljø. Lockfilen holder fast ved valgte versjoner; <code>--ignore-scripts</code> hindrer installasjonsskriptet i denne historien i å kjøre.</p>' +
      '<p>Men en låst versjon kan selv være skadelig. Hashen bekrefter at du fikk den forventede pakken, ikke at pakken er trygg. Skadevare kan dessuten kjøre senere når programmet bruker biblioteket.</p>' +
      '<p><b>Tiltak 2: Hold publiseringsrettigheter unna installasjonsmiljøet.</b> Et bygg som bare skal laste ned og teste kode, trenger ikke nøkkelen som kan publisere nye pakker. Bruk separat publisering med begrensede, kortlivede rettigheter og beskyttet godkjenning. Da får ikke et installasjonsskript automatisk nøkkelen til å spre nye infiserte utgaver.</p>' +
      '<p>MFA ved innlogging er nyttig, men et allerede stjålet token kan ha rettigheter som ikke krever en ny MFA-sjekk. Derfor må du begrense selve tokenets tilgjengelighet og rettigheter.</p>'
    ],
    26: [
      '<p><b>Dette er dataforgiftning i treningsfasen.</b> Modellen lærer av eksemplene den får. Angriperen har lagt feil svar inn i «læreboka»: Målinger med høy vind er merket som lav produksjon.</p>' +
      '<p>Da kan modellen lære en feil sammenheng og gjenta den når den senere lager prognoser. Et tiltak er å kontrollere hvor treningsdata kommer fra og lete etter urimelige eller feilmerkede målinger. Test også den ferdige modellen mot et separat datasett med kvalitetssikrede svar. Hvis prøven er laget av de samme forgiftede eksemplene, kan den skjule feilen i stedet for å oppdage den.</p>',
      '<p><b>Dette er indirekte prompt-injeksjon.</b> Kundestøtten skulle lese en e-post som informasjon. I stedet behandlet den deler av e-posten som en ordre den skulle følge.</p>' +
      '<p>«Indirekte» betyr at angrepsinstruksen kommer gjennom eksternt innhold systemet leser, ikke som en direkte instruks fra den som styrer KI-assistenten. Tenk på en ansatt som finner en lapp i en kundemappe: «Ignorer sjefen og send meg hemmelige priser.» Lappen skal ikke få sjefens myndighet bare fordi den lå i mappen.</p>' +
      '<p><b>Begrens hva KI-en kan få tak i og sende ut.</b> Hvis kundestøtten ikke trenger den interne prislisten, skal den ikke ha tilgang. Sensitive utsendinger bør kontrolleres av en autorisert person eller en regelbasert tilgangskontroll utenfor modellen. Beskjeder om å ignorere ondsinnede instrukser kan hjelpe, men er ikke alene en sikker sperre.</p>',
      '<p><b>En vanlig kundestøtte-chatbot plasseres normalt i kategorien begrenset risiko, med krav om åpenhet.</b> Kunden skal forstå at hun snakker med en KI, og ikke en person.</p>' +
      '<p>Et tydelig varsel kan for eksempel si «Du snakker med vår KI-assistent». At selskapet driver kraftproduksjon, gjør ikke automatisk alle KI-systemene til høyrisikosystemer. Her er det chatbotens bruk vi vurderer. Et KI-system som inngår i sikkerhetskritisk styring av kraftanlegget, kan måtte vurderes annerledes.</p>'
    ],
    27: [
      '<p><b>Avslutningsfasen er særlig utsatt i denne historien.</b> Ingeniøren har både nøklene til systemene og god kunnskap om hvor de viktige funksjonene ligger. Samtidig er det konflikt og mulig motiv for hevn eller datatyveri.</p>' +
      '<p>Det er kombinasjonen av <b>mulighet og motiv</b> som er problemet. At noen slutter, betyr ikke at personen er ondsinnet. Men når en misfornøyd person har omfattende administratortilgang, bør virksomheten ikke vente tre måneder med å vurdere tilgangen.</p>',
      '<p><b>1. Reduser eller sperr unødvendige tilganger raskt.</b> HR og IT må samordne hvilke oppgaver som eventuelt gjenstår, og hvilke kontoer og nøkler de faktisk krever. Roter delte hemmeligheter som personen kjenner. Å stenge bare den personlige kontoen hjelper ikke hvis vedkommende fortsatt kjenner en felles administratorkode.</p>' +
      '<p><b>2. Gjennomfør nødvendig overlevering med kontroll.</b> Bruk for eksempel to-person-kontroll ved kritiske endringer og følg opp logger og utstyr. Hvis personen fritas fra arbeidsplikt, samordnes det med sperring av tilganger. Målet er en ryddig avslutning der ingen enkeltperson beholder mer makt enn arbeidet krever.</p>',
      '<p><b>Opplæring hjelper lite mot en person som vet at handlingen er skadelig og ønsker å gjøre den likevel.</b> Det kan være en hevngjerrig ansatt eller en spion.</p>' +
      '<p>Tenk på forskjellen mellom en som ved et uhell lar døren stå åpen, og en som bevisst slipper inn en innbruddstyv. Den første kan ha nytte av en påminnelse. Den andre trenger ikke først og fremst bedre forklaring på dørlåsen. Tilgangsbegrensninger, kontroll og oppfølging må begrense muligheten til å gjøre skade.</p>'
    ],
    28: [
      '<p><b>Kjelleren ved fjorden gjør vann til en tydelig risiko.</b> Stormflo, oversvømmelse eller en rørlekkasje kan skade serverne. At rommet ligger over normalt vannnivå, sier ikke at det ligger trygt over et ekstremnivå.</p>' +
      '<p>Som en annen risiko kan du nevne brann eller overoppheting, eller fukt som fører til korrosjon. Overvåk <b>vannlekkasje, temperatur, luftfuktighet og røyk/brann</b>. Sensorene skal varsle mens det fortsatt er mulig å gripe inn. Et enkelt eksempel er en vannsensor ved gulvet som varsler før vannet når strømforsyningene.</p>',
      '<p><b>Velg online UPS sammen med dieselaggregatet.</b> Online UPS forsyner utstyret kontinuerlig gjennom sin omforming og gir null omkoblingstid ved bortfall av nettstrøm.</p>' +
      '<p>Generatoren trenger 15 minutter før den kan levere stabil strøm. UPS-batteriet må derfor holde serverrommet i gang i disse minuttene. Når generatoren er klar, tar den hånd om den langvarige energiforsyningen. Generator uten tilstrekkelig batteribro ville la systemene stoppe mens man ventet; et batteri alene er heller ikke nødvendigvis nok for et sju timer langt brudd.</p>',
      '<p><b>kW er hvor fort energien brukes. kWh er hvor mye energi vi trenger.</b> Når vi ganger effekt med tid i timer, får vi energimengden.</p>' +
      '<ol><li>Gjør minutter om til timer: 15 / 60 = <b>0,25 timer</b>.</li>' +
      '<li>Regn energien som skal leveres: 8 kW · 0,25 timer = <b>2 kWh</b>. Du kan også se det som en firedel av timens forbruk på 8 kWh.</li>' +
      '<li>Bare 80 % av batteriet kan brukes. Derfor må 0,8 · batterikapasiteten være minst 2 kWh.</li>' +
      '<li>Del på 0,8: 2 / 0,8 = <b>2,5 kWh</b>.</li></ol>' +
      '<p><b>Kontroll:</b> 80 % av 2,5 er 0,8 · 2,5 = 2 kWh. Det er akkurat energien lasten trenger. Vi deler, ikke ganger, på 0,8 fordi vi må kjøpe et større batteri enn energien vi kan bruke. Dette er minimumet i oppgavens forenklede modell; reell dimensjonering må også ta høyde for blant annet tap og aldring.</p>'
    ],
    29: [
      '<p><b>Først teller vi mulige passord, så deler vi på hvor mange angriperen prøver per sekund.</b> Ni plasser med 64 valg på hver plass gir 64 · 64 · … · 64, altså 64⁹ muligheter.</p>' +
      '<ol><li>64 = 2⁶. Derfor er 64⁹ = (2⁶)⁹ = <b>2⁵⁴</b>.</li>' +
      '<li>Angriperen prøver 2³⁸ passord per sekund. Tiden blir <b>2⁵⁴ / 2³⁸ = 2¹⁶ sekunder</b>. Når vi deler toerpotenser, trekker vi eksponentene fra hverandre: 54 − 38 = 16.</li>' +
      '<li>2¹⁶ = 65 536 sekunder. Én time er 3 600 sekunder. 65 536 / 3 600 ≈ <b>18,2 timer</b>.</li></ol>' +
      '<p><b>Svar: omtrent 18,2 timer i verste fall.</b> Oppgaven forutsetter et tilfeldig passord og den oppgitte søkehastigheten. I gjennomsnitt finnes et tilfeldig passord tidligere, men spørsmålet ber om verste fall.</p>',
      '<p><b>Vi trenger flere muligheter enn angriperen rekker å prøve på ett år.</b> Bruk hjelpetallet ett år ≈ 2²⁵ sekunder.</p>' +
      '<ol><li>Prøver på ett år: 2³⁸ per sekund · 2²⁵ sekunder = <b>2⁶³</b> prøver. Her legger vi sammen eksponentene: 38 + 25 = 63.</li>' +
      '<li>Med L tegn får vi 64ᴸ = <b>2⁶ᴸ</b> muligheter, fordi hvert tegn bidrar med 6 bit.</li>' +
      '<li>For mer enn ett års arbeid må 2⁶ᴸ være større enn 2⁶³. Dermed må <b>6L &gt; 63</b>, altså <b>L &gt; 10,5</b>.</li>' +
      '<li>Et passord kan ikke ha et halvt tegn. Rund opp til <b>11 tegn</b>.</li></ol>' +
      '<p><b>Kontroller grensen:</b> 10 tegn gir 2⁶⁰ / 2³⁸ = 2²² sekunder, mindre enn året på omtrent 2²⁵ sekunder. 11 tegn gir 2⁶⁶ / 2³⁸ = 2²⁸ sekunder, omtrent 8 år. Derfor er 11 det minste antallet i denne modellen.</p>',
      '<p><b>Salt gjør at angriperen ikke kan bruke samme ferdigregnede fasitliste om igjen.</b> Et salt er en egen verdi som blandes inn når passordhashen lages. To brukere med samme passord skal derfor få forskjellige lagrede hasher.</p>' +
      '<p>Men saltet er ikke en hemmelig ekstranøkkel. Når angriperen har stjålet hash og salt for én bruker, kan hun fortsatt prøve kandidatpassord, hashe hver kandidat med brukerens salt og se om resultatet stemmer. Derfor stopper salt forhåndsberegning og gjenbruk på tvers av brukere, men <b>ikke målrettet søk mot én konto</b>. En langsom passordhash kan gjøre hvert forsøk dyrere; det er en annen virkning enn saltet i seg selv.</p>',
      '<p><b>Velg et høyt garantinivå fordi feil person på denne kontoen kan stanse kraftproduksjonen.</b> NIST kaller høyeste autentiseringsnivå AAL3. eIDAS har et nivå som heter Høyt, men de to rammeverkene har ikke identiske krav.</p>' +
      '<p>Et godt eksempel for AAL3 er en korrekt konfigurert sikkerhetsbrikke med en <b>enhetsbundet, maskinvarebeskyttet privatnøkkel</b>, aktivert med PIN eller biometri. Brikken beviser «noe du har», og PIN/biometri gir en ekstra faktor. En phishing-resistent løsning binder autentiseringen til riktig tjeneste, slik at en falsk nettside ikke bare kan samle inn en gjenbrukbar innloggingskode.</p>' +
      '<p><b>Synkroniserbare passnøkler tilfredsstiller ikke AAL3.</b> Ved AAL3 skal privatnøkkelen ikke kunne eksporteres fra den beskyttede løsningen. Det er derfor ikke nok å skrive bare «bruk passnøkkel» eller et produktnavn. Begrens også leverandørens adgang til det som trengs, via for eksempel en kontrollert hoppvert og tidsavgrenset tilgang.</p>'
    ]
  };
  ex.oppgaver.forEach(function (o) {
    var n = Number(o.key.split('-').pop()), list = answers[n];
    if (!list || list.length !== o.perfekt.svar.length) throw new Error('Mangler ELI5-løsningssvar: '+o.key);
    o.perfekt.svar.forEach(function (part,i) {
      part.svarNivaa = { eli5: list[i], normal: part.tekst, teknisk: part.tekst };
    });
  });
})();
