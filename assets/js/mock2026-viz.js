/* Egne, små forklaringsmodeller. Ingen eksterne biblioteker eller kildefigurer. */
(function () {
  "use strict";
  var IN = window.IN, el = IN.el;
  IN.mockViz = {};
  function network(host, inspect, reveal) {
    var grid = el("div", { class: "mock-network", role: "group", "aria-label": inspect ? "To TLS-forbindelser med inspeksjon" : "TLS fra nettleser til tjeneste" });
    var nodes = [
      ["1 · Majas maskin", reveal ? "Erik: klartekst før kryptering" : "Erik: tilgang før nettleserens kryptering", true],
      ["2 · Virksomhetens proxy", reveal ? inspect ? "Omar: klartekst ved terminering" : "Omar: bare kryptert innhold" : "Omar: root på proxy", inspect],
      ["3 · Forbindelsen videre", reveal ? "Nora: kryptert innhold" : "Nora: avlytting underveis", false],
      ["4 · Tjenestens server", reveal ? "Siri: klartekst i applikasjonen" : "Siri: tilgang til serverapplikasjonen", true]
    ];
    nodes.forEach(function (n) {
      grid.appendChild(el("div", { class: "mock-network-node" + (reveal && n[2] ? " is-clear" : "") }, [el("strong", { text: n[0] }), el("span", { text: n[1] })]));
    });
    grid.appendChild(el("div", { class: "mock-path-label", text: inspect ? "TLS: 1 → 2   |   TLS: 2 → 4 · Proxyen terminerer og oppretter en ny forbindelse" : "TLS: 1 → 4 · Proxyen i punkt 2 videresender bare trafikken" }));
    host.appendChild(grid);
  }
  IN.FIGURER = IN.FIGURER || {};
  IN.FIGURER["MOCK2026-25"] = function (host) { network(host, false, false); };
  IN.mockViz.tls = function (host) {
    var box = el("div", { class: "mock-demo" }), stage = el("div"), answer = el("div", { class: "mock-demo-output", role: "status", "aria-live": "polite", hidden: true });
    host.appendChild(box);
    box.appendChild(el("p", { text: "Prøv selv: endre bare proxyens rolle. Får Omar tilgang til klartekst?" }));
    var label = el("label", { text: "Proxyens rolle " }), sel = el("select", { "aria-label": "Proxyens rolle" }, [el("option", { value: "forward", text: "Videresender TLS" }), el("option", { value: "inspect", text: "TLS-inspeksjon med betrodd CA" })]);
    label.appendChild(sel); box.appendChild(label); box.appendChild(stage);
    var buttons = el("div", { class: "mock-actions", role: "group", "aria-label": "Ditt svar om Omars innsyn" });
    [true, false].forEach(function (yes) { buttons.appendChild(el("button", { class: "btn sm", type: "button", text: yes ? "Ja, Omar får klartekst" : "Nei, bare kryptert innhold", onclick: function () {
      var correct = sel.value === "inspect", right = yes === correct;
      IN.clear(stage); network(stage, correct, true); answer.hidden = false;
      answer.textContent = (right ? "Riktig. " : "Se på hvor TLS termineres. ") + (correct ? "Proxyen er nå et TLS-endepunkt og behandler klartekst mellom de to forbindelsene. Omar kontrollerer dette endepunktet." : "Root på en maskin som bare videresender trafikken gir ikke automatisk nøklene. TLS termineres fremdeles i nettleseren og tjenesten.");
    } })); });
    box.appendChild(buttons); box.appendChild(answer);
    function reset() { IN.clear(stage); network(stage, sel.value === "inspect", false); answer.hidden = true; }
    sel.addEventListener("change", reset); reset();
  };
  IN.mockViz.firewall = function (host) {
    var box = el("div", { class: "mock-demo" }); host.appendChild(box);
    box.appendChild(el("p", { text: "Følg én pakke gjennom FORWARD, én regel om gangen. INPUT blir ikke en del av denne kjeden." }));
    var label = el("label", { text: "Velg pakke " }), sel = el("select", { "aria-label": "Pakke som skal følges" });
    var packets = [
      { text: "TCP fra 192.0.2.10 til port 443", rule: 0, result: "ACCEPT ved regel 1: kilde, TCP og målport 443 matcher." },
      { text: "TCP fra 192.0.2.10 til port 22", rule: 1, result: "DROP ved regel 2. Regel 3 nås aldri, selv om den nevner port 22." },
      { text: "UDP fra 192.0.2.11", rule: 3, result: "Ingen FORWARD-regel matcher. Den oppgitte standardpolicyen DROP avgjør." }
    ];
    packets.forEach(function (p, i) { sel.appendChild(el("option", { value: String(i), text: p.text })); });
    label.appendChild(sel); box.appendChild(label);
    var list = el("ol", { class: "mock-rule-list" }), rows = [
      "FORWARD: fra 192.0.2.10, TCP, målport 443 → ACCEPT",
      "FORWARD: fra 192.0.2.10 → DROP",
      "FORWARD: fra 192.0.2.10, TCP, målport 22 → ACCEPT",
      "Hvis ingen regel traff: policy DROP"
    ].map(function (r) { var li = el("li", { text: r }); list.appendChild(li); return li; });
    box.appendChild(list);
    var out = el("div", { class: "mock-demo-output", role: "status", "aria-live": "polite" }), step = -1, done = false;
    var next = el("button", { class: "btn sm", type: "button", text: "Undersøk første regel", onclick: function () {
      var p = packets[+sel.value]; step++;
      rows.forEach(function (r, i) { r.classList.toggle("is-active", i === step); r.classList.toggle("is-skipped", i < step); });
      if (step === p.rule) { out.textContent = p.result + " Behandlingen stopper her."; done = true; next.disabled = true; }
      else { out.textContent = "Regel " + (step + 1) + " matcher ikke pakken. Gå videre."; next.textContent = "Undersøk neste regel"; }
    } });
    function reset() { step = -1; done = false; next.disabled = false; next.textContent = "Undersøk første regel"; rows.forEach(function (r) { r.classList.remove("is-active", "is-skipped"); }); out.textContent = "Hvilken regel tror du blir avgjørende? Følg pakken fra toppen."; }
    var actions = el("div", { class: "mock-actions" }, [next, el("button", { class: "btn sm", type: "button", text: "Begynn på nytt", onclick: reset })]);
    box.appendChild(actions); box.appendChild(out); sel.addEventListener("change", reset); reset();
  };
  var tasks = IN.MOCK2026.oppgaver;
  tasks.filter(function (o) { return o.key === "MOCK2026-13"; })[0].losViz = { fn: "mockViz.firewall", tittel: "Følg pakken gjennom reglene" };
  tasks.filter(function (o) { return o.key === "MOCK2026-25"; })[0].losViz = { fn: "mockViz.tls", tittel: "Hva endres når proxyen terminerer TLS?" };
})();
