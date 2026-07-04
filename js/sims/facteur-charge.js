/* ============================================================
   AeroTrainer — sims/facteur-charge.js
   Simulation du facteur de charge en virage.
   Slider : inclinaison du virage φ.
   En virage stabilisé, la portance doit à la fois porter l'avion
   et le faire tourner : n = 1 / cos(φ). La vitesse de décrochage
   augmente comme √n. Avion vu de face, vecteurs animés.
   Convention : vitesse de décrochage en palier fixée à 100 km/h.
   ============================================================ */

(function () {
  "use strict";

  var VS_PALIER = 100;          // km/h : vitesse de décrochage à 1 g
  var MASSE_PILOTE = 80;        // kg : pour le "poids ressenti"

  function $(id) { return document.getElementById(id); }

  var canvas = $("sim-charge");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var L = canvas.width, H = canvas.height;
  var CX = L * 0.5, CY = H * 0.52;

  var curseur = $("c-inclinaison");   // ° d'inclinaison
  var phiAnime = Number(curseur.value);   // inclinaison lissée pour l'animation

  /* ---------- Physique ---------- */

  function mesurer() {
    var phi = Number(curseur.value);
    var n = 1 / Math.cos(phi * Math.PI / 180);
    return {
      phi: phi,
      n: n,
      vs: VS_PALIER * Math.sqrt(n),
      poidsRessenti: MASSE_PILOTE * n
    };
  }

  function majLectures(m) {
    $("c-lec-n").textContent = (Math.round(m.n * 100) / 100) + " g";
    $("c-lec-poids").textContent = Math.round(m.poidsRessenti) + " kg";
    $("c-lec-vs").textContent = Math.round(m.vs) + " km/h";
    $("c-lec-n").parentElement.classList.toggle("alerte", m.n >= 2);

    $("c-inclinaison-val").textContent = m.phi + "°";
  }

  /* ---------- Dessin ---------- */

  function fleche(x, y, dx, dy, couleur, libelle) {
    var longueur = Math.sqrt(dx * dx + dy * dy);
    if (longueur < 8) return;
    var angle = Math.atan2(dy, dx);
    ctx.strokeStyle = couleur;
    ctx.fillStyle = couleur;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + dx, y + dy);
    ctx.lineTo(x + dx - 13 * Math.cos(angle - 0.4), y + dy - 13 * Math.sin(angle - 0.4));
    ctx.lineTo(x + dx - 13 * Math.cos(angle + 0.4), y + dy - 13 * Math.sin(angle + 0.4));
    ctx.closePath();
    ctx.fill();
    ctx.font = "600 15px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(libelle, x + dx + 30 * Math.cos(angle), y + dy + 26 * Math.sin(angle) + 5);
  }

  /* Avion vu de face, incliné de phi (radians) */
  function dessinerAvion(phiRadians) {
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(phiRadians);

    // Ailes
    ctx.strokeStyle = "#dbe7f5";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-110, 6);
    ctx.lineTo(0, -4);
    ctx.lineTo(110, 6);
    ctx.stroke();
    ctx.lineCap = "butt";

    // Fuselage (cercle) + verrière
    ctx.fillStyle = "#dbe7f5";
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7fc0f0";
    ctx.beginPath();
    ctx.arc(0, -6, 7, Math.PI, 0);
    ctx.fill();

    // Dérive
    ctx.fillStyle = "#dbe7f5";
    ctx.beginPath();
    ctx.moveTo(-3, -14);
    ctx.lineTo(0, -34);
    ctx.lineTo(5, -14);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function dessiner(m) {
    ctx.clearRect(0, 0, L, H);
    var phiRadians = phiAnime * Math.PI / 180;

    /* Horizon */
    ctx.strokeStyle = "rgba(127, 192, 240, 0.25)";
    ctx.setLineDash([7, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, CY);
    ctx.lineTo(L, CY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(169, 189, 214, 0.6)";
    ctx.font = "400 13px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("horizon", 14, CY - 8);

    /* Arc de mesure de l'inclinaison */
    if (m.phi > 2) {
      ctx.strokeStyle = "rgba(226, 184, 87, 0.6)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(CX, CY, 140, 0, phiRadians);
      ctx.stroke();
      ctx.fillStyle = "#e2b857";
      ctx.font = "600 16px Inter, sans-serif";
      ctx.textAlign = "center";
      var aMilieu = phiRadians / 2;
      ctx.fillText("φ = " + m.phi + "°", CX + Math.cos(aMilieu) * 168, CY + Math.sin(aMilieu) * 168);
    }

    dessinerAvion(phiRadians);

    /* Vecteurs : poids (vertical, fixe) et portance (perpendiculaire aux ailes, × n) */
    var base = 95;
    fleche(CX, CY + 22, 0, base, "#f2f6fb", "Poids (1 g)");
    var lPortance = Math.min(base * m.n, 250);
    fleche(CX - Math.sin(phiRadians) * 22, CY - Math.cos(phiRadians) * 22,
           Math.sin(phiRadians) * lPortance, -Math.cos(phiRadians) * lPortance,
           "#e2b857", "Portance (n g)");

    /* Rappel de formule + alerte */
    ctx.fillStyle = "rgba(169, 189, 214, 0.75)";
    ctx.font = "italic 15px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("n = 1 / cos φ      Vs(virage) = Vs × √n", 16, H - 16);

    if (m.n >= 2) {
      ctx.fillStyle = "#e0646c";
      ctx.font = "700 18px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("⚠ " + (Math.round(m.n * 10) / 10) + " g — la vitesse de décrochage a bondi à " +
                   Math.round(m.vs) + " km/h", CX, 36);
    }
  }

  function boucle() {
    var m = mesurer();
    phiAnime += (m.phi - phiAnime) * 0.12;    // inclinaison lissée
    dessiner(m);
    majLectures(m);
    requestAnimationFrame(boucle);
  }

  boucle();
})();
