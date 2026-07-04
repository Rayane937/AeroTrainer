/* ============================================================
   AeroTrainer — sims/finesse.js
   Simulation de la finesse et du plané.
   Sliders : finesse de l'aéronef, altitude de départ,
   vent de face / arrière.
   La finesse f = distance / hauteur perdue (en air calme).
   Avec le vent, la finesse SOL devient f × (Vair + vent) / Vair.
   Convention : vitesse de plané fixée à 100 km/h.
   Le planeur rejoue sa trajectoire en boucle sur le canvas.
   ============================================================ */

(function () {
  "use strict";

  var VITESSE_PLANE = 100;      // km/h : vitesse air de plané (fixée)

  function $(id) { return document.getElementById(id); }

  var canvas = $("sim-finesse");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var L = canvas.width, H = canvas.height;

  var curseurs = {
    finesse:  $("f-finesse"),    // sans unité
    altitude: $("f-altitude"),   // m
    vent:     $("f-vent")        // km/h (négatif = vent de face)
  };

  var progression = 0;          // 0 → 1 : avancement du planeur sur sa trajectoire

  /* ---------- Physique ---------- */

  function mesurer() {
    var finesse = Number(curseurs.finesse.value);
    var altitude = Number(curseurs.altitude.value);
    var vent = Number(curseurs.vent.value);

    var vitesseSol = Math.max(10, VITESSE_PLANE + vent);       // km/h
    var finesseSol = finesse * vitesseSol / VITESSE_PLANE;
    var distance = altitude * finesseSol / 1000;               // km
    var tauxChute = (VITESSE_PLANE / 3.6) / finesse;           // m/s
    var duree = altitude / tauxChute / 60;                     // minutes

    return {
      finesse: finesse, altitude: altitude, vent: vent,
      finesseSol: finesseSol, distance: distance,
      tauxChute: tauxChute, duree: duree
    };
  }

  function majLectures(m) {
    $("f-lec-finsol").textContent = Math.round(m.finesseSol * 10) / 10;
    $("f-lec-distance").textContent = (Math.round(m.distance * 10) / 10) + " km";
    $("f-lec-vz").textContent = (Math.round(m.tauxChute * 10) / 10) + " m/s";
    $("f-lec-duree").textContent = Math.round(m.duree) + " min";

    $("f-finesse-val").textContent = m.finesse;
    $("f-altitude-val").textContent = m.altitude + " m";
    $("f-vent-val").textContent =
      m.vent === 0 ? "calme" :
      m.vent > 0 ? m.vent + " km/h (arrière)" : (-m.vent) + " km/h (face)";
  }

  /* ---------- Dessin ---------- */

  /* Choisit un pas "rond" pour les repères de distance (en km) */
  function pasReperes(distanceKm) {
    var pas = [0.5, 1, 2, 5, 10, 20, 50], i;
    for (i = 0; i < pas.length; i++) {
      if (distanceKm / pas[i] <= 8) return pas[i];
    }
    return 100;
  }

  function dessinerPlaneur(x, y, pente) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(pente);
    ctx.fillStyle = "#f2f6fb";
    ctx.beginPath();                          // silhouette fine de planeur
    ctx.moveTo(22, 0);
    ctx.quadraticCurveTo(6, -4, -14, -2);
    ctx.lineTo(-20, -8);
    ctx.lineTo(-16, 0);
    ctx.quadraticCurveTo(0, 3, 22, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#f2f6fb";              // grande aile
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-2, -2);
    ctx.lineTo(-34, -7);
    ctx.moveTo(2, -2);
    ctx.lineTo(30, -6);
    ctx.stroke();
    ctx.restore();
  }

  function dessiner(m) {
    ctx.clearRect(0, 0, L, H);

    var margeGauche = 70, margeDroite = 40;
    var ySol = H - 56, yDepart = 60;
    var xDepart = margeGauche;
    var xArrivee = L - margeDroite;
    var yAltitude = ySol - yDepart;           // hauteur écran de l'altitude de départ

    /* Sol */
    ctx.fillStyle = "rgba(94, 201, 138, 0.30)";
    ctx.fillRect(0, ySol, L, 10);
    ctx.fillStyle = "rgba(94, 201, 138, 0.12)";
    ctx.fillRect(0, ySol + 10, L, H - ySol);

    /* Colonne de départ : altitude */
    ctx.strokeStyle = "rgba(127, 192, 240, 0.4)";
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(xDepart, ySol);
    ctx.lineTo(xDepart, yDepart);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#a9bdd6";
    ctx.font = "600 14px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.save();
    ctx.translate(28, (ySol + yDepart) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(m.altitude + " m", 0, 0);
    ctx.restore();

    /* Repères de distance au sol */
    var pas = pasReperes(m.distance);
    ctx.font = "400 13px Inter, sans-serif";
    var km;
    for (km = pas; km <= m.distance + pas * 0.01; km += pas) {
      var xr = xDepart + (km / m.distance) * (xArrivee - xDepart);
      if (xr > L - 20) break;
      ctx.strokeStyle = "rgba(242, 246, 251, 0.25)";
      ctx.beginPath();
      ctx.moveTo(xr, ySol);
      ctx.lineTo(xr, ySol + 16);
      ctx.stroke();
      ctx.fillStyle = "#a9bdd6";
      ctx.fillText(km + " km", xr, ySol + 32);
    }

    /* Trajectoire de plané (droite départ → point de toucher) */
    ctx.strokeStyle = "rgba(226, 184, 87, 0.55)";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.moveTo(xDepart, yDepart);
    ctx.lineTo(xArrivee, ySol);
    ctx.stroke();
    ctx.setLineDash([]);

    /* Flèche de vent */
    if (m.vent !== 0) {
      var sens = m.vent > 0 ? 1 : -1;
      var xv = L * 0.5, yv = 34;
      ctx.strokeStyle = "#7fc0f0";
      ctx.fillStyle = "#7fc0f0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(xv - sens * 40, yv);
      ctx.lineTo(xv + sens * 40, yv);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(xv + sens * 40, yv);
      ctx.lineTo(xv + sens * 28, yv - 7);
      ctx.lineTo(xv + sens * 28, yv + 7);
      ctx.closePath();
      ctx.fill();
      ctx.font = "600 14px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("vent " + Math.abs(m.vent) + " km/h", xv, yv - 14);
    }

    /* Planeur animé le long de la trajectoire (petite pause au toucher) */
    var avancement = Math.min(progression, 1);
    var x = xDepart + avancement * (xArrivee - xDepart);
    var y = yDepart + avancement * (ySol - yDepart);
    var pente = Math.atan2(ySol - yDepart, xArrivee - xDepart);
    dessinerPlaneur(x, y - 6, pente);

    /* Distance franchissable, bien en évidence */
    ctx.fillStyle = "#e2b857";
    ctx.font = "700 22px Inter, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText((Math.round(m.distance * 10) / 10) + " km franchissables", L - 24, 40);

    /* Note d'échelle */
    ctx.fillStyle = "rgba(169, 189, 214, 0.6)";
    ctx.font = "italic 12px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("Échelle verticale exagérée — pente réelle ≈ 1/" + Math.round(m.finesseSol), 16, H - 12);
  }

  function boucle() {
    var m = mesurer();
    // Le planeur parcourt sa trajectoire puis recommence
    progression += 0.0035;
    if (progression > 1.08) progression = 0;
    dessiner(m);
    majLectures(m);
    requestAnimationFrame(boucle);
  }

  boucle();
})();
