/* ============================================================
   AeroTrainer — quiz.js
   Moteur de quiz générique (QCM à 4 choix, format BIA).
   Trois modes :
   - "entrainement" : feedback immédiat + explication après chaque question
   - "examen"       : 20 questions au hasard, chronomètre, note /20,
                      correction complète à la fin
   - "erreurs"      : repropose uniquement les questions déjà ratées
   Dépend de js/progress.js (AeroProgress) pour la sauvegarde localStorage.
   ============================================================ */

(function () {
  "use strict";

  var QUIZ_ID = "bia";
  var NB_QUESTIONS_EXAMEN = 20;

  /* ---------- État de la partie en cours ---------- */
  var banque = null;          // données chargées : { categories: [...] }
  var etat = {
    mode: "entrainement",     // "entrainement" | "examen" | "erreurs"
    categorie: "toutes",      // slug de catégorie ou "toutes"
    questions: [],            // questions de la session (mélangées)
    index: 0,                 // question courante
    bonnesReponses: 0,
    reponsesDonnees: [],      // [{question, choixDonne, juste}] pour la correction
    debut: 0,                 // timestamp de départ (chrono examen)
    chronoTimer: null
  };

  /* ---------- Raccourcis DOM ---------- */
  function $(id) { return document.getElementById(id); }

  var ecrans = {};            // config, question, resultats — remplis au démarrage

  /* ============================================================
     Chargement des questions
     1) fetch du JSON (fonctionne via http:// et sur GitHub Pages)
     2) en cas d'échec (ouverture directe en file://), injection du
        fichier jumeau data/questions-bia.js qui définit une globale.
     ============================================================ */

  function chargerQuestions() {
    return fetch("data/questions-" + QUIZ_ID + ".json")
      .then(function (reponse) {
        if (!reponse.ok) throw new Error("HTTP " + reponse.status);
        return reponse.json();
      })
      .catch(function () {
        return new Promise(function (resoudre, rejeter) {
          if (window.AERO_QUESTIONS && window.AERO_QUESTIONS[QUIZ_ID]) {
            return resoudre(window.AERO_QUESTIONS[QUIZ_ID]);
          }
          var script = document.createElement("script");
          script.src = "data/questions-" + QUIZ_ID + ".js";
          script.onload = function () {
            if (window.AERO_QUESTIONS && window.AERO_QUESTIONS[QUIZ_ID]) {
              resoudre(window.AERO_QUESTIONS[QUIZ_ID]);
            } else {
              rejeter(new Error("Données introuvables"));
            }
          };
          script.onerror = function () { rejeter(new Error("Chargement impossible")); };
          document.head.appendChild(script);
        });
      });
  }

  /* ---------- Utilitaires ---------- */

  /** Mélange un tableau (copie) — algorithme de Fisher-Yates. */
  function melanger(tableau) {
    var copie = tableau.slice();
    for (var i = copie.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copie[i];
      copie[i] = copie[j];
      copie[j] = tmp;
    }
    return copie;
  }

  /** Toutes les questions, chacune enrichie de sa catégorie. */
  function toutesLesQuestions() {
    var liste = [];
    banque.categories.forEach(function (cat) {
      cat.questions.forEach(function (q) {
        liste.push(Object.assign({ categorie: cat.categorie }, q));
      });
    });
    return liste;
  }

  /** Formate des secondes en "mm:ss". */
  function formatDuree(secondes) {
    var m = Math.floor(secondes / 60);
    var s = secondes % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  /** Échappe le HTML (les textes viennent du JSON, prudence par principe). */
  function echapper(texte) {
    var div = document.createElement("div");
    div.textContent = texte;
    return div.innerHTML;
  }

  /* ============================================================
     Écran de configuration
     ============================================================ */

  function afficherEcran(nom) {
    Object.keys(ecrans).forEach(function (cle) {
      ecrans[cle].classList.toggle("masque", cle !== nom);
    });
  }

  function initConfiguration() {
    // --- Puces de catégories ---
    var conteneurCategories = $("choix-categories");
    var slugs = ["toutes"].concat(banque.categories.map(function (c) { return c.categorie; }));
    conteneurCategories.innerHTML = "";
    slugs.forEach(function (slug) {
      var bouton = document.createElement("button");
      bouton.type = "button";
      bouton.className = "puce" + (slug === etat.categorie ? " selectionnee" : "");
      bouton.textContent = slug === "toutes" ? "Toutes les catégories" : AeroProgress.libelle(slug);
      bouton.dataset.categorie = slug;
      bouton.addEventListener("click", function () {
        etat.categorie = slug;
        conteneurCategories.querySelectorAll(".puce").forEach(function (p) {
          p.classList.toggle("selectionnee", p.dataset.categorie === slug);
        });
      });
      conteneurCategories.appendChild(bouton);
    });

    // --- Puces de mode ---
    var conteneurModes = $("choix-modes");
    conteneurModes.querySelectorAll(".puce").forEach(function (p) {
      p.addEventListener("click", function () {
        etat.mode = p.dataset.mode;
        conteneurModes.querySelectorAll(".puce").forEach(function (autre) {
          autre.classList.toggle("selectionnee", autre === p);
        });
      });
    });

    // --- Compteur d'erreurs à revoir ---
    majCompteurErreurs();

    // --- Boutons ---
    $("btn-demarrer").addEventListener("click", demarrerSession);

    // --- Scores par catégorie ---
    AeroProgress.afficherResume($("panneau-scores"));
  }

  function majCompteurErreurs() {
    var nb = AeroProgress.erreurs(QUIZ_ID).length;
    var puceErreurs = document.querySelector('[data-mode="erreurs"]');
    puceErreurs.textContent = "Revoir mes erreurs (" + nb + ")";
    puceErreurs.disabled = nb === 0;
    puceErreurs.style.opacity = nb === 0 ? "0.45" : "";
  }

  /* ============================================================
     Déroulement d'une session
     ============================================================ */

  function demarrerSession() {
    var candidates;

    if (etat.mode === "erreurs") {
      // Questions déjà ratées, toutes catégories confondues
      var ids = AeroProgress.erreurs(QUIZ_ID);
      candidates = toutesLesQuestions().filter(function (q) {
        return ids.indexOf(q.id) !== -1;
      });
      if (!candidates.length) {
        alert("Aucune erreur à revoir : bravo !");
        return;
      }
    } else if (etat.categorie === "toutes") {
      candidates = toutesLesQuestions();
    } else {
      var cat = banque.categories.filter(function (c) {
        return c.categorie === etat.categorie;
      })[0];
      candidates = cat.questions.map(function (q) {
        return Object.assign({ categorie: cat.categorie }, q);
      });
    }

    etat.questions = melanger(candidates);
    if (etat.mode === "examen") {
      etat.questions = etat.questions.slice(0, NB_QUESTIONS_EXAMEN);
    }

    etat.index = 0;
    etat.bonnesReponses = 0;
    etat.reponsesDonnees = [];
    etat.debut = Date.now();

    // Chronomètre affiché uniquement en mode examen
    var chrono = $("chrono");
    if (etat.mode === "examen") {
      chrono.classList.remove("masque");
      chrono.textContent = "00:00";
      etat.chronoTimer = setInterval(function () {
        chrono.textContent = formatDuree(Math.floor((Date.now() - etat.debut) / 1000));
      }, 1000);
    } else {
      chrono.classList.add("masque");
    }

    afficherEcran("question");
    afficherQuestion();
  }

  function afficherQuestion() {
    var q = etat.questions[etat.index];

    $("question-categorie").textContent = AeroProgress.libelle(q.categorie);
    $("question-texte").textContent = q.question;
    $("compteur").textContent = "Question " + (etat.index + 1) + " / " + etat.questions.length;
    $("barre-remplissage").style.width =
      Math.round((etat.index / etat.questions.length) * 100) + "%";

    // Boutons de réponse
    var conteneur = $("reponses");
    conteneur.innerHTML = "";
    var lettres = ["A", "B", "C", "D"];
    q.choix.forEach(function (texte, i) {
      var bouton = document.createElement("button");
      bouton.type = "button";
      bouton.className = "reponse";
      bouton.innerHTML = '<span class="lettre">' + lettres[i] + "</span><span>" +
        echapper(texte) + "</span>";
      bouton.addEventListener("click", function () { validerReponse(i); });
      conteneur.appendChild(bouton);
    });

    $("explication").classList.add("masque");
    $("btn-suivant").classList.add("masque");
  }

  function validerReponse(choixDonne) {
    var q = etat.questions[etat.index];
    var juste = choixDonne === q.reponse;

    if (juste) etat.bonnesReponses++;
    etat.reponsesDonnees.push({ question: q, choixDonne: choixDonne, juste: juste });

    // Sauvegarde de la progression (toujours, quel que soit le mode)
    AeroProgress.enregistrerReponse(QUIZ_ID, q.categorie, q.id, juste);

    // Verrouille les boutons et colore la bonne / mauvaise réponse
    var boutons = $("reponses").querySelectorAll(".reponse");
    boutons.forEach(function (bouton, i) {
      bouton.disabled = true;
      if (i === q.reponse) bouton.classList.add("juste");
      else if (i === choixDonne) bouton.classList.add("fausse");
      else bouton.classList.add("estompee");
    });

    // Mode entraînement / erreurs : explication détaillée immédiate
    if (etat.mode !== "examen") {
      var encart = $("explication");
      encart.innerHTML =
        '<span class="verdict ' + (juste ? "ok" : "ko") + '">' +
        (juste ? "✔ Bonne réponse !" : "✘ Mauvaise réponse") + "</span>" +
        "<p>" + echapper(q.explication) + "</p>";
      encart.classList.remove("masque");
    }

    var dernier = etat.index === etat.questions.length - 1;
    var btnSuivant = $("btn-suivant");
    btnSuivant.textContent = dernier ? "Voir les résultats" : "Question suivante →";
    btnSuivant.classList.remove("masque");
  }

  function questionSuivante() {
    if (etat.index < etat.questions.length - 1) {
      etat.index++;
      afficherQuestion();
    } else {
      terminerSession();
    }
  }

  /* ============================================================
     Écran de résultats
     ============================================================ */

  function terminerSession() {
    var dureeSecondes = Math.floor((Date.now() - etat.debut) / 1000);
    if (etat.chronoTimer) {
      clearInterval(etat.chronoTimer);
      etat.chronoTimer = null;
    }

    var total = etat.questions.length;
    var note = etat.bonnesReponses;

    // --- Bloc note finale ---
    var blocNote = $("note-finale");
    if (etat.mode === "examen") {
      AeroProgress.enregistrerExamen(QUIZ_ID, note, total, dureeSecondes);
      blocNote.innerHTML =
        '<div class="note">' + note + "/" + total + "</div>" +
        '<p class="detail">Examen blanc terminé en ' + formatDuree(dureeSecondes) +
        " — " + appreciation(note, total) + "</p>";
    } else {
      blocNote.innerHTML =
        '<div class="note">' + note + "/" + total + "</div>" +
        '<p class="detail">' + appreciation(note, total) + "</p>";
    }

    // --- Correction complète ---
    var correction = $("correction");
    correction.innerHTML = "<h3>Correction détaillée</h3>";
    etat.reponsesDonnees.forEach(function (r, i) {
      var q = r.question;
      var item = document.createElement("div");
      item.className = "correction-item";
      var html = '<p class="q">' + (i + 1) + ". " + echapper(q.question) + "</p>";
      if (r.juste) {
        html += '<p><span class="statut-ok">✔ Juste</span> — ' +
          echapper(q.choix[q.reponse]) + "</p>";
      } else {
        html += '<p><span class="statut-ko">✘ Ta réponse :</span> ' +
          echapper(q.choix[r.choixDonne]) + "<br>" +
          '<span class="bonne">Bonne réponse : ' + echapper(q.choix[q.reponse]) + "</span></p>";
      }
      html += '<p class="expl">' + echapper(q.explication) + "</p>";
      item.innerHTML = html;
      correction.appendChild(item);
    });

    afficherEcran("resultats");
  }

  /** Petit commentaire pédagogique selon le pourcentage de réussite. */
  function appreciation(note, total) {
    var pct = (note / total) * 100;
    if (pct >= 90) return "Excellent, niveau BIA largement acquis ✈";
    if (pct >= 70) return "Très bien, continue comme ça !";
    if (pct >= 50) return "Pas mal — revois tes erreurs pour progresser.";
    return "Courage : refais la catégorie en mode entraînement.";
  }

  function retourConfiguration() {
    majCompteurErreurs();
    AeroProgress.afficherResume($("panneau-scores"));
    afficherEcran("config");
  }

  /* ============================================================
     Démarrage
     ============================================================ */

  document.addEventListener("DOMContentLoaded", function () {
    ecrans = {
      config: $("ecran-config"),
      question: $("ecran-question"),
      resultats: $("ecran-resultats")
    };

    $("btn-suivant").addEventListener("click", questionSuivante);
    $("btn-rejouer").addEventListener("click", retourConfiguration);
    $("btn-abandonner").addEventListener("click", function () {
      if (etat.chronoTimer) { clearInterval(etat.chronoTimer); etat.chronoTimer = null; }
      retourConfiguration();
    });

    chargerQuestions()
      .then(function (donnees) {
        banque = donnees;
        $("ecran-chargement").classList.add("masque");
        initConfiguration();
        afficherEcran("config");
      })
      .catch(function () {
        $("ecran-chargement").innerHTML =
          '<p class="texte-vide">Impossible de charger les questions. ' +
          "Vérifie que le dossier <code>data/</code> est bien présent.</p>";
      });
  });
})();
