/* ============================================================
   AeroTrainer — sims/portance.js
   Simulation des 4 forces du vol et de la portance.
   Sliders : vitesse, angle d'incidence, altitude (densité de l'air).
   La portance est calculée avec L = ½ρV²SCz (Cz linéaire en
   fonction de l'incidence jusqu'à l'angle critique ~17°, puis
   chute brutale : décrochage).
   L'avion monte, descend ou décroche selon l'équilibre
   portance / poids. Canvas 2D, aucune dépendance.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Constantes physiques (avion léger type DR400) ---------- */
  var SURFACE_AILE = 14.2;      // m² (surface alaire S)
  var MASSE = 900;              // kg
  var G = 9.81;                 // m/s²
  var POIDS = MASSE * G;        // N (constant)
  var ANGLE_CRITIQUE = 17;      // ° : au-delà, décrochage
  var CZ_PAR_DEGRE = 0.088;     // pente de portance simplifiée
  var CZ_ALPHA_ZERO = 0.25;     // Cz à incidence nulle (profil cambré)

  /* ---------- Récupération du DOM ---------- */
  function $(id) { return document.getElementById(id); }

  var canvas = $("sim-portance");
  if (!canvas) return;                       // page sans cette simulation
  var ctx = canvas.getContext("2d");
  var L = canvas.width, H = canvas.height;   // résolution interne fixe

  var curseurs = {
    vitesse:   $("p-vitesse"),    // km/h
    incidence: $("p-incidence"),  // °
    altitude:  $("p-altitude")    // m
  };

  /* ---------- État de l'animation ---------- */
  var etat = {
    yAvion: H * 0.5,       // position verticale animée de l'avion
    phaseNuages: 0,        // défilement du décor
    phaseHelice: 0,
    tremblement: 0         // amplitude de la vibration de décrochage
  };

  /* ============================================================
     Physique
     ============================================================ */

  /* Masse volumique de l'air selon l'altitude (atmosphère ISA) */
  function rho(altitude) {
    return 1.225 * Math.pow(1 - altitude / 44330, 4.256);
  }

  /* Coefficient de portance : linéaire puis effondrement au décrochage */
  function cz(incidence) {
    var lineaire = CZ_ALPHA_ZERO + CZ_PAR_DEGRE * incidence;
    if (incidence <= ANGLE_CRITIQUE) return lineaire;
    // Au-delà de l'angle critique : perte rapide de portance
    var depassement = incidence - ANGLE_CRITIQUE;
    return Math.max(0.3, lineaire - 0.22 * depassement);
  }

  /* Calcule toutes les grandeurs à partir des curseurs */
  function mesurer() {
    var vitesseKmh = Number(curseurs.vitesse.value);
    var incidence = Number(curseurs.incidence.value);
    var altitude = Number(curseurs.altitude.value);

    var v = vitesseKmh / 3.6;                // m/s
    var densite = rho(altitude);
    var decroche = incidence > ANGLE_CRITIQUE;
    var portance = 0.5 * densite * v * v * SURFACE_AILE * cz(incidence);

    // Traînée (polaire simplifiée Cx = Cx0 + k·Cz²) — la traction l'équilibre
    var cx = 0.028 + 0.05 * cz(incidence) * cz(incidence);
    var trainee = 0.5 * densite * v * v * SURFACE_AILE * cx;

    return {
      vitesseKmh: vitesseKmh,
      incidence: incidence,
      altitude: altitude,
      densite: densite,
      portance: portance,
      trainee: trainee,
      decroche: decroche,
      rapport: portance / POIDS              // >1 : monte, <1 : descend
    };
  }

  /* ============================================================
     Affichage des lectures (valeurs calculées sous le canvas)
     ============================================================ */

  function majLectures(m) {
    $("p-lec-portance").textContent = Math.round(m.portance / 100) / 10 + " kN";
    $("p-lec-poids").textContent = Math.round(POIDS / 100) / 10 + " kN";
    $("p-lec-rho").textContent = m.densite.toFixed(3) + " kg/m³";

    var etatVol, alerte = false;
    if (m.decroche) { etatVol = "DÉCROCHAGE !"; alerte = true; }
    else if (m.rapport > 1.06) etatVol = "Montée";
    else if (m.rapport < 0.94) etatVol = "Descente";
    else etatVol = "Palier";
    $("p-lec-etat").textContent = etatVol;
    $("p-lec-etat").parentElement.classList.toggle("alerte", alerte);

    // Affichage de la valeur courante de chaque curseur
    $("p-vitesse-val").textContent = m.vitesseKmh + " km/h";
    $("p-incidence-val").textContent = m.incidence + "°";
    $("p-altitude-val").textContent = m.altitude + " m";
  }

  /* ============================================================
     Dessin
     ============================================================ */

  /* Flèche de vecteur force, partant de (x, y) vers (x+dx, y+dy) */
  function fleche(x, y, dx, dy, couleur, libelle) {
    var longueur = Math.sqrt(dx * dx + dy * dy);
    if (longueur < 6) return;
    var angle = Math.atan2(dy, dx);

    ctx.strokeStyle = couleur;
    ctx.fillStyle = couleur;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();

    // Pointe
    ctx.beginPath();
    ctx.moveTo(x + dx, y + dy);
    ctx.lineTo(x + dx - 11 * Math.cos(angle - 0.42), y + dy - 11 * Math.sin(angle - 0.42));
    ctx.lineTo(x + dx - 11 * Math.cos(angle + 0.42), y + dy - 11 * Math.sin(angle + 0.42));
    ctx.closePath();
    ctx.fill();

    // Libellé légèrement au-delà de la pointe
    ctx.font = "600 15px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(libelle, x + dx + 26 * Math.cos(angle), y + dy + 26 * Math.sin(angle) + 5);
  }

  /* Silhouette d'avion vue de côté, centrée sur (0,0), nez vers la droite */
  function dessinerAvion(decroche) {
    ctx.save();

    // Vibration en cas de décrochage
    if (etat.tremblement > 0.2) {
      ctx.translate((Math.random() - 0.5) * etat.tremblement,
                    (Math.random() - 0.5) * etat.tremblement);
    }

    ctx.fillStyle = "#dbe7f5";
    ctx.strokeStyle = "#8fa9c9";
    ctx.lineWidth = 1.5;

    // Fuselage
    ctx.beginPath();
    ctx.moveTo(58, 0);                       // nez
    ctx.quadraticCurveTo(58, -10, 34, -11);
    ctx.lineTo(-30, -8);
    ctx.quadraticCurveTo(-52, -6, -58, -20); // base de dérive
    ctx.lineTo(-64, -20);
    ctx.lineTo(-58, 2);
    ctx.quadraticCurveTo(-40, 8, -10, 9);
    ctx.quadraticCurveTo(35, 9, 58, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dérive
    ctx.beginPath();
    ctx.moveTo(-46, -7);
    ctx.lineTo(-58, -34);
    ctx.lineTo(-68, -34);
    ctx.lineTo(-62, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Aile (corde vue de côté)
    ctx.fillStyle = "#e2b857";
    ctx.beginPath();
    ctx.ellipse(4, 2, 26, 5, -0.06, 0, Math.PI * 2);
    ctx.fill();

    // Verrière
    ctx.fillStyle = "#7fc0f0";
    ctx.beginPath();
    ctx.moveTo(14, -10);
    ctx.quadraticCurveTo(26, -22, 40, -10);
    ctx.closePath();
    ctx.fill();

    // Disque d'hélice
    ctx.strokeStyle = "rgba(226, 184, 87, 0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(62, -3, 4, 20, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  function dessiner(m) {
    ctx.clearRect(0, 0, L, H);

    /* --- Décor : nuages qui défilent (vitesse liée au curseur) --- */
    ctx.fillStyle = "rgba(169, 189, 214, 0.10)";
    var i, nx;
    for (i = 0; i < 6; i++) {
      nx = ((i * 210 - etat.phaseNuages) % (L + 200) + L + 200) % (L + 200) - 100;
      var ny = 60 + (i * 97) % (H - 140);
      ctx.beginPath();
      ctx.ellipse(nx, ny, 58, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(nx + 34, ny - 10, 36, 13, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    /* --- Ligne d'horizon de référence (palier) --- */
    ctx.strokeStyle = "rgba(127, 192, 240, 0.18)";
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.5);
    ctx.lineTo(L, H * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    /* --- Avion : position verticale animée + assiette --- */
    var cx0 = L * 0.44;
    var assiette = -m.incidence * (Math.PI / 180) * 0.7;   // cabré = nez haut
    if (m.decroche) assiette = 0.35;                        // abattée nez bas

    ctx.save();
    ctx.translate(cx0, etat.yAvion);
    ctx.rotate(assiette);
    dessinerAvion(m.decroche);
    ctx.restore();

    /* --- Vecteurs de force (échelle : racine carrée pour rester lisible) --- */
    var echelle = function (force) { return Math.min(150, 4.1 * Math.sqrt(force / 100)); };
    var lPort = echelle(m.portance);
    var lPoids = echelle(POIDS);
    var lTrainee = Math.min(110, 6 * Math.sqrt(m.trainee / 100));

    fleche(cx0, etat.yAvion - 26, 0, -lPort, "#e2b857", "Portance");
    fleche(cx0, etat.yAvion + 26, 0, lPoids, "#f2f6fb", "Poids");
    fleche(cx0 + 72, etat.yAvion, lTrainee + 18, 0, "#5ec98a", "Traction");
    fleche(cx0 - 72, etat.yAvion, -(lTrainee + 18), 0, "#e0646c", "Traînée");

    /* --- Alerte décrochage --- */
    if (m.decroche) {
      ctx.fillStyle = "#e0646c";
      ctx.font = "700 30px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("DÉCROCHAGE — incidence > " + ANGLE_CRITIQUE + "°", L / 2, 46);
      ctx.font = "400 15px Inter, sans-serif";
      ctx.fillStyle = "#a9bdd6";
      ctx.fillText("Réduis l'incidence pour recoller l'écoulement sur l'aile.", L / 2, 70);
    }

    /* --- Formule rappelée en bas --- */
    ctx.fillStyle = "rgba(169, 189, 214, 0.75)";
    ctx.font = "italic 15px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("L = ½ ρ V² S Cz", 16, H - 16);
  }

  /* ============================================================
     Boucle d'animation
     ============================================================ */

  function boucle() {
    var m = mesurer();

    // Cible verticale : palier au centre, montée/descente selon L/P
    var cible;
    if (m.decroche) {
      cible = H * 0.82;                                    // l'avion s'enfonce
      etat.tremblement = Math.min(7, etat.tremblement + 0.4);
    } else {
      var excedent = Math.max(-1, Math.min(1, (m.rapport - 1) * 4));
      cible = H * 0.5 - excedent * H * 0.26;
      etat.tremblement = Math.max(0, etat.tremblement - 0.6);
    }
    etat.yAvion += (cible - etat.yAvion) * 0.045;          // lissage

    // Décor : défile d'autant plus vite que l'avion est rapide
    etat.phaseNuages += m.vitesseKmh / 90;

    dessiner(m);
    majLectures(m);
    requestAnimationFrame(boucle);
  }

  /* Démarrage : lecture initiale puis animation continue */
  boucle();
})();
