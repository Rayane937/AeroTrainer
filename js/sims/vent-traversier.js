/* ============================================================
   AeroTrainer — sims/vent-traversier.js
   Simulation du triangle des vitesses : vent traversier et dérive.
   Vue de dessus (nord en haut). Sliders : cap avion, vitesse
   propre, direction et vitesse du vent.
   Affiche : vecteur air (cap/Vp), vecteur vent, vecteur sol
   (route/Vs) — et calcule la dérive ainsi que le cap à prendre
   pour que la route suivie reste égale au cap affiché.
   Canvas 2D, aucune dépendance.
   ============================================================ */

(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }

  var canvas = $("sim-vent");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var L = canvas.width, H = canvas.height;
  var CX = L * 0.5, CY = H * 0.52;          // centre de la rose des caps
  var RAYON = Math.min(L, H) * 0.4;

  var curseurs = {
    cap:   $("v-cap"),        // ° : cap suivi par l'avion (où pointe le nez)
    tas:   $("v-tas"),        // km/h : vitesse propre (air)
    dvent: $("v-dvent"),      // ° : direction D'OÙ vient le vent (convention météo)
    vvent: $("v-vvent")       // km/h : vitesse du vent
  };

  var phasePointilles = 0;    // animation du défilement de la trajectoire sol

  /* ---------- Outils d'angles (0° = nord, sens horaire) ---------- */

  function versRadians(capDegres) { return (capDegres - 90) * Math.PI / 180; }

  function normaliser(deg) { return ((deg % 360) + 360) % 360; }

  /* Vecteur écran (x, y) d'un déplacement de norme n VERS le cap donné */
  function vecteur(capDegres, norme) {
    var a = versRadians(capDegres);
    return { x: Math.cos(a) * norme, y: Math.sin(a) * norme };
  }

  /* ============================================================
     Physique du triangle des vitesses
     ============================================================ */

  function mesurer() {
    var cap = Number(curseurs.cap.value);
    var tas = Number(curseurs.tas.value);
    var dVent = Number(curseurs.dvent.value);   // d'où il vient
    var vVent = Number(curseurs.vvent.value);

    // Le vent SOUFFLE VERS la direction opposée à celle d'où il vient
    var vecAir = vecteur(cap, tas);
    var vecVent = vecteur(dVent + 180, vVent);
    var vecSol = { x: vecAir.x + vecVent.x, y: vecAir.y + vecVent.y };

    var vitesseSol = Math.sqrt(vecSol.x * vecSol.x + vecSol.y * vecSol.y);
    var route = normaliser(Math.atan2(vecSol.y, vecSol.x) * 180 / Math.PI + 90);

    // Dérive : écart entre la route réellement suivie et le cap affiché
    var derive = route - cap;
    if (derive > 180) derive -= 360;
    if (derive < -180) derive += 360;

    /* Cap corrigé : cap à prendre pour que la ROUTE égale le cap affiché.
       Résolution numérique (point fixe) : robuste quel que soit le vent. */
    var capCorrige = null;
    if (vVent < tas) {
      var h = cap, k;
      for (k = 0; k < 25; k++) {
        var va = vecteur(h, tas);
        var vs = { x: va.x + vecVent.x, y: va.y + vecVent.y };
        var r = normaliser(Math.atan2(vs.y, vs.x) * 180 / Math.PI + 90);
        var ecart = cap - r;
        if (ecart > 180) ecart -= 360;
        if (ecart < -180) ecart += 360;
        h = normaliser(h + ecart * 0.8);
        if (Math.abs(ecart) < 0.05) break;
      }
      capCorrige = Math.round(normaliser(h));
    }

    return {
      cap: cap, tas: tas, dVent: dVent, vVent: vVent,
      vecAir: vecAir, vecVent: vecVent, vecSol: vecSol,
      vitesseSol: vitesseSol, route: route, derive: derive,
      capCorrige: capCorrige
    };
  }

  /* ============================================================
     Lectures et curseurs
     ============================================================ */

  function majLectures(m) {
    $("v-lec-sol").textContent = Math.round(m.vitesseSol) + " km/h";
    $("v-lec-route").textContent = Math.round(m.route) + "°";

    var signe = m.derive > 0 ? "+" : "";
    $("v-lec-derive").textContent = signe + Math.round(m.derive) + "°";
    $("v-lec-derive").parentElement.classList.toggle("alerte", Math.abs(m.derive) >= 15);

    $("v-lec-correction").textContent =
      m.capCorrige === null ? "impossible" : m.capCorrige + "°";

    $("v-cap-val").textContent = m.cap + "°";
    $("v-tas-val").textContent = m.tas + " km/h";
    $("v-dvent-val").textContent = m.dVent + "°";
    $("v-vvent-val").textContent = m.vVent + " km/h";
  }

  /* ============================================================
     Dessin
     ============================================================ */

  function fleche(x1, y1, x2, y2, couleur, epaisseur, pointilles) {
    var dx = x2 - x1, dy = y2 - y1;
    if (dx * dx + dy * dy < 25) return;
    var angle = Math.atan2(dy, dx);

    ctx.strokeStyle = couleur;
    ctx.fillStyle = couleur;
    ctx.lineWidth = epaisseur;
    if (pointilles) { ctx.setLineDash([9, 7]); ctx.lineDashOffset = -phasePointilles; }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 12 * Math.cos(angle - 0.4), y2 - 12 * Math.sin(angle - 0.4));
    ctx.lineTo(x2 - 12 * Math.cos(angle + 0.4), y2 - 12 * Math.sin(angle + 0.4));
    ctx.closePath();
    ctx.fill();
  }

  /* Rose des caps : cercle gradué + points cardinaux */
  function dessinerRose() {
    ctx.strokeStyle = "rgba(127, 192, 240, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(CX, CY, RAYON, 0, Math.PI * 2);
    ctx.stroke();

    var d;
    for (d = 0; d < 360; d += 10) {
      var a = versRadians(d);
      var grande = d % 30 === 0;
      var r1 = RAYON - (grande ? 12 : 6);
      ctx.strokeStyle = grande ? "rgba(127, 192, 240, 0.4)" : "rgba(127, 192, 240, 0.18)";
      ctx.lineWidth = grande ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(CX + Math.cos(a) * r1, CY + Math.sin(a) * r1);
      ctx.lineTo(CX + Math.cos(a) * RAYON, CY + Math.sin(a) * RAYON);
      ctx.stroke();
    }

    ctx.font = "700 17px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var cardinaux = [["N", 0], ["E", 90], ["S", 180], ["O", 270]];
    cardinaux.forEach(function (c) {
      var a = versRadians(c[1]);
      ctx.fillStyle = c[1] === 0 ? "#e2b857" : "#a9bdd6";
      ctx.fillText(c[0], CX + Math.cos(a) * (RAYON + 22), CY + Math.sin(a) * (RAYON + 22));
    });
  }

  /* Petit avion vu de dessus, orienté selon le cap */
  function dessinerAvion(cap) {
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(cap * Math.PI / 180);
    ctx.fillStyle = "#f2f6fb";
    ctx.beginPath();
    ctx.moveTo(0, -20);                       // nez (vers le haut avant rotation)
    ctx.quadraticCurveTo(4, -8, 4, -2);
    ctx.lineTo(20, 4);  ctx.lineTo(20, 9);  ctx.lineTo(4, 7);     // aile droite
    ctx.quadraticCurveTo(3, 14, 2, 16);
    ctx.lineTo(8, 20);  ctx.lineTo(8, 23);  ctx.lineTo(0, 21);    // empennage droit
    ctx.lineTo(-8, 23); ctx.lineTo(-8, 20); ctx.lineTo(-2, 16);   // empennage gauche
    ctx.quadraticCurveTo(-3, 14, -4, 7);
    ctx.lineTo(-20, 9); ctx.lineTo(-20, 4); ctx.lineTo(-4, -2);   // aile gauche
    ctx.quadraticCurveTo(-4, -8, 0, -20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function dessiner(m) {
    ctx.clearRect(0, 0, L, H);
    dessinerRose();

    // Échelle : le vecteur air occupe ~70 % du rayon
    var echelle = (RAYON * 0.7) / Math.max(m.tas, 1);

    var ax = m.vecAir.x * echelle, ay = m.vecAir.y * echelle;
    var sx = m.vecSol.x * echelle, sy = m.vecSol.y * echelle;

    // Triangle des vitesses : air (ciel), vent (rouge), sol (or, animé)
    fleche(CX, CY, CX + ax, CY + ay, "#7fc0f0", 3, false);
    fleche(CX + ax, CY + ay, CX + sx, CY + sy, "#e0646c", 3, false);
    fleche(CX, CY, CX + sx, CY + sy, "#e2b857", 4, true);

    dessinerAvion(m.cap);

    /* Légende */
    ctx.font = "600 15px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    var lignes = [
      ["#7fc0f0", "Vecteur air — cap " + m.cap + "°, " + m.tas + " km/h"],
      ["#e0646c", "Vent — du " + m.dVent + "° pour " + m.vVent + " km/h"],
      ["#e2b857", "Vecteur sol — route " + Math.round(m.route) + "°, " + Math.round(m.vitesseSol) + " km/h"]
    ];
    lignes.forEach(function (l, i) {
      ctx.fillStyle = l[0];
      ctx.fillRect(16, 22 + i * 26, 22, 4);
      ctx.fillStyle = "#a9bdd6";
      ctx.fillText(l[1], 46, 28 + i * 26);
    });

    /* Manche à air symbolique dans le coin, orientée avec le vent */
    if (m.vVent > 2) {
      var aVent = versRadians(m.dVent + 180);
      var mx = L - 56, my = 46;
      ctx.strokeStyle = "#e0646c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mx, my, 26, 0, Math.PI * 2);
      ctx.stroke();
      fleche(mx - Math.cos(aVent) * 18, my - Math.sin(aVent) * 18,
             mx + Math.cos(aVent) * 18, my + Math.sin(aVent) * 18, "#e0646c", 2, false);
      ctx.fillStyle = "#a9bdd6";
      ctx.font = "400 12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("vent", mx, my + 42);
    }
  }

  /* ============================================================
     Boucle d'animation (le pointillé de la route défile)
     ============================================================ */

  function boucle() {
    var m = mesurer();
    phasePointilles += Math.max(0.2, m.vitesseSol / 120);
    dessiner(m);
    majLectures(m);
    requestAnimationFrame(boucle);
  }

  boucle();
})();
