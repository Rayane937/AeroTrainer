/* ============================================================
   AeroTrainer — progress.js
   Sauvegarde et lecture de la progression via localStorage.
   Aucune dépendance : exposé en global sous `AeroProgress`.
   Structure stockée (clé "aerotrainer-progress-v1") :
   {
     "quiz": {
       "bia": {
         "categories": { "aerodynamique": { "vues": 12, "justes": 9 }, ... },
         "erreurs": ["aero-003", "meteo-007"],   // ids des questions ratées, à revoir
         "examens": [{ "date": "...", "note": 14, "total": 20, "duree": 512 }]
       }
     }
   }
   ============================================================ */

var AeroProgress = (function () {
  "use strict";

  var CLE = "aerotrainer-progress-v1";

  /* Libellés lisibles des catégories (partagés par tout le site) */
  var LIBELLES = {
    aerodynamique: "Aérodynamique et mécanique du vol",
    aeronefs: "Connaissance des aéronefs",
    meteo: "Météorologie",
    navigation: "Navigation, réglementation, sécurité",
    histoire: "Histoire de l'aéronautique et de l'espace",
    anglais: "Anglais aéronautique"
  };

  /* ---------- Lecture / écriture bas niveau ---------- */

  function lire() {
    try {
      var brut = localStorage.getItem(CLE);
      return brut ? JSON.parse(brut) : {};
    } catch (e) {
      // localStorage indisponible (navigation privée stricte…) : on repart de zéro
      return {};
    }
  }

  function ecrire(donnees) {
    try {
      localStorage.setItem(CLE, JSON.stringify(donnees));
    } catch (e) {
      /* silencieux : le site reste utilisable sans sauvegarde */
    }
  }

  /* Garantit l'existence de la branche d'un quiz (ex : "bia") */
  function brancheQuiz(donnees, quizId) {
    donnees.quiz = donnees.quiz || {};
    donnees.quiz[quizId] = donnees.quiz[quizId] || {
      categories: {},
      erreurs: [],
      examens: []
    };
    return donnees.quiz[quizId];
  }

  /* ---------- API publique ---------- */

  /**
   * Enregistre le résultat d'une réponse.
   * @param {string} quizId      ex : "bia"
   * @param {string} categorie   ex : "aerodynamique"
   * @param {string} questionId  ex : "aero-001"
   * @param {boolean} juste      la réponse était-elle correcte ?
   */
  function enregistrerReponse(quizId, categorie, questionId, juste) {
    var donnees = lire();
    var quiz = brancheQuiz(donnees, quizId);

    quiz.categories[categorie] = quiz.categories[categorie] || { vues: 0, justes: 0 };
    quiz.categories[categorie].vues += 1;
    if (juste) quiz.categories[categorie].justes += 1;

    var index = quiz.erreurs.indexOf(questionId);
    if (juste) {
      // Bonne réponse : la question sort de la liste "à revoir"
      if (index !== -1) quiz.erreurs.splice(index, 1);
    } else {
      // Mauvaise réponse : on la marque pour le mode "revoir mes erreurs"
      if (index === -1) quiz.erreurs.push(questionId);
    }

    ecrire(donnees);
  }

  /** Enregistre le résultat d'un examen blanc. */
  function enregistrerExamen(quizId, note, total, dureeSecondes) {
    var donnees = lire();
    var quiz = brancheQuiz(donnees, quizId);
    quiz.examens.push({
      date: new Date().toISOString(),
      note: note,
      total: total,
      duree: dureeSecondes
    });
    ecrire(donnees);
  }

  /** Statistiques par catégorie pour un quiz : { categorie: {vues, justes} } */
  function statsCategories(quizId) {
    var donnees = lire();
    return (donnees.quiz && donnees.quiz[quizId] && donnees.quiz[quizId].categories) || {};
  }

  /** Liste des ids de questions ratées (mode "revoir mes erreurs"). */
  function erreurs(quizId) {
    var donnees = lire();
    return (donnees.quiz && donnees.quiz[quizId] && donnees.quiz[quizId].erreurs) || [];
  }

  /** Historique des examens (le plus récent en dernier). */
  function examens(quizId) {
    var donnees = lire();
    return (donnees.quiz && donnees.quiz[quizId] && donnees.quiz[quizId].examens) || [];
  }

  /** Meilleure note d'examen, ou null si aucun examen passé. */
  function meilleurExamen(quizId) {
    var liste = examens(quizId);
    if (!liste.length) return null;
    return liste.reduce(function (max, e) { return e.note > max.note ? e : max; });
  }

  /** Efface toute la progression (bouton "réinitialiser"). */
  function reinitialiser() {
    try { localStorage.removeItem(CLE); } catch (e) { /* ignore */ }
  }

  /** Libellé lisible d'une catégorie ("aerodynamique" → "Aérodynamique…"). */
  function libelle(categorie) {
    return LIBELLES[categorie] || categorie;
  }

  /* ---------- Rendu : résumé de progression (accueil + page quiz) ---------- */

  /**
   * Remplit `conteneur` avec les barres de score par catégorie du quiz BIA.
   * Ne fait rien de plus si aucune donnée (laisse le message par défaut).
   */
  function afficherResume(conteneur) {
    if (!conteneur) return;
    var stats = statsCategories("bia");
    var categories = Object.keys(LIBELLES).filter(function (c) {
      return stats[c] && stats[c].vues > 0;
    });

    if (!categories.length) return; // rien à afficher : message par défaut conservé

    var html = "";
    var totalVues = 0;
    var totalJustes = 0;

    categories.forEach(function (c) {
      var s = stats[c];
      totalVues += s.vues;
      totalJustes += s.justes;
      var pct = Math.round((s.justes / s.vues) * 100);
      html += '<div class="ligne-progression">' +
        '<span class="etiquette">' + libelle(c) + "</span>" +
        '<span class="barre"><span class="remplissage" style="width:' + pct + '%"></span></span>' +
        '<span class="valeur">' + pct + "&nbsp;%</span>" +
        "</div>";
    });

    var pctGlobal = totalVues ? Math.round((totalJustes / totalVues) * 100) : 0;
    var enTete = '<p style="margin-bottom:0.8rem">' +
      "Taux de réussite global : <strong>" + pctGlobal + "&nbsp;%</strong> " +
      '<span style="color:var(--texte-2)">(' + totalJustes + " bonnes réponses sur " +
      totalVues + " questions vues)</span></p>";

    var meilleur = meilleurExamen("bia");
    if (meilleur) {
      enTete += '<p style="margin-bottom:0.8rem">Meilleure note en mode examen : ' +
        "<strong>" + meilleur.note + "/" + meilleur.total + "</strong></p>";
    }

    var nbErreurs = erreurs("bia").length;
    var piedListe = nbErreurs
      ? '<p class="note-info" style="margin-top:0.9rem">' + nbErreurs +
        ' question(s) à revoir — mode « Revoir mes erreurs » sur la page <a href="quiz.html">Quiz</a>.</p>'
      : "";

    conteneur.innerHTML = enTete + html + piedListe;
  }

  /* Exposition publique */
  return {
    enregistrerReponse: enregistrerReponse,
    enregistrerExamen: enregistrerExamen,
    statsCategories: statsCategories,
    erreurs: erreurs,
    examens: examens,
    meilleurExamen: meilleurExamen,
    reinitialiser: reinitialiser,
    libelle: libelle,
    afficherResume: afficherResume,
    LIBELLES: LIBELLES
  };
})();
