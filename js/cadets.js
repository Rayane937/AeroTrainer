/* ============================================================
   AeroTrainer — cadets.js
   Logique de la section Cadets Air France :
   - navigation par onglets (parcours, culture AF, calcul mental,
     suites logiques, anglais)
   - mini-moteur de QCM en mode entraînement (culture + anglais),
     branché sur AeroProgress pour la sauvegarde
   - générateur de calcul mental chronométré type PSY0
   - générateur de suites logiques
   Dépend de js/progress.js. Aucune autre dépendance.
   ============================================================ */

(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }

  /* Protection contre l'injection HTML lors des rendus innerHTML */
  function echapper(texte) {
    var div = document.createElement("div");
    div.textContent = texte;
    return div.innerHTML;
  }

  function melanger(tableau) {
    var copie = tableau.slice(), i, j, tmp;
    for (i = copie.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      tmp = copie[i]; copie[i] = copie[j]; copie[j] = tmp;
    }
    return copie;
  }

  function entier(min, max) {           // entier aléatoire dans [min, max]
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function choisir(tableau) {
    return tableau[Math.floor(Math.random() * tableau.length)];
  }

  /* ============================================================
     1. Navigation par onglets
     ============================================================ */

  var boutonsOnglets = document.querySelectorAll(".onglet");
  var volets = document.querySelectorAll(".volet");

  boutonsOnglets.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
      boutonsOnglets.forEach(function (b) { b.classList.toggle("actif", b === bouton); });
      volets.forEach(function (v) {
        v.classList.toggle("masque", v.id !== "volet-" + bouton.dataset.volet);
      });
    });
  });

  /* ============================================================
     2. Chargement d'une banque de questions
        (fetch du JSON, secours .js en ouverture file://)
     ============================================================ */

  function chargerBanque(quizId) {
    return fetch("data/questions-" + quizId + ".json")
      .then(function (reponse) {
        if (!reponse.ok) throw new Error("HTTP " + reponse.status);
        return reponse.json();
      })
      .catch(function () {
        return new Promise(function (resoudre, rejeter) {
          if (window.AERO_QUESTIONS && window.AERO_QUESTIONS[quizId]) {
            return resoudre(window.AERO_QUESTIONS[quizId]);
          }
          var script = document.createElement("script");
          script.src = "data/questions-" + quizId + ".js";
          script.onload = function () {
            if (window.AERO_QUESTIONS && window.AERO_QUESTIONS[quizId]) {
              resoudre(window.AERO_QUESTIONS[quizId]);
            } else {
              rejeter(new Error("Données introuvables"));
            }
          };
          script.onerror = function () { rejeter(new Error("Chargement impossible")); };
          document.head.appendChild(script);
        });
      });
  }

  /* ============================================================
     3. Mini-moteur de QCM (mode entraînement)
        Utilisé par les onglets Culture AF et Anglais.
     ============================================================ */

  function creerQcm(zone, quizId, categorie, questions) {
    var ordre = melanger(questions);
    var index = 0;
    var score = 0;
    var LETTRES = ["A", "B", "C", "D"];

    function rendreQuestion() {
      var q = ordre[index];
      var html =
        '<div class="quiz-etat"><span>Question ' + (index + 1) + " / " + ordre.length +
        '</span><span>Score : ' + score + "</span></div>" +
        '<p class="question-texte">' + echapper(q.question) + "</p>" +
        '<div class="reponses">';
      q.choix.forEach(function (choix, i) {
        html += '<button type="button" class="reponse" data-i="' + i + '">' +
          '<span class="lettre">' + LETTRES[i] + "</span><span>" + echapper(choix) +
          "</span></button>";
      });
      html += "</div>" +
        '<div class="explication masque"></div>' +
        '<div class="groupe-boutons">' +
        '<button type="button" class="btn btn-or masque btn-suite">Question suivante →</button>' +
        "</div>";
      zone.innerHTML = html;

      zone.querySelectorAll(".reponse").forEach(function (bouton) {
        bouton.addEventListener("click", function () {
          repondre(Number(bouton.dataset.i));
        });
      });
    }

    function repondre(choixDonne) {
      var q = ordre[index];
      var juste = choixDonne === q.reponse;
      if (juste) score++;

      // Sauvegarde de la progression (même mécanique que le quiz BIA)
      AeroProgress.enregistrerReponse(quizId, categorie, q.id, juste);

      zone.querySelectorAll(".reponse").forEach(function (bouton, i) {
        bouton.disabled = true;
        if (i === q.reponse) bouton.classList.add("juste");
        else if (i === choixDonne) bouton.classList.add("fausse");
        else bouton.classList.add("estompee");
      });

      var encart = zone.querySelector(".explication");
      encart.innerHTML =
        '<span class="verdict ' + (juste ? "ok" : "ko") + '">' +
        (juste ? "Bonne réponse !" : "Raté…") + "</span><p>" +
        echapper(q.explication) + "</p>";
      encart.classList.remove("masque");

      var btnSuite = zone.querySelector(".btn-suite");
      btnSuite.textContent = index + 1 < ordre.length ? "Question suivante →" : "Voir mon score";
      btnSuite.classList.remove("masque");
      btnSuite.addEventListener("click", function () {
        index++;
        if (index < ordre.length) rendreQuestion();
        else rendreFin();
      });
    }

    function rendreFin() {
      var pct = Math.round((score / ordre.length) * 100);
      var commentaire;
      if (pct >= 80) commentaire = "Excellent — tu es prêt·e pour cette épreuve !";
      else if (pct >= 60) commentaire = "Bien ! Encore quelques révisions et ce sera solide.";
      else commentaire = "Continue à t'entraîner : la régularité paie.";

      zone.innerHTML =
        '<div class="note-finale"><span class="note">' + score + " / " + ordre.length + "</span></div>" +
        '<p style="text-align:center;color:var(--texte-2)">' + commentaire + "</p>" +
        '<div class="groupe-boutons">' +
        '<button type="button" class="btn btn-or btn-rejouer">Rejouer ↻</button></div>';
      zone.querySelector(".btn-rejouer").addEventListener("click", function () {
        ordre = melanger(questions);
        index = 0;
        score = 0;
        rendreQuestion();
      });
    }

    rendreQuestion();
  }

  /* Branche un onglet QCM sur sa banque de questions (chargement paresseux) */
  function initQcm(idBouton, idZone, quizId, categorie) {
    var zone = $(idZone);
    var bouton = $(idBouton);
    if (!zone || !bouton) return;
    bouton.addEventListener("click", function () {
      bouton.disabled = true;
      bouton.textContent = "Chargement…";
      chargerBanque(quizId)
        .then(function (banque) {
          var cat = banque.categories.filter(function (c) {
            return c.categorie === categorie;
          })[0];
          bouton.parentElement.classList.add("masque");
          creerQcm(zone, quizId, categorie, cat.questions);
        })
        .catch(function () {
          bouton.disabled = false;
          bouton.textContent = "Réessayer";
          zone.innerHTML = '<p class="texte-vide">Impossible de charger les questions. ' +
            "Vérifie ta connexion puis réessaie.</p>";
        });
    });
  }

  initQcm("btn-culture", "zone-culture", "airfrance", "airfrance");
  initQcm("btn-anglais", "zone-anglais", "psy0", "anglais-psy0");

  /* ============================================================
     4. Calcul mental chronométré (type PSY0)
        10 questions générées aléatoirement, 20 s chacune.
     ============================================================ */

  var CALCUL_NB_QUESTIONS = 10;
  var CALCUL_TEMPS_SECONDES = 20;

  /* --- Générateurs : chaque question = { enonce, reponse, unite } --- */

  function genVitesseTempsDistance() {
    var v = choisir([120, 180, 240, 300, 360, 420, 480]);   // km/h
    var t = choisir([10, 15, 20, 30, 45, 60, 90]);          // min
    var d = v * t / 60;                                     // km (entier garanti)
    var variante = entier(0, 2);
    if (variante === 0) {
      return { enonce: "Un avion vole à " + v + " km/h. Quelle distance parcourt-il en " + t + " min ?", reponse: d, unite: "km" };
    }
    if (variante === 1) {
      return { enonce: "Un avion vole à " + v + " km/h. Combien de temps pour parcourir " + d + " km ?", reponse: t, unite: "min" };
    }
    return { enonce: "Un avion parcourt " + d + " km en " + t + " min. Quelle est sa vitesse ?", reponse: v, unite: "km/h" };
  }

  function genRegleDeTrois() {
    var c, d;
    do {                                                    // litres entiers uniquement
      c = choisir([5, 6, 8, 10, 12, 15]);                   // L / 100 km
      d = choisir([150, 200, 250, 300, 400, 500]);          // km
    } while ((c * d) % 100 !== 0);
    return {
      enonce: "Un avion consomme " + c + " L aux 100 km. Combien consomme-t-il sur " + d + " km ?",
      reponse: c * d / 100,
      unite: "L"
    };
  }

  function genConversion() {
    var variante = entier(0, 3);
    if (variante === 0) {
      var ft = entier(2, 12) * 1000;
      return { enonce: ft + " ft ≈ combien de mètres ? (règle : 1 000 ft ≈ 300 m)", reponse: ft * 0.3, unite: "m" };
    }
    if (variante === 1) {
      var m = choisir([600, 900, 1200, 1500, 3000, 4500]);
      return { enonce: m + " m ≈ combien de pieds ? (règle : 300 m ≈ 1 000 ft)", reponse: m / 0.3, unite: "ft" };
    }
    if (variante === 2) {
      var v = choisir([36, 72, 90, 108, 144, 180, 252]);
      return { enonce: v + " km/h = combien de m/s ? (rappel : diviser par 3,6)", reponse: v / 3.6, unite: "m/s" };
    }
    var h = entier(1, 3);
    var mn = choisir([15, 20, 30, 40, 45]);
    return { enonce: h + " h " + mn + " min = combien de minutes ?", reponse: h * 60 + mn, unite: "min" };
  }

  function genererCalcul() {
    var tirage = entier(0, 2);
    if (tirage === 0) return genVitesseTempsDistance();
    if (tirage === 1) return genRegleDeTrois();
    return genConversion();
  }

  /* --- Déroulé de la série chronométrée --- */

  var calcul = {
    index: 0, score: 0, question: null,
    minuteur: null, finTemps: 0
  };

  function calculDemarrer() {
    calcul.index = 0;
    calcul.score = 0;
    $("calcul-accueil").classList.add("masque");
    $("calcul-jeu").classList.remove("masque");
    $("calcul-fin").classList.add("masque");
    calculQuestionSuivante();
  }

  function calculQuestionSuivante() {
    calcul.question = genererCalcul();
    calcul.index++;

    $("calcul-compteur").textContent = "Question " + calcul.index + " / " + CALCUL_NB_QUESTIONS;
    $("calcul-score").textContent = "Score : " + calcul.score;
    $("calcul-enonce").textContent = calcul.question.enonce;
    $("calcul-unite").textContent = "Réponse en " + calcul.question.unite;
    $("calcul-verdict").classList.add("masque");
    $("btn-calcul-suivant").classList.add("masque");
    $("btn-calcul-valider").classList.remove("masque");

    var champ = $("calcul-reponse");
    champ.value = "";
    champ.disabled = false;
    champ.focus();

    // Compte à rebours de la question
    calcul.finTemps = Date.now() + CALCUL_TEMPS_SECONDES * 1000;
    var barre = $("calcul-restant");
    barre.style.width = "100%";
    barre.classList.remove("urgent");
    clearInterval(calcul.minuteur);
    calcul.minuteur = setInterval(function () {
      var restant = calcul.finTemps - Date.now();
      var pct = Math.max(0, restant / (CALCUL_TEMPS_SECONDES * 1000)) * 100;
      barre.style.width = pct + "%";
      barre.classList.toggle("urgent", restant < 5000);
      if (restant <= 0) calculCorriger(null);               // temps écoulé
    }, 100);
  }

  function calculCorriger(valeurDonnee) {
    clearInterval(calcul.minuteur);
    $("calcul-reponse").disabled = true;
    $("btn-calcul-valider").classList.add("masque");

    var attendue = calcul.question.reponse;
    var juste = valeurDonnee !== null && Math.abs(valeurDonnee - attendue) < 0.01;
    if (juste) calcul.score++;

    var verdict = $("calcul-verdict");
    var attendueTexte = (Math.round(attendue * 100) / 100) + " " + calcul.question.unite;
    if (juste) {
      verdict.innerHTML = '<span class="verdict ok">Bonne réponse !</span>';
    } else if (valeurDonnee === null) {
      verdict.innerHTML = '<span class="verdict ko">Temps écoulé…</span><p>La réponse était <strong>' +
        attendueTexte + "</strong>.</p>";
    } else {
      verdict.innerHTML = '<span class="verdict ko">Raté…</span><p>La réponse était <strong>' +
        attendueTexte + "</strong>.</p>";
    }
    verdict.classList.remove("masque");

    var btnSuivant = $("btn-calcul-suivant");
    btnSuivant.textContent = calcul.index < CALCUL_NB_QUESTIONS ? "Question suivante →" : "Voir mon score";
    btnSuivant.classList.remove("masque");
    btnSuivant.focus();
  }

  function calculValider() {
    var brut = $("calcul-reponse").value.replace(",", ".").trim();
    if (brut === "") return;                                // rien saisi : on laisse le chrono courir
    var valeur = Number(brut);
    if (isNaN(valeur)) return;
    calculCorriger(valeur);
  }

  function calculFin() {
    $("calcul-jeu").classList.add("masque");
    $("calcul-fin").classList.remove("masque");
    var pct = calcul.score / CALCUL_NB_QUESTIONS;
    var commentaire;
    if (pct >= 0.8) commentaire = "Réflexes affûtés — exactement ce qu'il faut le jour J.";
    else if (pct >= 0.5) commentaire = "Bonne base ! Refais des séries pour gagner en vitesse.";
    else commentaire = "Le calcul mental se muscle : une série par jour et tu verras vite la différence.";
    $("calcul-note").innerHTML = '<span class="note">' + calcul.score + " / " + CALCUL_NB_QUESTIONS + "</span>";
    $("calcul-commentaire").textContent = commentaire;
  }

  if ($("btn-calcul-demarrer")) {
    $("btn-calcul-demarrer").addEventListener("click", calculDemarrer);
    $("btn-calcul-rejouer").addEventListener("click", calculDemarrer);
    $("btn-calcul-valider").addEventListener("click", calculValider);
    $("calcul-reponse").addEventListener("keydown", function (evenement) {
      if (evenement.key === "Enter") calculValider();
    });
    $("btn-calcul-suivant").addEventListener("click", function () {
      if (calcul.index < CALCUL_NB_QUESTIONS) calculQuestionSuivante();
      else calculFin();
    });
  }

  /* ============================================================
     5. Suites logiques
        10 questions générées, QCM à 4 propositions.
     ============================================================ */

  var SUITES_NB_QUESTIONS = 10;

  /* Chaque générateur renvoie { termes: [..5 termes], suivant, regle } */

  function genSuiteArithmetique() {
    var depart = entier(2, 20);
    var raison = choisir([3, 4, 6, 7, 8, 9, 11, 12, -3, -4, -6]);
    if (raison < 0) depart = entier(40, 80);                // éviter les négatifs trop tôt
    var termes = [depart], i;
    for (i = 1; i < 5; i++) termes.push(termes[i - 1] + raison);
    return {
      termes: termes,
      suivant: termes[4] + raison,
      regle: "Suite arithmétique : on ajoute " + (raison > 0 ? "+" : "") + raison + " à chaque terme."
    };
  }

  function genSuiteGeometrique() {
    var depart = entier(2, 5);
    var q = choisir([2, 3]);
    var termes = [depart], i;
    for (i = 1; i < 5; i++) termes.push(termes[i - 1] * q);
    return {
      termes: termes,
      suivant: termes[4] * q,
      regle: "Suite géométrique : chaque terme est multiplié par " + q + "."
    };
  }

  function genSuiteAlternee() {
    var depart = entier(10, 30);
    var plus = entier(5, 9);
    var moins = entier(1, 3);
    var termes = [depart], i;
    for (i = 1; i < 5; i++) {
      termes.push(termes[i - 1] + (i % 2 === 1 ? plus : -moins));
    }
    var suivant = termes[4] + (5 % 2 === 1 ? plus : -moins);
    return {
      termes: termes,
      suivant: suivant,
      regle: "Alternance : +" + plus + " puis −" + moins + ", en boucle."
    };
  }

  function genSuiteCarres() {
    var n0 = entier(1, 6);
    var termes = [], i;
    for (i = 0; i < 5; i++) termes.push((n0 + i) * (n0 + i));
    return {
      termes: termes,
      suivant: (n0 + 5) * (n0 + 5),
      regle: "Ce sont les carrés des entiers : " + n0 + "², " + (n0 + 1) + "², " + (n0 + 2) + "²…"
    };
  }

  function genSuiteFibonacci() {
    var a = entier(1, 4), b = entier(2, 6);
    var termes = [a, b], i;
    for (i = 2; i < 5; i++) termes.push(termes[i - 1] + termes[i - 2]);
    return {
      termes: termes,
      suivant: termes[4] + termes[3],
      regle: "Chaque terme est la somme des deux précédents (type Fibonacci)."
    };
  }

  function genererSuite() {
    var generateurs = [genSuiteArithmetique, genSuiteGeometrique, genSuiteAlternee,
                       genSuiteCarres, genSuiteFibonacci];
    return choisir(generateurs)();
  }

  /* Fabrique 4 propositions plausibles (la bonne + 3 leurres distincts) */
  function propositionsSuite(s) {
    var ecartTermes = Math.max(2, Math.abs(s.termes[4] - s.termes[3]));
    var propositions = [s.suivant];
    var candidats = [
      s.suivant + ecartTermes, s.suivant - ecartTermes,
      s.suivant + 1, s.suivant - 1,
      s.suivant + 2, s.suivant + ecartTermes + 2,
      s.termes[4] + s.termes[2]
    ];
    var i;
    for (i = 0; i < candidats.length && propositions.length < 4; i++) {
      if (propositions.indexOf(candidats[i]) === -1) propositions.push(candidats[i]);
    }
    return melanger(propositions);
  }

  var suites = { index: 0, score: 0 };

  function suitesDemarrer() {
    suites.index = 0;
    suites.score = 0;
    $("suites-accueil").classList.add("masque");
    $("suites-fin").classList.add("masque");
    $("suites-jeu").classList.remove("masque");
    suitesQuestionSuivante();
  }

  function suitesQuestionSuivante() {
    var s = genererSuite();
    var propositions = propositionsSuite(s);
    suites.index++;

    var zone = $("suites-jeu");
    var html =
      '<div class="quiz-etat"><span>Suite ' + suites.index + " / " + SUITES_NB_QUESTIONS +
      '</span><span>Score : ' + suites.score + "</span></div>" +
      '<p class="question-texte" style="letter-spacing:0.06em">' +
      s.termes.join("&nbsp;&nbsp;·&nbsp;&nbsp;") + "&nbsp;&nbsp;·&nbsp;&nbsp;<strong>?</strong></p>" +
      '<div class="reponses">';
    propositions.forEach(function (p, i) {
      html += '<button type="button" class="reponse" data-v="' + p + '">' +
        '<span class="lettre">' + ["A", "B", "C", "D"][i] + "</span><span>" + p + "</span></button>";
    });
    html += "</div>" +
      '<div class="explication masque"></div>' +
      '<div class="groupe-boutons"><button type="button" class="btn btn-or masque btn-suite"></button></div>';
    zone.innerHTML = html;

    zone.querySelectorAll(".reponse").forEach(function (bouton) {
      bouton.addEventListener("click", function () {
        var valeur = Number(bouton.dataset.v);
        var juste = valeur === s.suivant;
        if (juste) suites.score++;

        zone.querySelectorAll(".reponse").forEach(function (b) {
          b.disabled = true;
          if (Number(b.dataset.v) === s.suivant) b.classList.add("juste");
          else if (b === bouton) b.classList.add("fausse");
          else b.classList.add("estompee");
        });

        var encart = zone.querySelector(".explication");
        encart.innerHTML = '<span class="verdict ' + (juste ? "ok" : "ko") + '">' +
          (juste ? "Bonne réponse !" : "Raté…") + "</span><p>" + echapper(s.regle) + "</p>";
        encart.classList.remove("masque");

        var btnSuite = zone.querySelector(".btn-suite");
        btnSuite.textContent = suites.index < SUITES_NB_QUESTIONS ? "Suite suivante →" : "Voir mon score";
        btnSuite.classList.remove("masque");
        btnSuite.addEventListener("click", function () {
          if (suites.index < SUITES_NB_QUESTIONS) suitesQuestionSuivante();
          else suitesFin();
        });
      });
    });
  }

  function suitesFin() {
    $("suites-jeu").classList.add("masque");
    $("suites-fin").classList.remove("masque");
    $("suites-note").innerHTML = '<span class="note">' + suites.score + " / " + SUITES_NB_QUESTIONS + "</span>";
    var pct = suites.score / SUITES_NB_QUESTIONS;
    $("suites-commentaire").textContent =
      pct >= 0.8 ? "Très bel œil logique — continue comme ça !" :
      pct >= 0.5 ? "Pas mal ! Repère d'abord le type de suite (écart constant ? multiplication ?)." :
      "Astuce : calcule les écarts entre termes successifs, la règle apparaît presque toujours.";
  }

  if ($("btn-suites-demarrer")) {
    $("btn-suites-demarrer").addEventListener("click", suitesDemarrer);
    $("btn-suites-rejouer").addEventListener("click", suitesDemarrer);
  }
})();
