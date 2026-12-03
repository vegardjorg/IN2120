/* Karaktergrenser og karakterfordeling per eksamen (IN2120).
   Kilde: UiO, emnesiden for IN2120, «Tidligere eksamener» (publisert 4.8.2026).
   grenser = laveste poengsum for [A, B, C, D, E]; fordeling = antall [A, B, C, D, E, F].
   Der grensene ikke er publisert, mangler feltet. Klassisk script, setter IN.KARAKTER. */
(function () {
  "use strict";
  var IN = window.IN = window.IN || {};
  IN.KARAKTER = {
    kilde: "UiO, IN2120: «Tidligere eksamener» på emnesiden",
    H2025: { kand: 338, grenser: [75, 60, 48, 40, 30] },
    H2024: { kand: 370, grenser: [88, 79, 66, 56, 44], fordeling: [25, 73, 127, 74, 50, 20] },
    H2023: { kand: 334, grenser: [90, 80, 60, 50, 40], fordeling: [19, 89, 168, 41, 20, 1] },
    H2022: { kand: 272, fordeling: [23, 56, 158, 26, 2, 7] },
    H2021: { kand: 256, fordeling: [29, 58, 149, 11, 0, 9] },
    H2020: { kand: 306, fordeling: [32, 103, 152, 15, 2, 2] },
    H2019: { kand: 294, fordeling: [23, 83, 158, 18, 0, 12] },
    H2018: { kand: 241, fordeling: [28, 92, 87, 6, 9, 19] }
  };
})();
