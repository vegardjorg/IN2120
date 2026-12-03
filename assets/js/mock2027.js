/* Prøveeksamen 2027 · sju deler etter H2026-formatet, case til slutt.
   Samme kortmotor og in2120:-lagring som resten av guiden, isolert fra prøvesettene for 2026. */
(function () {
  "use strict";
  var IN = window.IN, ex = IN.MOCK2027, el = IN.el;
  if (!ex) return;
  var host = document.getElementById("mock-exam"), nav = document.getElementById("mock-nav");
  var scores = {}, cards = {}, jumps = {}, save = document.getElementById("mock-save");
  var TIMER_KEY = "in2120:mock2027:timer:v1", timerState = { elapsed: 0, started: 0, running: false };
  var start = document.getElementById("mock-start"), timerNode = document.getElementById("mock-timer");
  var totalCount = ex.oppgaver.length;
  var autos = ex.oppgaver.filter(function (o) { return ["E", "K"].indexOf(o.inspera.type) < 0; });
  var manualMax = ex.oppgaver.filter(function (o) { return ["E", "K"].indexOf(o.inspera.type) >= 0; }).reduce(function (s, o) { return s + o.points; }, 0);
  var autoMax = ex.points - manualMax;
  function distinguishQuestion(card, o) {
    var original = card.querySelector('.bank-oppg'), intro = original && original.querySelector('.bank-otekst');
    var input = original && original.querySelector('.bank-insp');
    if (!original || !input) return;
    var manual = ['E', 'K'].indexOf(o.inspera.type) >= 0;
    // Fritekstoppgaver: introduksjonen er opplysninger (situasjon, logger, tall), delspørsmålene står under.
    var hasInfo = !!(intro && manual);
    var answerArea = el('section', { class: 'mock-question-area', id: o.key + '-questions', tabindex: '-1', 'aria-labelledby': o.key + '-question-title' });
    answerArea.appendChild(el('h3', { id: o.key + '-question-title', class: 'mock-area-title', text: manual ? 'Delspørsmål og dine svar' : 'Oppgave – svar her' }));
    if (!hasInfo && intro) answerArea.appendChild(intro);
    answerArea.appendChild(input); original.appendChild(answerArea);
    if (!hasInfo) return;
    var info = el('details', { class: 'mock-task-info', id: o.key + '-information', open: true });
    var infoSummary = el('summary', null, [
      el('strong', { text: 'Opplysninger til oppgaven' }),
      el('span', { class: 'mock-info-hint', text: 'Situasjon, tall og oppslag · kan foldes sammen' })
    ]);
    info.appendChild(infoSummary); info.appendChild(intro); original.insertBefore(info, answerArea);
    var currentQuestion = answerArea;
    function goToQuestions() { currentQuestion.scrollIntoView({ block: 'start' }); currentQuestion.focus({ preventScroll: true }); }
    function goToInfo(target) {
      currentQuestion = target || answerArea; info.open = true;
      infoSummary.scrollIntoView({ block: 'start' }); infoSummary.focus({ preventScroll: true });
    }
    var shortcuts = el('nav', { class: 'mock-task-shortcuts', 'aria-label': 'Finn opplysninger eller spørsmål i oppgave ' + o.nr }, [
      el('button', { type: 'button', class: 'btn sm primary', text: 'Til delspørsmål og svar ↓', onclick: function () { currentQuestion = answerArea; goToQuestions(); } }),
      el('button', { type: 'button', class: 'btn sm', text: 'Til opplysningene ↑', onclick: function () { goToInfo(answerArea); } })
    ]);
    original.insertBefore(shortcuts, info);
    info.appendChild(el('button', { type: 'button', class: 'btn sm mock-info-return', text: 'Tilbake til spørsmålet ↓', onclick: goToQuestions }));
    IN.qsa('.insp-del', answerArea).forEach(function (part) {
      part.tabIndex = -1;
      var head = part.querySelector('.insp-del-h');
      if (head) head.appendChild(el('button', { type: 'button', class: 'mock-part-reference', text: 'Se opplysningene ↑', onclick: function () { goToInfo(part); } }));
    });
  }

  try {
    var probe = "in2120:mock2027:storage-test";
    localStorage.setItem(probe, "1"); localStorage.removeItem(probe);
    var stored = JSON.parse(IN.store.get(TIMER_KEY, "null"));
    if (stored && typeof stored.elapsed === "number" && isFinite(stored.elapsed) && stored.elapsed >= 0 && stored.elapsed <= ex.minutes * 60000 && (!stored.running || typeof stored.started === "number" && stored.started > 0 && stored.started <= Date.now())) timerState = stored;
  } catch (e) {
    save.textContent = "Lokal lagring er utilgjengelig. Hold siden åpen og last ned svarene som tekst før du lukker den.";
  }

  function fmt(x) { return String(Math.round(x * 100) / 100).replace(".", ","); }

  function readScore(o) {
    var api = cards[o.key]._inspApi, status = api && api.status();
    if (status && status.score != null) scores[o.key] = { score: status.score, manual: status.manual };
  }

  function hasAnswer(card) {
    return Array.prototype.some.call(card.querySelectorAll(".insp textarea,.insp input,.insp select"), function (n) {
      if (n.closest(".insp-vurd")) return false;
      return n.type === "radio" || n.type === "checkbox" ? n.checked : !!n.value.trim();
    });
  }

  function paint() {
    var auto = 0, manual = 0, reviewed = 0, answered = 0;
    ex.oppgaver.forEach(function (o) {
      var a = hasAnswer(cards[o.key]), s = scores[o.key], link = jumps[o.key];
      if (a) answered++;
      if (s) { reviewed++; if (s.manual) manual += s.score; else auto += s.score; }
      link.classList.toggle("is-started", a); link.classList.toggle("is-reviewed", !!s);
      link.querySelector(".mock-nav-state").textContent = s ? "✓" : a ? "·" : "";
      link.setAttribute("aria-label", "Oppgave " + o.nr + ", " + o.title + ", " + o.points + " poeng, " + (s ? "vurdert " + fmt(s.score) + " poeng" : a ? "påbegynt" : "ikke besvart"));
    });
    document.getElementById("mock-summary").textContent =
      answered + "/" + totalCount + " påbegynt · " + reviewed + "/" + totalCount + " vurdert · Auto " + fmt(auto) + "/" + autoMax + " p · Egenvurdert " + fmt(manual) + "/" + manualMax + " p";
  }

  document.addEventListener("in:insp", function (e) {
    var d = e.detail || {};
    if (!/^MOCK2027-/.test(d.key || "")) return;
    if (d.score == null) delete scores[d.key]; else scores[d.key] = { score: d.score, manual: d.manual };
    if (Object.keys(cards).length === totalCount) paint();
  });

  ex.sections.forEach(function (part, i) {
    var sec = el("section", { class: "mock-section", id: "mock-del-" + (i + 1) });
    sec.appendChild(el("h2", null, [
      el("span", { text: "Del " + (i + 1) + ": " + part[0] }),
      el("span", { class: "small muted", text: part[1] + " poeng" })
    ]));
    host.appendChild(sec);

    var group = el("div", { class: "mock-nav-group" }), links = el("div", { class: "mock-nav-links" });
    group.appendChild(el("span", { class: "mock-nav-label", text: "Del " + (i + 1) + " · " + part[0] + " · " + part[1] + " p" }));
    group.appendChild(links);
    nav.appendChild(group);

    ex.oppgaver.filter(function (o) { return o.section === i + 1; }).forEach(function (o) {
      o.nr = ex.oppgaver.indexOf(o) + 1;
      var card = IN.examBank.card(sec, { ex: ex, y: ex.id, o: o, utenSprak: true });
      distinguishQuestion(card, o);
      cards[o.key] = card;
      var jump = el("a", { class: "mock-jump", href: "#" + card.id }, [
        el("span", { text: String(o.nr) }),
        el("span", { class: "mock-nav-state", "aria-hidden": "true" })
      ]);
      jump.addEventListener("click", function (e) {
        e.preventDefault();
        card._show("oppgave", false);
        location.hash = card.id;
        card.scrollIntoView({ block: "start" });
        card.querySelector("summary").focus({ preventScroll: true });
      });
      jumps[o.key] = jump;
      links.appendChild(jump);
      readScore(o);
    });
  });

  // Tabeller med svarfelt får lokal rulling. En bred tabell skal ikke utvide
  // hele mobilens dokumentbredde eller skjule resten av navigasjonen.
  IN.qsa("table", host).forEach(function (table) {
    if (table.closest(".table-wrap")) return;
    var wrap = el("div", { class: "table-wrap mock-table-scroll", tabindex: "0", role: "region", "aria-label": "Oppgavetabell, kan rulles sidelengs" });
    table.parentNode.insertBefore(wrap, table); wrap.appendChild(table);
  });

  host.addEventListener("input", paint);
  host.addEventListener("change", paint);

  document.getElementById("mock-auto").addEventListener("click", function () {
    autos.forEach(function (o) { cards[o.key]._inspApi.check(true); });
    if (autos.length) {
      var first = cards[autos[0].key];
      first.open = true;
      first.scrollIntoView({ block: "start" });
    }
    paint();
  });

  function elapsed() { return Math.min(ex.minutes * 60000, timerState.elapsed + (timerState.running ? Math.max(0, Date.now() - timerState.started) : 0)); }
  function persistTimer() { IN.store.set(TIMER_KEY, JSON.stringify(timerState)); }
  function tick() {
    var left = Math.max(0, Math.ceil((ex.minutes * 60000 - elapsed()) / 1000));
    if (!left && timerState.running) { timerState = { elapsed: ex.minutes * 60000, started: 0, running: false }; persistTimer(); }
    var h = Math.floor(left / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
    timerNode.textContent = left ? h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s : "Tiden er ute";
    timerNode.classList.toggle("mock-expired", !left);
    start.textContent = timerState.running ? "Pause klokke" : timerState.elapsed ? "Fortsett" : "Start 4 timer";
    start.disabled = !left;
  }
  start.addEventListener("click", function () {
    if (timerState.running) timerState = { elapsed: elapsed(), started: 0, running: false };
    else { timerState.started = Date.now(); timerState.running = true; }
    persistTimer(); tick();
  });
  document.getElementById("mock-timer-reset").addEventListener("click", function () {
    if (!window.confirm("Nullstille bare klokken? Svarene beholdes.")) return;
    timerState = { elapsed: 0, started: 0, running: false }; persistTimer(); tick();
  });

  document.getElementById("mock-export").addEventListener("click", function () {
    var lines = [
      ex.title + " – egne svar",
      "Eksportert " + new Date().toLocaleString("nb-NO"),
      "Eget øvingssett laget etter H2026-formatet, ikke offisiell eksamen.",
      ""
    ];
    ex.oppgaver.forEach(function (o) {
      lines.push("Oppgave " + o.nr + ": " + o.title + " (" + o.points + " p)");
      var inputs = cards[o.key].querySelectorAll(".insp-ta");
      var q = o.inspera;
      if (inputs.length) {
        Array.prototype.forEach.call(inputs, function (ta, i) {
          var lbl = (q.deler && q.deler[i] && q.deler[i].del) || "Svar";
          lines.push(lbl + " " + (ta.value || "[ubesvart]"));
        });
      } else {
        var values = cards[o.key]._inspApi.answers();
        if (q.type === "M") {
          q.rader.forEach(function (row, i) {
            var v = values[i];
            var txt = !v || !v.length ? "[ubesvart]" : v.map(function (ci) { return q.kolonner[ci]; }).join(" + ");
            lines.push(row.s + " → " + txt);
          });
        } else if (q.type === "FF") {
          var picked = [];
          q.alternativer.forEach(function (alt, i) { if (values[i]) picked.push(alt); });
          lines.push("Valgt: " + (picked.length ? picked.join(" | ") : "[ubesvart]"));
        } else if (q.type === "F1" && q.sporsmal && q.sporsmal.length) {
          q.sporsmal.forEach(function (sq, i) {
            var v = values[i];
            lines.push("Del " + (i + 1) + ": " + (v == null ? "[ubesvart]" : sq.alternativer[v] || "[ubesvart]"));
          });
        } else if (q.type === "N" || q.type === "T") {
          (q.felt || []).forEach(function (f, i) {
            var v = values[i];
            var txt = v == null || v === "" ? "[ubesvart]" : (f.valg ? (f.valg[v] || String(v)) : String(v));
            lines.push((f.etikett || ("Felt " + (i + 1))) + ": " + txt);
          });
        } else {
          var v0 = values[0];
          lines.push("Svar: " + (v0 == null ? "[ubesvart]" : (q.alternativer && q.alternativer[v0]) || String(v0)));
        }
      }
      lines.push(scores[o.key] ? "Poeng: " + fmt(scores[o.key].score) + "/" + o.points + (scores[o.key].manual ? " (egenvurdert)" : " (automatisk)") : "Ikke vurdert.", "");
    });
    var url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" }));
    var a = el("a", { href: url, download: "IN2120-proveeksamen-2027-mine-svar.txt" });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  document.getElementById("mock-clear").addEventListener("click", function () {
    if (!window.confirm("Slette alle svar og egenvurderte poeng bare i prøveeksamen 2027? Prøvesettene for 2026 og historiske sett beholdes.")) return;
    ex.oppgaver.forEach(function (o) {
      cards[o.key]._inspApi.reset();
      if (IN.progress) IN.progress.set("kort:mock2027:" + cards[o.key].id, { status: null });
    });
    scores = {}; paint();
  });

  function reveal() {
    var id = location.hash.slice(1).split("&")[0], c = id && document.getElementById(id);
    if (c && c.classList.contains("examtask")) { c._show(IN.examTabFromHash(location.hash) || "oppgave", false); c.scrollIntoView({ block: "start" }); }
  }
  window.addEventListener("hashchange", reveal);
  paint(); tick(); setInterval(tick, 1000);
  if (location.hash) setTimeout(reveal, 50);
})();
