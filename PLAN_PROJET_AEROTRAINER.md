# AeroTrainer — Site d'apprentissage de la culture aéronautique

## Contexte et objectif

Site web éducatif pour réviser la culture aéronautique générale (inspiré du programme BIA) ET se préparer aux sélections Cadets Air France (PSY0). Deux publics cibles :
1. Passionnés d'aviation / candidats BIA voulant apprendre les bases
2. Candidats aux Cadets Air France préparant les tests de sélection

Le site doit être **simple, esthétique, et 100 % statique** (pas de backend, pas de base de données, pas de compte utilisateur). La progression de l'utilisateur est sauvegardée en localStorage.

## Stack technique — LE PLUS SIMPLE POSSIBLE

- **HTML / CSS / JavaScript vanilla** (pas de framework, pas de build step, pas de npm)
- Les questions sont stockées dans des fichiers **JSON** chargés en fetch
- Les simulations utilisent **Canvas** ou **SVG animé** en JS pur
- Le site doit fonctionner en ouvrant simplement `index.html` ou via un simple serveur statique (`python -m http.server`)
- Déployable gratuitement sur GitHub Pages tel quel

## Direction artistique

- Thème aviation élégant : bleu nuit / blanc / accents dorés ou bleu ciel (inspiration cockpit + affiches vintage de compagnies aériennes)
- Typographie moderne et lisible (ex : Inter ou system-ui pour le texte, une police display pour les titres)
- Design responsive (mobile first — beaucoup de révisions se font sur téléphone)
- Animations discrètes (transitions douces, pas de surcharge)
- Icônes simples en SVG inline (avion, boussole, nuage, manomètre…)

## Arborescence du projet

```
aerotrainer/
├── index.html              # Accueil : présentation + accès aux 3 sections
├── quiz.html               # Module quiz
├── apprendre.html          # Module apprentissage / simulations
├── cadets.html             # Section spéciale Cadets Air France
├── css/
│   └── style.css
├── js/
│   ├── quiz.js             # Moteur de quiz générique
│   ├── progress.js         # Sauvegarde progression (localStorage)
│   └── sims/               # Un fichier JS par simulation
│       ├── portance.js
│       ├── vent-traversier.js
│       ├── altimetre.js
│       └── ...
├── data/
│   ├── questions-bia.json          # Questions par catégorie BIA
│   ├── questions-airfrance.json    # Questions histoire AF + culture compagnie
│   └── questions-psy0.json         # Logique, maths mentales, anglais aéro
└── assets/                 # Images, schémas SVG
```

## Module 1 — Quiz (quiz.html)

### Catégories (inspirées des 5 modules du BIA)
1. **Aérodynamique et mécanique du vol** (portance, traînée, décrochage, facteur de charge…)
2. **Connaissance des aéronefs** (structure, moteurs, instruments, commandes)
3. **Météorologie** (masses d'air, nuages, fronts, phénomènes dangereux)
4. **Navigation, réglementation, sécurité** (caps, cartes, espaces aériens, règles VFR)
5. **Histoire de l'aéronautique et de l'espace** (pionniers, dates clés, conquête spatiale)
6. **Anglais aéronautique** (phraséologie de base, vocabulaire technique)

### Fonctionnement
- **Mode entraînement** : question par question, feedback immédiat, explication détaillée affichée après chaque réponse
- **Mode examen** : 20 questions tirées au hasard, chronomètre, note finale /20 avec correction complète à la fin
- Choix de la catégorie ou mode "toutes catégories"
- QCM à 4 choix (format BIA)
- Les questions ratées sont marquées et un mode "revoir mes erreurs" les repropose
- Barre de progression + score par catégorie visible sur la page (localStorage)

### Format JSON des questions
```json
{
  "categorie": "aerodynamique",
  "questions": [
    {
      "id": "aero-001",
      "question": "La portance d'une aile augmente lorsque…",
      "choix": ["la vitesse diminue", "l'angle d'incidence augmente (avant le décrochage)", "la densité de l'air diminue", "la surface alaire diminue"],
      "reponse": 1,
      "explication": "La portance L = ½ρV²SCz : elle croît avec l'incidence via le coefficient Cz, jusqu'à l'angle de décrochage (~15-18°).",
      "difficulte": 2
    }
  ]
}
```
- Générer **au moins 15 questions par catégorie** pour démarrer (rédigées avec soin, niveau BIA réel, explications pédagogiques)

## Module 2 — Apprendre avec simulations (apprendre.html)

Page organisée en fiches thématiques, chacune combinant : texte pédagogique court + schéma + **simulation interactive manipulable en direct**. Les paramètres se règlent avec des sliders et la simulation s'anime dynamiquement en temps réel.

### Simulations à implémenter (Canvas/SVG + JS, priorité dans cet ordre)

1. **Les 4 forces du vol / portance**
   - Sliders : vitesse de l'avion, angle d'incidence, densité de l'air (altitude)
   - Affichage : avion en coupe avec vecteurs de force (portance, poids, traction, traînée) qui changent de taille en temps réel, valeur de portance calculée (formule L = ½ρV²SCz simplifiée), alerte visuelle de décrochage si l'incidence dépasse ~17°
   - L'avion monte/descend/décroche visuellement selon l'équilibre des forces

2. **Vent traversier et dérive (navigation)**
   - Sliders : vitesse du vent, direction du vent (0-360°), cap avion, vitesse propre
   - Affichage : vue de dessus, avion + vecteur vent + trajectoire sol résultante animée, calcul de la dérive et du cap à prendre pour corriger
   - C'est LA simulation "on change la vitesse et la direction du vent et on voit tout bouger en direct"

3. **Altimètre et pression atmosphérique**
   - Sliders : altitude, calage altimétrique (QNH/QFE/1013)
   - Affichage : altimètre à aiguilles animé + colonne d'atmosphère avec pression/température qui évoluent

4. **Finesse et plané**
   - Sliders : finesse du planeur, altitude de départ, vent de face/arrière
   - Affichage : trajectoire de plané animée, distance franchissable calculée

5. **Facteur de charge en virage**
   - Slider : inclinaison du virage
   - Affichage : avion en virage vu de face, vecteur n = 1/cos(φ), vitesse de décrochage qui augmente

### Fiches pédagogiques (texte + schémas SVG, sans simulation)
- L'atmosphère standard (ISA)
- Les nuages et leur classification
- Les instruments du cockpit (les 6 instruments de base)
- L'alphabet aéronautique international (avec quiz intégré rapide)

## Module 3 — Section Cadets Air France (cadets.html)

Section dédiée avec un ton "préparation sélection" :

1. **Culture Air France** : quiz spécifique — histoire de la compagnie (création 1933, fusion avec KLM 2004, hub CDG, flotte actuelle, Concorde…), valeurs, alliance SkyTeam. Rédiger ~20 questions.
2. **Entraînement type PSY0** :
   - Calcul mental chronométré (conversions, règle de trois, vitesses/temps/distances) — générateur de questions aléatoires en JS, pas besoin de JSON
   - Suites logiques (générateur simple : suites numériques, matrices basiques)
   - Anglais : QCM vocabulaire/grammaire orienté aviation
3. **Page info** : présentation du parcours Cadets (conditions, étapes de sélection PSY0 → PSY1 → PSY2, conseils de préparation) — contenu informatif clair avec liens officiels
4. Lien croisé permanent : depuis le quiz BIA et les simulations, un bandeau discret « Tu prépares les Cadets Air France ? → section dédiée »

## Page d'accueil (index.html)

- Hero avec accroche : « Apprends. Simule. Décolle. » (ou similaire)
- 3 cartes vers les 3 modules
- Aperçu de la progression globale de l'utilisateur (si localStorage existant)
- Footer sobre

## Consignes de développement

- Code commenté en français
- Un commit par fonctionnalité, messages clairs
- Ordre de développement : structure + CSS global → moteur de quiz + questions BIA → simulation portance → simulation vent traversier → section Cadets AF → autres simulations → finitions
- Tester sur mobile (responsive) à chaque étape
- Pas de dépendances externes sauf éventuellement une Google Font
- Toutes les questions doivent être factuellement exactes (niveau BIA / culture aéro vérifiable)

## Critères de réussite du MVP

- [ ] Quiz fonctionnel avec 6 catégories, 2 modes, sauvegarde progression
- [ ] Au moins 2 simulations interactives fluides (portance + vent traversier)
- [ ] Section Cadets AF avec quiz Air France + calcul mental chronométré
- [ ] Design cohérent, esthétique, responsive
- [ ] Site déployable sur GitHub Pages sans build
