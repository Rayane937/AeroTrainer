// ============================================================
// Fichier GÉNÉRÉ automatiquement depuis data/questions-bia.json
// — ne pas modifier à la main : éditer le .json puis régénérer.
// Sert de secours quand le site est ouvert directement en file://
// (les navigateurs y bloquent fetch) : chargé via une balise <script>.
// ============================================================
window.AERO_QUESTIONS = window.AERO_QUESTIONS || {};
window.AERO_QUESTIONS["bia"] = {
  "quiz": "bia",
  "categories": [
    {
      "categorie": "aerodynamique",
      "questions": [
        {
          "id": "aero-001",
          "question": "La portance d'une aile se calcule avec la formule L = ½ρV²SCz. Que représente la lettre ρ (rhô) ?",
          "choix": ["La masse de l'avion", "La masse volumique de l'air", "Le rayon de virage", "La pression du carburant"],
          "reponse": 1,
          "explication": "ρ est la masse volumique de l'air (environ 1,225 kg/m³ au niveau de la mer en atmosphère standard). Quand l'altitude augmente, ρ diminue : à vitesse et incidence égales, l'aile porte moins.",
          "difficulte": 1
        },
        {
          "id": "aero-002",
          "question": "Le décrochage d'une aile se produit toujours…",
          "choix": ["à la même vitesse, quelle que soit la situation", "au même angle d'incidence, dit angle critique", "uniquement moteur réduit", "uniquement en virage serré"],
          "reponse": 1,
          "explication": "Une aile décroche toujours au même angle d'incidence (l'angle critique, environ 15 à 18° pour un profil classique), quel que soit le régime de vol. La vitesse de décrochage, elle, varie avec la masse et le facteur de charge.",
          "difficulte": 2
        },
        {
          "id": "aero-003",
          "question": "En virage stabilisé incliné à 60°, le facteur de charge n vaut…",
          "choix": ["1", "1,41", "2", "3"],
          "reponse": 2,
          "explication": "En virage, n = 1/cos(φ). Pour φ = 60°, cos(60°) = 0,5 donc n = 2 : le pilote et la structure « pèsent » deux fois leur poids.",
          "difficulte": 2
        },
        {
          "id": "aero-004",
          "question": "Quand le facteur de charge augmente, la vitesse de décrochage…",
          "choix": ["diminue", "reste identique", "augmente proportionnellement à √n", "devient nulle"],
          "reponse": 2,
          "explication": "La vitesse de décrochage varie comme la racine carrée du facteur de charge : Vs' = Vs × √n. À 60° d'inclinaison (n = 2), elle augmente d'environ 41 %. C'est pourquoi un virage serré à basse vitesse est dangereux.",
          "difficulte": 3
        },
        {
          "id": "aero-005",
          "question": "La traînée induite d'une aile est provoquée par…",
          "choix": ["le frottement de l'air sur le fuselage", "les tourbillons marginaux en bout d'aile", "la rugosité du revêtement", "la forme du cockpit"],
          "reponse": 1,
          "explication": "La traînée induite est la conséquence directe de la portance : l'air contourne les extrémités d'aile (de l'intrados en surpression vers l'extrados en dépression) et crée des tourbillons marginaux. Elle diminue quand la vitesse augmente.",
          "difficulte": 2
        },
        {
          "id": "aero-006",
          "question": "L'allongement d'une aile est défini par…",
          "choix": ["envergure² / surface alaire", "surface alaire / masse", "corde / épaisseur", "longueur du fuselage / envergure"],
          "reponse": 0,
          "explication": "Allongement λ = envergure² / surface. Un grand allongement (ailes longues et fines, comme sur les planeurs) réduit la traînée induite et améliore la finesse.",
          "difficulte": 2
        },
        {
          "id": "aero-007",
          "question": "La sortie des volets hypersustentateurs a pour effet principal…",
          "choix": ["d'augmenter la vitesse de croisière", "de diminuer la portance", "d'augmenter le Cz maximal et de réduire la vitesse de décrochage", "de réduire la traînée"],
          "reponse": 2,
          "explication": "Les volets augmentent la courbure du profil, donc le coefficient de portance maximal : l'avion peut voler plus lentement sans décrocher. Ils augmentent aussi la traînée, ce qui aide à descendre plus fort en approche.",
          "difficulte": 1
        },
        {
          "id": "aero-008",
          "question": "L'angle d'incidence est l'angle entre…",
          "choix": ["l'axe de l'avion et l'horizon", "la corde du profil et le vent relatif", "la trajectoire et l'horizon", "l'aile et le fuselage"],
          "reponse": 1,
          "explication": "L'incidence est l'angle entre la corde de l'aile et le vent relatif. À ne pas confondre avec l'assiette (axe longitudinal / horizon) ni avec la pente (trajectoire / horizon).",
          "difficulte": 1
        },
        {
          "id": "aero-009",
          "question": "Le vent relatif est…",
          "choix": ["le vent météo mesuré au sol", "toujours horizontal", "parallèle et opposé à la trajectoire de l'avion", "perpendiculaire aux ailes"],
          "reponse": 2,
          "explication": "Le vent relatif est le déplacement de l'air ressenti par l'avion du fait de son propre mouvement : il est parallèle à la trajectoire et de sens opposé, indépendamment du vent météorologique.",
          "difficulte": 1
        },
        {
          "id": "aero-010",
          "question": "Un centrage trop avant rend l'avion…",
          "choix": ["plus stable mais moins maniable", "plus maniable mais moins stable", "incontrôlable en roulis", "plus rapide"],
          "reponse": 0,
          "explication": "Plus le centre de gravité est avancé, plus l'avion est stable en tangage… mais plus il faut d'efforts à la gouverne de profondeur : il devient moins maniable. Un centrage trop arrière est dangereux car l'avion devient instable.",
          "difficulte": 2
        },
        {
          "id": "aero-011",
          "question": "La finesse d'un planeur représente…",
          "choix": ["sa masse divisée par sa surface alaire", "la distance parcourue par rapport à la hauteur perdue (en air calme)", "sa vitesse maximale", "l'épaisseur de son profil d'aile"],
          "reponse": 1,
          "explication": "Finesse = distance parcourue / hauteur perdue = Cz/Cx. Un planeur de finesse 40 parcourt 40 km en perdant 1 000 m d'altitude, en air calme et sans vent.",
          "difficulte": 1
        },
        {
          "id": "aero-012",
          "question": "Quelle gouverne contrôle le mouvement de tangage ?",
          "choix": ["Les ailerons", "La gouverne de direction", "La gouverne de profondeur", "Les volets"],
          "reponse": 2,
          "explication": "La gouverne de profondeur (à l'arrière du plan horizontal) contrôle le tangage, les ailerons le roulis, la gouverne de direction le lacet. Les volets ne sont pas une gouverne : ils modifient la portance.",
          "difficulte": 1
        },
        {
          "id": "aero-013",
          "question": "Le mouvement de roulis s'effectue autour de l'axe…",
          "choix": ["vertical", "transversal (d'une aile à l'autre)", "longitudinal (du nez à la queue)", "de la trajectoire"],
          "reponse": 2,
          "explication": "Roulis : rotation autour de l'axe longitudinal (commandée par les ailerons). Tangage : axe transversal (profondeur). Lacet : axe vertical (direction).",
          "difficulte": 1
        },
        {
          "id": "aero-014",
          "question": "Sur l'extrados d'une aile en vol, règne…",
          "choix": ["une surpression", "une dépression", "la même pression que sous l'aile", "une pression égale à la pression statique"],
          "reponse": 1,
          "explication": "L'air accélère sur l'extrados (dessus de l'aile), ce qui y crée une dépression (théorème de Bernoulli). Cette dépression produit la majeure partie de la portance, davantage que la surpression d'intrados.",
          "difficulte": 2
        },
        {
          "id": "aero-015",
          "question": "En vol horizontal stabilisé (palier, vitesse constante), on a…",
          "choix": ["portance > poids et traction > traînée", "portance = poids et traction = traînée", "portance < poids et traction = traînée", "portance = traînée et poids = traction"],
          "reponse": 1,
          "explication": "En palier stabilisé, les forces s'équilibrent deux à deux : la portance équilibre le poids, la traction équilibre la traînée. Le facteur de charge vaut alors 1.",
          "difficulte": 1
        }
      ]
    },
    {
      "categorie": "aeronefs",
      "questions": [
        {
          "id": "aeronef-001",
          "question": "L'empennage d'un avion sert principalement à…",
          "choix": ["augmenter la portance totale", "assurer la stabilité et le contrôle en tangage et en lacet", "loger le train d'atterrissage", "réduire la consommation de carburant"],
          "reponse": 1,
          "explication": "L'empennage, situé à l'arrière, comprend le plan horizontal (avec la gouverne de profondeur) et la dérive (avec la gouverne de direction). Il stabilise l'avion et permet de le contrôler en tangage et en lacet.",
          "difficulte": 1
        },
        {
          "id": "aeronef-002",
          "question": "Dans la structure d'une aile, le longeron a pour rôle de…",
          "choix": ["donner la forme du profil", "reprendre les efforts de flexion de l'aile", "fixer les instruments de bord", "guider le carburant vers le moteur"],
          "reponse": 1,
          "explication": "Le longeron est la poutre maîtresse de l'aile : il encaisse les efforts de flexion dus à la portance. Les nervures, elles, donnent au revêtement la forme du profil.",
          "difficulte": 2
        },
        {
          "id": "aeronef-003",
          "question": "Quel est l'ordre correct des temps d'un moteur à piston 4 temps ?",
          "choix": ["Admission, échappement, compression, combustion", "Compression, admission, combustion, échappement", "Admission, compression, combustion-détente, échappement", "Combustion, compression, admission, échappement"],
          "reponse": 2,
          "explication": "Les 4 temps : admission du mélange air-essence, compression, combustion-détente (le seul temps moteur), puis échappement des gaz brûlés. Le cycle complet demande deux tours de vilebrequin.",
          "difficulte": 1
        },
        {
          "id": "aeronef-004",
          "question": "Le tube de Pitot capte…",
          "choix": ["la pression statique uniquement", "la pression totale (statique + dynamique)", "la température extérieure", "l'humidité de l'air"],
          "reponse": 1,
          "explication": "Le tube de Pitot, face au vent relatif, capte la pression totale. L'anémomètre compare cette pression totale à la pression statique : la différence (pression dynamique) donne la vitesse indiquée.",
          "difficulte": 2
        },
        {
          "id": "aeronef-005",
          "question": "Parmi ces instruments, lequel fonctionne grâce à un gyroscope ?",
          "choix": ["L'altimètre", "L'anémomètre", "L'horizon artificiel", "Le variomètre"],
          "reponse": 2,
          "explication": "L'horizon artificiel utilise un gyroscope pour indiquer l'assiette de l'avion par rapport à l'horizon. Altimètre, variomètre et anémomètre sont des instruments barométriques (à pression).",
          "difficulte": 1
        },
        {
          "id": "aeronef-006",
          "question": "Le variomètre indique…",
          "choix": ["la vitesse de l'avion par rapport à l'air", "la vitesse verticale (montée ou descente)", "le cap magnétique", "le régime moteur"],
          "reponse": 1,
          "explication": "Le variomètre mesure la vitesse verticale de l'avion, en m/s ou en ft/min, à partir de la variation de la pression statique. Indispensable au vélivole pour repérer les ascendances.",
          "difficulte": 1
        },
        {
          "id": "aeronef-007",
          "question": "La bille de l'indicateur de virage renseigne le pilote sur…",
          "choix": ["l'inclinaison exacte de l'avion", "la symétrie du vol", "le taux de virage", "l'altitude de sécurité"],
          "reponse": 1,
          "explication": "La bille indique si le vol est symétrique. Si elle est décalée, l'avion dérape ou glisse : le pilote corrige au palonnier — d'où l'adage « le pied à la bille » (on met le pied du côté où est la bille).",
          "difficulte": 2
        },
        {
          "id": "aeronef-008",
          "question": "Un train d'atterrissage « classique » se caractérise par…",
          "choix": ["une roulette de nez", "une roulette de queue", "des skis", "l'absence de roues"],
          "reponse": 1,
          "explication": "Le train classique comporte deux roues principales à l'avant et une roulette de queue (avion « taildragger »). Le train tricycle, plus répandu aujourd'hui, a une roulette de nez.",
          "difficulte": 1
        },
        {
          "id": "aeronef-009",
          "question": "Dans un turboréacteur, l'air traverse dans l'ordre…",
          "choix": ["turbine, compresseur, chambre de combustion, tuyère", "compresseur, chambre de combustion, turbine, tuyère", "chambre de combustion, compresseur, tuyère, turbine", "tuyère, turbine, chambre de combustion, compresseur"],
          "reponse": 1,
          "explication": "L'air est comprimé par le compresseur, mélangé au kérosène et enflammé dans la chambre de combustion, détendu dans la turbine (qui entraîne le compresseur), puis éjecté par la tuyère en produisant la poussée.",
          "difficulte": 2
        },
        {
          "id": "aeronef-010",
          "question": "Le pilote pousse le manche vers la gauche. Que se passe-t-il ?",
          "choix": ["L'aileron gauche se lève, l'aileron droit s'abaisse : l'avion s'incline à gauche", "Les deux ailerons se lèvent", "L'aileron gauche s'abaisse : l'avion s'incline à droite", "La gouverne de direction braque à gauche"],
          "reponse": 0,
          "explication": "Les ailerons sont conjugués : manche à gauche, l'aileron gauche monte (la portance de l'aile gauche diminue) et l'aileron droit descend (la portance de l'aile droite augmente) : l'avion roule vers la gauche.",
          "difficulte": 2
        },
        {
          "id": "aeronef-011",
          "question": "Les palonniers commandent…",
          "choix": ["les volets", "la gouverne de profondeur", "la gouverne de direction", "les aérofreins"],
          "reponse": 2,
          "explication": "Les palonniers, actionnés aux pieds, braquent la gouverne de direction (contrôle du lacet). Au sol, ils orientent aussi la roulette et, sur beaucoup d'avions, actionnent les freins en bout de course.",
          "difficulte": 1
        },
        {
          "id": "aeronef-012",
          "question": "Quel carburant utilise un avion léger à moteur à pistons comme le DR400 ?",
          "choix": ["Du Jet A-1 (kérosène)", "De l'AVGAS 100LL", "Du gazole", "Du GPL"],
          "reponse": 1,
          "explication": "Les moteurs à pistons d'aviation utilisent l'essence AVGAS 100LL (teintée bleue). Le Jet A-1 (kérosène) est réservé aux turbines : turboréacteurs et turbopropulseurs.",
          "difficulte": 2
        },
        {
          "id": "aeronef-013",
          "question": "L'intérêt d'une hélice à pas variable est de…",
          "choix": ["réduire le bruit uniquement", "conserver un rendement optimal dans toutes les phases de vol", "pouvoir voler sans moteur", "supprimer le couple moteur"],
          "reponse": 1,
          "explication": "En adaptant le calage des pales (petit pas au décollage, grand pas en croisière), l'hélice à pas variable garde un bon rendement à toutes les vitesses, comme une boîte de vitesses sur une voiture.",
          "difficulte": 2
        },
        {
          "id": "aeronef-014",
          "question": "Une structure de fuselage « semi-monocoque » se compose…",
          "choix": ["uniquement d'un revêtement épais", "de cadres et de lisses recouverts d'un revêtement travaillant", "de toile tendue sur des tubes", "de bois massif"],
          "reponse": 1,
          "explication": "Dans une structure semi-monocoque, le revêtement participe à la résistance (il « travaille ») et il est raidi par des cadres (transversaux) et des lisses (longitudinales). C'est la structure des avions modernes en métal ou composite.",
          "difficulte": 3
        },
        {
          "id": "aeronef-015",
          "question": "Le « badin » est le surnom donné à…",
          "choix": ["l'altimètre", "l'anémomètre", "le compas", "l'horizon artificiel"],
          "reponse": 1,
          "explication": "Le badin, du nom de son inventeur Raoul Badin, est l'anémomètre : il indique la vitesse de l'avion par rapport à l'air (vitesse indiquée), généralement en nœuds (kt).",
          "difficulte": 1
        }
      ]
    },
    {
      "categorie": "meteo",
      "questions": [
        {
          "id": "meteo-001",
          "question": "L'air sec de l'atmosphère est composé d'environ…",
          "choix": ["78 % d'oxygène et 21 % d'azote", "78 % d'azote et 21 % d'oxygène", "50 % d'azote et 50 % d'oxygène", "90 % d'azote et 10 % de CO₂"],
          "reponse": 1,
          "explication": "L'air sec contient environ 78 % d'azote, 21 % d'oxygène et 1 % d'autres gaz (argon, CO₂…). La vapeur d'eau, en proportion variable, joue un rôle majeur en météorologie.",
          "difficulte": 1
        },
        {
          "id": "meteo-002",
          "question": "En atmosphère standard (ISA), les conditions au niveau de la mer sont…",
          "choix": ["10 °C et 1000 hPa", "15 °C et 1013,25 hPa", "20 °C et 1015 hPa", "0 °C et 1013,25 hPa"],
          "reponse": 1,
          "explication": "L'atmosphère standard internationale (ISA) définit au niveau de la mer : 15 °C, 1013,25 hPa, avec une décroissance de température de 6,5 °C par 1 000 m (≈ 2 °C par 1 000 ft) jusqu'à la tropopause (11 km, −56,5 °C).",
          "difficulte": 1
        },
        {
          "id": "meteo-003",
          "question": "La quasi-totalité des phénomènes météorologiques se produit dans…",
          "choix": ["la stratosphère", "la mésosphère", "la troposphère", "la thermosphère"],
          "reponse": 2,
          "explication": "La troposphère, couche la plus basse (épaisse d'environ 8 km aux pôles à 17 km à l'équateur), concentre l'essentiel de la vapeur d'eau : nuages, précipitations et fronts s'y forment.",
          "difficulte": 1
        },
        {
          "id": "meteo-004",
          "question": "Quel nuage un pilote doit-il absolument éviter ?",
          "choix": ["Le cirrus", "Le cumulonimbus", "Le stratus", "L'altocumulus"],
          "reponse": 1,
          "explication": "Le cumulonimbus (Cb) est le nuage d'orage : turbulences violentes, grêle, givrage sévère, foudre, cisaillements et rafales descendantes. On ne le traverse jamais, on le contourne largement.",
          "difficulte": 1
        },
        {
          "id": "meteo-005",
          "question": "Les nuages de l'étage supérieur (au-dessus de 6 000 m environ) portent le préfixe…",
          "choix": ["strato-", "alto-", "cirro-", "nimbo-"],
          "reponse": 2,
          "explication": "Étage supérieur : cirrus, cirrocumulus, cirrostratus (constitués de cristaux de glace). Étage moyen : préfixe « alto- ». Étage inférieur : stratus, stratocumulus…",
          "difficulte": 2
        },
        {
          "id": "meteo-006",
          "question": "On parle de brouillard lorsque la visibilité est inférieure à…",
          "choix": ["5 km", "3 km", "1 km", "500 m"],
          "reponse": 2,
          "explication": "Brouillard : visibilité < 1 km (gouttelettes d'eau en suspension près du sol). Entre 1 et 5 km, on parle de brume. Ces conditions interdisent le vol VFR.",
          "difficulte": 2
        },
        {
          "id": "meteo-007",
          "question": "Le passage d'un front froid se caractérise généralement par…",
          "choix": ["des pluies continues et durables sur une large zone", "des nuages convectifs, des averses et un changement rapide de temps", "une hausse de température", "un ciel invariablement clair"],
          "reponse": 1,
          "explication": "L'air froid, plus dense, soulève brutalement l'air chaud : nuages convectifs (cumulus, cumulonimbus), averses, orages possibles, rotation du vent et baisse de température. Le front chaud donne plutôt des pluies continues et étendues.",
          "difficulte": 2
        },
        {
          "id": "meteo-008",
          "question": "Dans l'hémisphère nord, le vent tourne autour d'une dépression…",
          "choix": ["dans le sens des aiguilles d'une montre", "dans le sens inverse des aiguilles d'une montre", "toujours du nord vers le sud", "de façon aléatoire"],
          "reponse": 1,
          "explication": "À cause de la force de Coriolis, le vent circule dans le sens antihoraire autour des dépressions et horaire autour des anticyclones dans l'hémisphère nord (c'est l'inverse dans l'hémisphère sud).",
          "difficulte": 2
        },
        {
          "id": "meteo-009",
          "question": "La brise de mer souffle…",
          "choix": ["la nuit, de la mer vers la terre", "le jour, de la mer vers la terre", "le jour, de la terre vers la mer", "en permanence dans le même sens"],
          "reponse": 1,
          "explication": "Le jour, la terre chauffe plus vite que la mer : l'air s'élève au-dessus du sol et l'air marin, plus frais, vient le remplacer. La nuit, le phénomène s'inverse (brise de terre).",
          "difficulte": 1
        },
        {
          "id": "meteo-010",
          "question": "Le calage altimétrique QNH permet de lire à l'altimètre…",
          "choix": ["la hauteur au-dessus de l'aérodrome", "l'altitude au-dessus du niveau moyen de la mer", "le niveau de vol", "la hauteur au-dessus du relief survolé"],
          "reponse": 1,
          "explication": "Calé au QNH, l'altimètre indique l'altitude par rapport au niveau moyen de la mer. Calé au QFE, il indique la hauteur au-dessus de l'aérodrome. Calé à 1013,25 hPa, il indique le niveau de vol.",
          "difficulte": 2
        },
        {
          "id": "meteo-011",
          "question": "Près du niveau de la mer, une variation de 1 hPa correspond à environ…",
          "choix": ["8,5 m (28 ft)", "1 m (3 ft)", "50 m (165 ft)", "100 m (330 ft)"],
          "reponse": 0,
          "explication": "Dans les basses couches, la pression diminue d'environ 1 hPa tous les 28 ft (8,5 m). Une erreur de calage de 10 hPa fausse donc l'altitude lue d'environ 280 ft !",
          "difficulte": 3
        },
        {
          "id": "meteo-012",
          "question": "Le givrage en vol est le plus intense…",
          "choix": ["par air très sec et très froid (−40 °C)", "dans les nuages contenant de l'eau surfondue, entre 0 et −10 °C environ", "uniquement au sol", "au-dessus de la tropopause"],
          "reponse": 1,
          "explication": "L'eau surfondue (liquide malgré une température négative) gèle instantanément à l'impact sur l'avion. Le risque est maximal entre 0 et −10 °C environ, surtout dans les nuages cumuliformes à fort contenu en eau.",
          "difficulte": 3
        },
        {
          "id": "meteo-013",
          "question": "Le point de rosée est…",
          "choix": ["la température à laquelle l'air devient saturé en vapeur d'eau", "l'heure de formation de la rosée", "la pression de condensation", "l'altitude de la base des nuages"],
          "reponse": 0,
          "explication": "En refroidissant, l'air atteint la saturation à la température du point de rosée : la vapeur d'eau se condense. Un écart faible entre température et point de rosée annonce brume ou brouillard probable.",
          "difficulte": 2
        },
        {
          "id": "meteo-014",
          "question": "L'effet de foehn désigne…",
          "choix": ["un vent froid et humide en montagne", "un air asséché et réchauffé descendant sous le vent d'un relief", "une brise côtière", "un courant-jet d'altitude"],
          "reponse": 1,
          "explication": "L'air humide se soulève au vent du relief (nuages, précipitations), puis redescend de l'autre côté en se comprimant : il arrive plus sec et plus chaud. Ciel dégagé mais turbulences possibles sous le vent des montagnes.",
          "difficulte": 2
        },
        {
          "id": "meteo-015",
          "question": "Quelle est la différence entre un METAR et un TAF ?",
          "choix": ["Aucune, ce sont deux noms du même message", "Le METAR est une observation, le TAF une prévision d'aérodrome", "Le METAR est une prévision, le TAF une observation", "Le TAF ne concerne que le vent"],
          "reponse": 1,
          "explication": "Le METAR est un message d'observation météo d'aérodrome, émis régulièrement (toutes les 30 min ou 1 h). Le TAF est une prévision d'aérodrome valable plusieurs heures. Le pilote consulte les deux avant le vol.",
          "difficulte": 2
        }
      ]
    },
    {
      "categorie": "navigation",
      "questions": [
        {
          "id": "nav-001",
          "question": "La déclinaison magnétique est l'angle entre…",
          "choix": ["le cap et la route", "le nord vrai (géographique) et le nord magnétique", "la trajectoire et l'horizon", "le méridien et le parallèle"],
          "reponse": 1,
          "explication": "La déclinaison est l'angle entre le nord géographique et le nord magnétique en un lieu donné. Elle est indiquée sur les cartes et permet de convertir cap vrai et cap magnétique.",
          "difficulte": 2
        },
        {
          "id": "nav-002",
          "question": "Un mille nautique (NM) vaut…",
          "choix": ["1 000 m", "1 609 m", "1 852 m", "2 000 m"],
          "reponse": 2,
          "explication": "1 NM = 1 852 m, soit la longueur d'une minute d'arc de méridien. C'est l'unité de distance de référence en aéronautique et en marine.",
          "difficulte": 1
        },
        {
          "id": "nav-003",
          "question": "Un avion volant à 120 kt parcourt…",
          "choix": ["120 km en 1 heure", "120 NM en 1 heure, soit environ 222 km", "12 NM en 1 heure", "120 NM en 30 minutes"],
          "reponse": 1,
          "explication": "1 nœud (kt) = 1 NM/h. À 120 kt, l'avion parcourt 120 NM/h ≈ 222 km/h, soit 2 NM par minute — une base de calcul mental très utilisée en navigation.",
          "difficulte": 1
        },
        {
          "id": "nav-004",
          "question": "La carte de référence pour le vol VFR en France est…",
          "choix": ["la carte routière Michelin", "la carte OACI au 1/500 000", "la carte IGN au 1/25 000", "une carte marine"],
          "reponse": 1,
          "explication": "La carte OACI au 1/500 000 (1 cm = 5 km) représente relief, espaces aériens, aérodromes et obstacles : c'est la carte de navigation à vue de référence en France.",
          "difficulte": 1
        },
        {
          "id": "nav-005",
          "question": "Un niveau de vol (FL) correspond à une altitude-pression lue avec le calage…",
          "choix": ["QNH", "QFE", "1013,25 hPa", "celui du terrain le plus proche"],
          "reponse": 2,
          "explication": "Le niveau de vol est une altitude-pression, lue altimètre calé sur 1013,25 hPa, exprimée en centaines de pieds : FL 65 = 6 500 ft à ce calage. Tous les avions utilisent la même référence, ce qui garantit leur espacement vertical.",
          "difficulte": 2
        },
        {
          "id": "nav-006",
          "question": "En VFR, avec une route magnétique de 090°, la règle semi-circulaire impose un niveau…",
          "choix": ["pair + 500 ft (ex : FL 45, FL 65)", "impair + 500 ft (ex : FL 35, FL 55)", "pair exact (ex : FL 40, FL 60)", "libre, sans contrainte"],
          "reponse": 1,
          "explication": "Route magnétique de 000° à 179° : niveaux impairs + 500 ft (FL 35, 55, 75…). De 180° à 359° : niveaux pairs + 500 ft (FL 45, 65, 85…). Cette règle sépare les flux de sens opposés.",
          "difficulte": 3
        },
        {
          "id": "nav-007",
          "question": "Que signifie le sigle VFR ?",
          "choix": ["Very Fast Rules", "Visual Flight Rules (règles de vol à vue)", "Vertical Flight Radar", "Voler France Régions"],
          "reponse": 1,
          "explication": "VFR = Visual Flight Rules : le pilote assure lui-même la prévention des collisions et le suivi de sa navigation grâce aux références visuelles extérieures, dans des conditions météo minimales (VMC).",
          "difficulte": 1
        },
        {
          "id": "nav-008",
          "question": "Entre un avion motorisé et un planeur convergeant au même niveau, qui a la priorité ?",
          "choix": ["L'avion, car il est plus rapide", "Le planeur", "Celui qui est le plus haut", "Aucun des deux"],
          "reponse": 1,
          "explication": "La règle générale : le moins manœuvrant est prioritaire. Les avions motorisés cèdent le passage aux dirigeables, planeurs et ballons ; les planeurs cèdent aux ballons.",
          "difficulte": 2
        },
        {
          "id": "nav-009",
          "question": "Deux avions arrivent face à face au même niveau. Que doivent-ils faire ?",
          "choix": ["Chacun oblique à droite", "Chacun oblique à gauche", "Le plus rapide passe au-dessus", "Le plus lent fait demi-tour"],
          "reponse": 0,
          "explication": "En cas de rapprochement de face, chaque pilote doit obliquer vers sa droite. C'est l'une des règles de l'air fondamentales pour éviter les abordages.",
          "difficulte": 1
        },
        {
          "id": "nav-010",
          "question": "Quel code transpondeur signale une situation de détresse ?",
          "choix": ["7000", "7500", "7600", "7700"],
          "reponse": 3,
          "explication": "7700 = détresse, 7600 = panne radio, 7500 = intervention illicite (détournement). 7000 est le code VFR standard en France quand aucun code spécifique n'est assigné.",
          "difficulte": 2
        },
        {
          "id": "nav-011",
          "question": "Hors agglomération et hors rassemblement de personnes, la hauteur minimale de survol en VFR est de…",
          "choix": ["50 m (150 ft)", "150 m (500 ft)", "300 m (1 000 ft)", "600 m (2 000 ft)"],
          "reponse": 1,
          "explication": "En dehors des villes et des rassemblements, un avion en VFR doit voler à au moins 150 m (500 ft) du sol ou de tout obstacle. Au-dessus des agglomérations, les minima sont plus élevés.",
          "difficulte": 2
        },
        {
          "id": "nav-012",
          "question": "Une piste porte le numéro 27. Son orientation magnétique est proche de…",
          "choix": ["027°", "270°", "27°Est", "207°"],
          "reponse": 1,
          "explication": "Le numéro de piste est son orientation magnétique arrondie à la dizaine de degrés, divisée par 10 : piste 27 ≈ 270° (ouest). La même bande de bitume s'appelle 09 dans l'autre sens (090°).",
          "difficulte": 1
        },
        {
          "id": "nav-013",
          "question": "Avec un vent arrière de 20 kt, la vitesse sol d'un avion volant à 100 kt de vitesse propre est…",
          "choix": ["80 kt", "100 kt", "120 kt", "inchangée"],
          "reponse": 2,
          "explication": "La vitesse sol = vitesse propre ± composante de vent : le vent arrière pousse l'avion, qui parcourt 120 NM/h par rapport au sol. Face au vent, il ne ferait que 80 kt sol.",
          "difficulte": 1
        },
        {
          "id": "nav-014",
          "question": "La dérive est l'angle entre…",
          "choix": ["le nord vrai et le nord magnétique", "le cap de l'avion et sa route réellement suivie", "la piste et le vent", "l'assiette et la pente"],
          "reponse": 1,
          "explication": "Le vent traversier déporte l'avion : sa route (trajectoire sol) diffère de son cap (direction du nez). Cet angle est la dérive, que le pilote corrige en prenant un cap « dans le vent ».",
          "difficulte": 2
        },
        {
          "id": "nav-015",
          "question": "La latitude d'un point est mesurée par rapport…",
          "choix": ["au méridien de Greenwich", "à l'équateur, de 0 à 90° vers le nord ou le sud", "au pôle Nord", "à la ligne de changement de date"],
          "reponse": 1,
          "explication": "La latitude se compte de 0° (équateur) à 90° (pôles), nord ou sud. La longitude se compte de 0° (méridien de Greenwich) à 180°, est ou ouest. Paris est environ à 48°51'N, 2°21'E.",
          "difficulte": 1
        }
      ]
    },
    {
      "categorie": "histoire",
      "questions": [
        {
          "id": "hist-001",
          "question": "Le 9 octobre 1890, Clément Ader réussit avec l'Éole…",
          "choix": ["la traversée de la Manche", "le premier décollage d'un engin motorisé plus lourd que l'air", "le premier vol en ballon", "le premier looping"],
          "reponse": 1,
          "explication": "L'Éole de Clément Ader, propulsé par un moteur à vapeur, quitte le sol sur quelques dizaines de mètres à Armainvilliers. C'est un décollage historique, mais pas encore un vol contrôlé et soutenu.",
          "difficulte": 2
        },
        {
          "id": "hist-002",
          "question": "Le premier vol motorisé, contrôlé et soutenu de l'histoire est réalisé le 17 décembre 1903 par…",
          "choix": ["Louis Blériot", "Clément Ader", "les frères Wright", "Santos-Dumont"],
          "reponse": 2,
          "explication": "À Kitty Hawk (Caroline du Nord), Orville Wright vole 12 secondes sur environ 36 m avec le Flyer. Quatre vols sont réalisés ce jour-là, le meilleur atteignant 260 m.",
          "difficulte": 1
        },
        {
          "id": "hist-003",
          "question": "Qui traverse la Manche en avion pour la première fois, le 25 juillet 1909 ?",
          "choix": ["Roland Garros", "Louis Blériot", "Henri Farman", "Adolphe Pégoud"],
          "reponse": 1,
          "explication": "Louis Blériot relie Calais à Douvres en 37 minutes sur son Blériot XI, monoplan à moteur Anzani de 25 ch. Cet exploit démontre que l'avion peut franchir les frontières naturelles.",
          "difficulte": 1
        },
        {
          "id": "hist-004",
          "question": "En 1913, Roland Garros est le premier à traverser en avion…",
          "choix": ["l'Atlantique", "la Méditerranée", "les Andes", "le Sahara"],
          "reponse": 1,
          "explication": "Le 23 septembre 1913, Roland Garros relie Fréjus (France) à Bizerte (Tunisie) : première traversée de la Méditerranée, presque 8 heures de vol au-dessus de la mer sur un Morane-Saulnier.",
          "difficulte": 2
        },
        {
          "id": "hist-005",
          "question": "En mai 1927, Charles Lindbergh réalise…",
          "choix": ["le premier tour du monde en avion", "la première traversée de l'Atlantique nord en solitaire et sans escale, de New York à Paris", "le premier vol au-dessus du pôle Nord", "le premier vol supersonique"],
          "reponse": 1,
          "explication": "À bord du Spirit of St. Louis, Lindbergh relie New York au Bourget en environ 33 h 30, seul et sans escale. Une foule immense l'accueille à Paris le 21 mai 1927.",
          "difficulte": 1
        },
        {
          "id": "hist-006",
          "question": "Le 12-13 mai 1930, Jean Mermoz réussit pour l'Aéropostale…",
          "choix": ["la première liaison postale aérienne France-Angleterre", "la première traversée commerciale de l'Atlantique sud", "le premier vol de nuit", "la première liaison Paris-Tokyo"],
          "reponse": 1,
          "explication": "Sur l'hydravion Latécoère 28 « Comte-de-La-Vaulx », Mermoz relie Saint-Louis du Sénégal à Natal (Brésil) : le courrier traverse désormais l'Atlantique sud par les airs. Mermoz disparaît en mer en 1936 sur la Croix-du-Sud.",
          "difficulte": 2
        },
        {
          "id": "hist-007",
          "question": "Antoine de Saint-Exupéry fut à la fois écrivain et…",
          "choix": ["constructeur d'avions", "pilote de l'Aéropostale", "ingénieur motoriste", "contrôleur aérien"],
          "reponse": 1,
          "explication": "Pilote de ligne de l'Aéropostale (Toulouse-Casablanca-Dakar, puis Amérique du Sud), il a tiré de cette expérience des œuvres majeures : Courrier Sud, Vol de nuit, Terre des hommes. Il disparaît en mission en juillet 1944.",
          "difficulte": 1
        },
        {
          "id": "hist-008",
          "question": "En 1921, l'aviatrice Adrienne Bolland est la première femme à franchir…",
          "choix": ["la Manche", "la cordillère des Andes", "l'Atlantique", "l'Himalaya"],
          "reponse": 1,
          "explication": "Le 1er avril 1921, sur un fragile Caudron G.3 dépourvu d'oxygène, Adrienne Bolland traverse les Andes entre l'Argentine et le Chili, à plus de 4 000 m d'altitude.",
          "difficulte": 3
        },
        {
          "id": "hist-009",
          "question": "Le premier avion à réaction à voler, en août 1939, est…",
          "choix": ["le Messerschmitt Bf 109", "le Heinkel He 178", "le Gloster Meteor", "le MiG-15"],
          "reponse": 1,
          "explication": "Le Heinkel He 178, équipé du turboréacteur de Hans von Ohain, vole le 27 août 1939 en Allemagne. L'Anglais Frank Whittle avait breveté le principe du turboréacteur dès 1930.",
          "difficulte": 3
        },
        {
          "id": "hist-010",
          "question": "Le 14 octobre 1947, Chuck Yeager franchit pour la première fois…",
          "choix": ["l'Atlantique en jet", "le mur du son, à bord du Bell X-1", "la limite de l'espace", "le cap des 1 000 km/h en piqué"],
          "reponse": 1,
          "explication": "Largué depuis un B-29, le Bell X-1 « Glamorous Glennis » à moteur-fusée dépasse Mach 1 en palier. Le « mur du son », réputé infranchissable, est vaincu.",
          "difficulte": 1
        },
        {
          "id": "hist-011",
          "question": "Le premier satellite artificiel de la Terre, lancé le 4 octobre 1957, s'appelle…",
          "choix": ["Explorer 1", "Spoutnik 1", "Vostok 1", "Telstar"],
          "reponse": 1,
          "explication": "Spoutnik 1, lancé par l'URSS, est une sphère de 58 cm émettant un simple « bip-bip » radio. Son lancement déclenche la course à l'espace entre l'URSS et les États-Unis.",
          "difficulte": 1
        },
        {
          "id": "hist-012",
          "question": "Le 12 avril 1961, Youri Gagarine devient…",
          "choix": ["le premier homme à marcher sur la Lune", "le premier homme dans l'espace", "le premier pilote supersonique", "le premier cosmonaute à sortir dans le vide spatial"],
          "reponse": 1,
          "explication": "À bord de Vostok 1, Gagarine effectue une révolution complète autour de la Terre en 108 minutes. La première sortie extravéhiculaire sera l'œuvre d'Alexeï Leonov en 1965.",
          "difficulte": 1
        },
        {
          "id": "hist-013",
          "question": "Lors de la mission Apollo 11 (juillet 1969), qui marche sur la Lune ?",
          "choix": ["Neil Armstrong et Michael Collins", "Neil Armstrong et Buzz Aldrin", "Buzz Aldrin et Michael Collins", "John Glenn et Neil Armstrong"],
          "reponse": 1,
          "explication": "Armstrong puis Aldrin foulent la mer de la Tranquillité le 21 juillet 1969 (heure française), pendant que Michael Collins reste en orbite lunaire dans le module de commande Columbia.",
          "difficulte": 1
        },
        {
          "id": "hist-014",
          "question": "Le Concorde, avion de ligne supersonique franco-britannique, volait en croisière à environ…",
          "choix": ["Mach 0,8", "Mach 1,2", "Mach 2", "Mach 3,5"],
          "reponse": 2,
          "explication": "Premier vol le 2 mars 1969 à Toulouse, service commercial de 1976 à 2003 : le Concorde croisait à Mach 2 (environ 2 150 km/h) à près de 18 000 m, reliant Paris à New York en 3 h 30.",
          "difficulte": 1
        },
        {
          "id": "hist-015",
          "question": "Le premier lanceur européen Ariane 1 a décollé pour la première fois…",
          "choix": ["de Cap Canaveral en 1969", "de Kourou (Guyane) le 24 décembre 1979", "de Baïkonour en 1975", "de Toulouse en 1983"],
          "reponse": 1,
          "explication": "Ariane 1 s'élance du Centre spatial guyanais de Kourou fin 1979, donnant à l'Europe un accès indépendant à l'espace. La famille Ariane deviendra leader mondial du lancement de satellites commerciaux.",
          "difficulte": 2
        }
      ]
    },
    {
      "categorie": "anglais",
      "questions": [
        {
          "id": "angl-001",
          "question": "Dans l'alphabet aéronautique international, la lettre M se dit…",
          "choix": ["Mama", "Mike", "Metro", "March"],
          "reponse": 1,
          "explication": "Alphabet OTAN/OACI : Alpha, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.",
          "difficulte": 1
        },
        {
          "id": "angl-002",
          "question": "Le message radio « Mayday, Mayday, Mayday » signifie…",
          "choix": ["une demande de mise en route", "une situation de détresse", "un simple appel radio", "une demande de météo"],
          "reponse": 1,
          "explication": "« Mayday » (de la phrase française « m'aider »), répété trois fois, signale une détresse : danger grave et imminent nécessitant une assistance immédiate. Il a priorité absolue sur toutes les autres communications.",
          "difficulte": 1
        },
        {
          "id": "angl-003",
          "question": "Le message « Pan Pan, Pan Pan, Pan Pan » indique…",
          "choix": ["une panne totale des moteurs", "une situation d'urgence, sans danger immédiat de perte de l'aéronef", "une erreur de fréquence", "un exercice militaire"],
          "reponse": 1,
          "explication": "« Pan Pan » (du français « panne ») signale une situation urgente concernant la sécurité de l'aéronef ou d'une personne, mais sans détresse immédiate — un cran en dessous du Mayday.",
          "difficulte": 2
        },
        {
          "id": "angl-004",
          "question": "En phraséologie, « Roger » signifie…",
          "choix": ["oui", "j'ai bien reçu votre message", "j'arrive", "demande refusée"],
          "reponse": 1,
          "explication": "« Roger » veut simplement dire « j'ai reçu votre transmission ». Il ne vaut ni oui ni non : pour approuver, le contrôleur ou le pilote utilise « affirm », pour refuser « negative ».",
          "difficulte": 2
        },
        {
          "id": "angl-005",
          "question": "Que signifie « Wilco » ?",
          "choix": ["Je répète le message", "Bien reçu et je vais exécuter vos instructions (will comply)", "Attendez", "Message pour vous"],
          "reponse": 1,
          "explication": "« Wilco » est la contraction de « will comply » : j'ai compris votre message et je vais m'y conformer. Il est plus complet que « Roger », qui ne signifie que la bonne réception.",
          "difficulte": 2
        },
        {
          "id": "angl-006",
          "question": "Le mot anglais « runway » désigne…",
          "choix": ["le hangar", "la piste", "le taxiway", "la tour de contrôle"],
          "reponse": 1,
          "explication": "Runway = piste (d'envol et d'atterrissage). Taxiway = voie de circulation, apron = aire de stationnement, control tower = tour de contrôle.",
          "difficulte": 1
        },
        {
          "id": "angl-007",
          "question": "« Cleared for take-off » signifie…",
          "choix": ["autorisé au roulage", "autorisé au décollage", "autorisé à l'atterrissage", "quittez la fréquence"],
          "reponse": 1,
          "explication": "« Cleared for take-off » = autorisé au décollage. À l'arrivée, on entendra « cleared to land » (autorisé à l'atterrissage). Le mot « take-off » n'est employé que pour la clairance elle-même, pour éviter toute confusion.",
          "difficulte": 1
        },
        {
          "id": "angl-008",
          "question": "« Landing gear » se traduit par…",
          "choix": ["les volets d'atterrissage", "le train d'atterrissage", "les feux d'atterrissage", "la checklist d'atterrissage"],
          "reponse": 1,
          "explication": "Landing gear (ou undercarriage) = train d'atterrissage. « Gear down » = train sorti, « gear up » = train rentré. Les volets se disent « flaps ».",
          "difficulte": 1
        },
        {
          "id": "angl-009",
          "question": "Un pilote annonce « going around ». Que fait-il ?",
          "choix": ["Il fait demi-tour vers son terrain de départ", "Il remet les gaz et interrompt son atterrissage", "Il fait un tour de piste supplémentaire au sol", "Il contourne un orage"],
          "reponse": 1,
          "explication": "« Go around » = remise de gaz : le pilote interrompt l'approche ou l'atterrissage, remet la puissance et reprend de l'altitude pour refaire un circuit. C'est une manœuvre normale de sécurité.",
          "difficulte": 2
        },
        {
          "id": "angl-010",
          "question": "Le mot « rudder » désigne…",
          "choix": ["l'aileron", "la gouverne de profondeur", "la gouverne de direction", "le compensateur"],
          "reponse": 2,
          "explication": "Rudder = gouverne de direction, elevator = gouverne de profondeur, ailerons = ailerons, trim = compensateur, wing = aile. Vocabulaire à connaître pour lire la documentation anglophone.",
          "difficulte": 2
        },
        {
          "id": "angl-011",
          "question": "L'unité de vitesse « knot » (kt) correspond à…",
          "choix": ["1 km/h", "1 mile terrestre par heure", "1 mille nautique par heure", "1 m/s"],
          "reponse": 2,
          "explication": "1 knot = 1 nautical mile per hour = 1,852 km/h. En anglais aéronautique, les vitesses s'expriment en knots, les altitudes en feet (pieds) et les distances en nautical miles.",
          "difficulte": 1
        },
        {
          "id": "angl-012",
          "question": "« Holding point » désigne…",
          "choix": ["le parking avions", "le point d'attente avant la piste", "le point de report en vol", "la zone d'avitaillement"],
          "reponse": 1,
          "explication": "Le holding point est le point d'attente au sol, avant l'entrée de piste, où l'avion s'arrête tant qu'il n'a pas reçu l'autorisation de s'aligner (« line up ») ou de décoller.",
          "difficulte": 2
        },
        {
          "id": "angl-013",
          "question": "Dans un METAR, le phénomène « TS » (thunderstorm) désigne…",
          "choix": ["une tempête de sable", "un orage", "de la neige", "du brouillard givrant"],
          "reponse": 1,
          "explication": "Thunderstorm = orage (TS dans les messages météo codés). Autres abréviations utiles : RA = rain (pluie), SN = snow (neige), FG = fog (brouillard), BR = mist (brume).",
          "difficulte": 2
        },
        {
          "id": "angl-014",
          "question": "En radiotéléphonie, le chiffre 9 se prononce…",
          "choix": ["nine", "niner", "nueve", "neuf"],
          "reponse": 1,
          "explication": "Le 9 se prononce « niner » pour éviter la confusion avec « nein » (non en allemand) et avec le chiffre 5 (« five »). De même, 3 se dit « tree » et 1000 « tousand ».",
          "difficulte": 2
        },
        {
          "id": "angl-015",
          "question": "L'instruction « Squawk 7000 » demande au pilote de…",
          "choix": ["contacter la tour", "afficher le code 7000 sur son transpondeur", "monter au niveau 70", "réduire sa vitesse à 70 kt"],
          "reponse": 1,
          "explication": "« Squawk » signifie afficher un code sur le transpondeur, l'équipement qui permet au radar du contrôle aérien d'identifier l'avion. 7000 est le code VFR par défaut en Europe.",
          "difficulte": 2
        }
      ]
    }
  ]
}
;
