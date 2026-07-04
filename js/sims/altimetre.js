/* ============================================================
   AeroTrainer — sims/altimetre.js
   Simulation de l'altimètre et de la pression atmosphérique.
   Sliders : altitude réelle de l'avion, calage altimétrique.
   Affichage : colonne d'atmosphère (pression/température ISA)
   + altimètre à deux aiguilles avec fenêtre de calage.
   Convention pédagogique : la pression réelle au niveau de la
   mer est fixée à 1013 hPa ; un calage différent décale la
   lecture d'environ 28 ft par hPa.
   Canvas 2D, aucune dépendance.
   ============================================================ */

(function () {
  "use strict";

  var QNH_REEL = 1013;          // hPa : pression vraie au niveau de la mer
  var FT_PAR_HPA = 28;          // ft : décalage de lecture par hPa d'erreur
  var ALTITUDE_MAX = 10000;     // ft : haut de la colonne d'atmosphère

  function $(id) { return document.getElementById(id); }

  var canvas = $("sim-altimetre");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var L = canvas.width, H = canvas.height;

  var curseurs = {
    altitude: $("a-altitude"),   // ft
    calage:   $("a-calage")      // hPa
  };

  /* Aiguilles lissées pour un mouvement fluide */
  var indiqueAnime = Number(curseurs.altitude.value);

  /* ---------- Physique ---------- */

  /* Pression ISA (hPa) à une altitude en pieds */
  function pression(altitudeFt) {
    var m = altitudeFt * 0.3048;
    return QNH_REEL * Math.pow(1 - m / 44330, 5.256);
  }

  /* Température ISA (°C) à une altitude en pieds (−2 °C / 1 000 ft) */
  function temperature(altitudeFt) {
    return 15 - 1.98 * altitudeFt / 1000;
  }

  function mesurer() {
    var altitude = Number(curseurs.altitude.value);
    var calage = Number(curseurs.calage.value);
    // Calage trop fort → l'altimètre "croit" être plus haut
    var indique = altitude + (calage - QNH_REEL) * FT_PAR_HPA;
    return {
      altitude: altitude,
      calage: calage,
      indique: indique,
      ecart: indique - altitude,
      pression: pression(altitude),
      temperature: temperature(altitude)
    };
  }

  function majLectures(m) {
    $("a-lec-indique").textContent = Math.round(m.indique) + " ft";
    $("a-lec-pression").textContent = Math.round(m.pression) + " hPa";
    $("a-lec-temp").textContent = (Math.round(m.temperature * 10) / 10) + " °C";

    var signe = m.ecart > 0 ? "+" : "";
    $("a-lec-ecart").textContent = signe + Math.round(m.ecart) + " ft";
    $("a-lec-ecart").parentElement.classList.toggle("alerte", Math.abs(m.ecart) > 200);

    $("a-altitude-val").textContent = m.altitude + " ft";
    $("a-calage-val").textContent = m.calage + " hPa";
  }

  /* ---------- Dessin : colonne d'atmosphère ---------- */

  function dessinerColonne(m) {
    var x = 60, largeur = 120;
    var haut = 40, bas = H - 50;

    // Dégradé : air dense en bas, raréfié en haut
    var degrade = ctx.createLinearGradient(0, bas, 0, haut);
    degrade.addColorStop(0, "rgba(127, 192, 240, 0.30)");
    degrade.addColorStop(1, "rgba(127, 192, 240, 0.04)");
    ctx.fillStyle = degrade;
    ctx.fillRect(x, haut, largeur, bas - haut);
    ctx.strokeStyle = "rgba(127, 192, 240, 0.3)";
    ctx.strokeRect(x, haut, largeur, bas - haut);

    // Sol
    ctx.fillStyle = "rgba(94, 201, 138, 0.35)";
    ctx.fillRect(x - 20, bas, largeur + 40, 8);

    // Graduations tous les 2 000 ft avec pression et température
    ctx.font = "400 13px Inter, sans-serif";
    ctx.textAlign = "left";
    var ft;
    for (ft = 0; ft <= ALTITUDE_MAX; ft += 2000) {
      var y = bas - (ft / ALTITUDE_MAX) * (bas - haut);
      ctx.strokeStyle = "rgba(127, 192, 240, 0.35)";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 10, y);
      ctx.stroke();
      ctx.fillStyle = "#a9bdd6";
      ctx.fillText(ft.toLocaleString("fr-FR") + " ft", x + largeur + 10, y + 4);
      ctx.fillStyle = "rgba(169, 189, 214, 0.6)";
      ctx.fillText(Math.round(pression(ft)) + " hPa · " + Math.round(temperature(ft)) + " °C",
                   x + largeur + 10, y + 20);
    }

    // Avion à son altitude réelle
    var yAvion = bas - (m.altitude / ALTITUDE_MAX) * (bas - haut);
    ctx.fillStyle = "#e2b857";
    ctx.beginPath();                          // petite silhouette vue de côté
    ctx.moveTo(x + 26, yAvion);
    ctx.lineTo(x + 66, yAvion);
    ctx.lineTo(x + 74, yAvion - 5);
    ctx.lineTo(x + 66, yAvion - 8);
    ctx.lineTo(x + 48, yAvion - 8);
    ctx.lineTo(x + 38, yAvion - 16);
    ctx.lineTo(x + 32, yAvion - 16);
    ctx.lineTo(x + 36, yAvion - 8);
    ctx.lineTo(x + 30, yAvion - 8);
    ctx.closePath();
    ctx.fill();
  }

  /* ---------- Dessin : cadran de l'altimètre ---------- */

  function dessinerCadran(m) {
    var cx = L * 0.66, cy = H * 0.5;
    var r = Math.min(L, H) * 0.38;

    // Boîtier
    ctx.fillStyle = "#0b1626";
    ctx.strokeStyle = "rgba(226, 184, 87, 0.5)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Graduations : 10 chiffres (centaines de pieds), 5 traits entre chacun
    var i;
    for (i = 0; i < 50; i++) {
      var angle = (i / 50) * Math.PI * 2 - Math.PI / 2;
      var majeur = i % 5 === 0;
      var r1 = r * (majeur ? 0.82 : 0.88);
      ctx.strokeStyle = majeur ? "#f2f6fb" : "rgba(242, 246, 251, 0.4)";
      ctx.lineWidth = majeur ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
      ctx.lineTo(cx + Math.cos(angle) * r * 0.93, cy + Math.sin(angle) * r * 0.93);
      ctx.stroke();
    }
    ctx.font = "700 " + Math.round(r * 0.16) + "px Inter, sans-serif";
    ctx.fillStyle = "#f2f6fb";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(String(i), cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
    }

    // Fenêtre de calage (Kollsman)
    ctx.fillStyle = "#071120";
    ctx.strokeStyle = "rgba(127, 192, 240, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.fillRect(cx + r * 0.28, cy - 14, r * 0.5, 28);
    ctx.strokeRect(cx + r * 0.28, cy - 14, r * 0.5, 28);
    ctx.fillStyle = "#e2b857";
    ctx.font = "600 15px Inter, sans-serif";
    ctx.fillText(m.calage + " hPa", cx + r * 0.53, cy + 1);

    // Étiquette
    ctx.fillStyle = "rgba(169, 189, 214, 0.8)";
    ctx.font = "400 13px Inter, sans-serif";
    ctx.fillText("ALT — centaines de ft", cx, cy + r * 0.4);

    /* Aiguilles (valeur indiquée lissée) */
    var indique = Math.max(0, indiqueAnime);
    var aCentaines = ((indique % 1000) / 1000) * Math.PI * 2 - Math.PI / 2;
    var aMilliers = (((indique / 10000) % 1) * Math.PI * 2) - Math.PI / 2;

    // Aiguille courte : milliers
    ctx.strokeStyle = "#f2f6fb";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(aMilliers) * r * 0.42, cy + Math.sin(aMilliers) * r * 0.42);
    ctx.stroke();

    // Aiguille longue : centaines
    ctx.strokeStyle = "#e2b857";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(aCentaines) * r * 0.8, cy + Math.sin(aCentaines) * r * 0.8);
    ctx.stroke();
    ctx.lineCap = "butt";

    // Axe central
    ctx.fillStyle = "#e2b857";
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  function dessiner(m) {
    ctx.clearRect(0, 0, L, H);
    dessinerColonne(m);
    dessinerCadran(m);

    // Avertissement si le calage fausse la lecture
    if (Math.abs(m.ecart) > 200) {
      ctx.fillStyle = "#e0646c";
      ctx.font = "600 16px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("⚠ Mauvais calage : l'altimètre ment de " + Math.round(m.ecart) + " ft !",
                   L * 0.66, H - 24);
    }
  }

  function boucle() {
    var m = mesurer();
    indiqueAnime += (m.indique - indiqueAnime) * 0.08;   // aiguilles lissées
    dessiner(m);
    majLectures(m);
    requestAnimationFrame(boucle);
  }

  boucle();
})();
