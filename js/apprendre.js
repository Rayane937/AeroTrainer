/* ============================================================
   AeroTrainer — apprendre.js
   Petit code de page du module Apprendre :
   mini-test de l'alphabet aéronautique international
   (une lettre au hasard, on répond dans sa tête, on vérifie).
   Les simulations, elles, vivent dans js/sims/*.js.
   ============================================================ */

(function () {
  "use strict";

  var ALPHABET = {
    A: "Alpha",    B: "Bravo",   C: "Charlie",  D: "Delta",
    E: "Echo",     F: "Foxtrot", G: "Golf",     H: "Hotel",
    I: "India",    J: "Juliett", K: "Kilo",     L: "Lima",
    M: "Mike",     N: "November", O: "Oscar",   P: "Papa",
    Q: "Quebec",   R: "Romeo",   S: "Sierra",   T: "Tango",
    U: "Uniform",  V: "Victor",  W: "Whiskey",  X: "X-ray",
    Y: "Yankee",   Z: "Zulu"
  };

  var lettres = Object.keys(ALPHABET);
  var lettreCourante = null;

  var affLettre = document.getElementById("alpha-lettre");
  var affMot = document.getElementById("alpha-mot");
  var btnTirer = document.getElementById("alpha-tirer");
  var btnVoir = document.getElementById("alpha-voir");
  if (!affLettre) return;                    // sécurité si la fiche est absente

  function tirer() {
    var suivante;
    do {
      suivante = lettres[Math.floor(Math.random() * lettres.length)];
    } while (suivante === lettreCourante);   // jamais deux fois la même de suite
    lettreCourante = suivante;
    affLettre.textContent = lettreCourante;
    affMot.textContent = "?";
    affMot.style.color = "var(--texte-2)";
  }

  btnTirer.addEventListener("click", tirer);
  btnVoir.addEventListener("click", function () {
    if (!lettreCourante) return;
    affMot.textContent = ALPHABET[lettreCourante];
    affMot.style.color = "var(--or)";
  });

  tirer();                                   // première lettre au chargement
})();
