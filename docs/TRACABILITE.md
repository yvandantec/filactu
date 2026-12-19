# Matrice de traçabilité

> Générée par `npm run trace` — lots livrés : V0.1, V0.1.2, V0.1.3, V0.2, V0.3, V0.3.1, V0.3.2, V0.3.4, V0.4, V0.4.1, V0.4.2, V1.0, V1.0.1, V1.1, V1.2, V1.3, V1.4, V1.4.1, V1.5, V1.5.1, V1.6, V1.6.1. Ne pas modifier à la main.

| Exigence | Lot livré | Tests | Statut |
|---|---|---|---|
| **EXG-001** Au premier lancement sur un appareil, l'appli demande la clé GitHub et le nom du dépôt de données. | oui | 5 | ✅ couverte |
| **EXG-002** La clé est mémorisée sur l'appareil et peut être effacée depuis les réglages (« Déconnecter cet appareil »). | oui | 1 | ✅ couverte |
| **EXG-004** Appli Android à installer (APK) qui affiche FilActu et ouvre chaque article directement dans le navigateur par défaut du téléphone (Brave…), sans onglet intégré ni menu de choix. | oui | 2 | ✅ couverte |
| **EXG-003** L'appli s'installe sur Android (téléphone et tablette) et sur PC (Chrome/Edge). | oui | 1 | ✅ couverte |
| **EXG-083** L'icône de l'appli reprend l'identité « tableau » (DESIGN.md) : ~~fond encre, fil clair, ondes en jaune signal~~ (couleurs remplacées par EXG-085) ; plus aucune trace de l'ancien vert. | oui | 2 | ✅ couverte |
| **EXG-085** L'icône de l'appli est claire et colorée (demande du 2026-11-08, « trop noire ») : fond jaune signal `#FFCF3A`, ondes en bleu `#2C6BED`, fil et point en encre `#12161C`. | oui | 2 | ✅ couverte |
| **EXG-086** Le nom « FilActu » affiché à côté du logo reprend les couleurs du logo (demande du 2026-11-08) : « Fil » en bleu, « Actu » dans la couleur normale du texte (blanc sur fond sombre, noir sur fond clair). | oui | 1 | ✅ couverte |
| **EXG-010** Importer un fichier OPML (export Feedly). | oui | 5 | ✅ couverte |
| **EXG-011** Ajouter un abonnement par URL de fil ou de site, avec un nom facultatif, et le ranger dans une catégorie existante ou nouvelle. | oui | 9 | ✅ couverte |
| **EXG-012** Renommer, déplacer (changer de catégorie), désabonner un fil. | oui | 6 | ✅ couverte |
| **EXG-013** Créer, renommer, réordonner, supprimer une catégorie. | oui | 12 | ✅ couverte |
| **EXG-017** Accepter les adresses de pages YouTube (playlist, chaîne) comme abonnements. | oui | 5 | ✅ couverte |
| **EXG-018** Proposer automatiquement une icône d'après le nom de la catégorie. | oui | 5 | ✅ couverte |
| **EXG-016** Associer une icône à une catégorie. | oui | 4 | ✅ couverte |
| **EXG-014** Exporter les abonnements en OPML. | oui | 1 | ✅ couverte |
| **EXG-089** Dans l'appli Android, *Exporter en OPML* enregistre vraiment le fichier (demande du 2026-11-11 : « je ne retrouve pas le fichier »). | oui | 5 | ✅ couverte |
| **EXG-015** Signaler les fils en erreur. | oui | 2 | ✅ couverte |
| **EXG-019** Un fil en erreur s'explique en mots simples. | oui | 1 | ✅ couverte |
| **EXG-020** Volet de navigation avec : Aujourd'hui, Tous les articles, À lire plus tard, puis les catégories dépliables contenant leurs fils. | oui | 3 | ✅ couverte |
| **EXG-021** Disposition adaptée à l'écran. | oui | 1 | ✅ couverte |
| **EXG-022** En-tête de liste : nom de la vue, nombre de non-lus, boutons *Tout marquer comme lu*, *Changer d'affichage*, *Actualiser*, *Rechercher*. | oui | 1 | ✅ couverte |
| **EXG-023** Les articles sont triés du plus récent au plus ancien ; l'option « plus ancien d'abord » est disponible par vue. | oui | 2 | ✅ couverte |
| **EXG-024** Filtre « non lus seulement » / « tous ». | oui | 1 | ✅ couverte |
| **EXG-090** Sur écran tactile (appli Android, téléphone, tablette), on peut changer de catégorie en glissant le doigt sur la liste (demande du 2026-11-14). Un réglage choisit ce que fait le glissement sur la liste : *Marquer lu / À lire plus tard* (comportement d'avant, par défaut, EXG-042, EXG-050) ou *Changer de catégorie*. | oui | 7 | ✅ couverte |
| **EXG-091** Le nom du fichier d'export OPML porte la date du jour de l'export, au format AAAA.MM.JJ, juste avant l'extension (demande du 2026-11-21). | oui | 3 | ✅ couverte |
| **EXG-030** Trois affichages : Titres (une ligne par article : source, titre — renvoyé à la ligne s'il est long, jamais coupé —, âge), Magazine (source et fraîcheur sur une ligne, titre en entier dessous, vignette à droite — voir EXG-039), Cartes (grille, grande image, titre, fil, fraîcheur). | oui | 5 | ✅ couverte |
| **EXG-037** Taille du texte des articles réglable sur 3 niveaux : Petit, Normal, Grand. | oui | 2 | ✅ couverte |
| **EXG-038** Sur Android, choisir le navigateur qui ouvre les articles (Brave, Firefox, Edge, Samsung Internet, Chrome), au lieu de l'onglet intégré de Chrome. | oui | 7 | ✅ couverte |
| **EXG-039** En affichage Magazine, le titre est l'élément le plus lisible de chaque article et la source se reconnaît d'un coup d'œil. | oui | 2 | ✅ couverte |
| **EXG-036** Option « Afficher le début de l'article », réglée séparément pour les grands écrans (PC, tablette paysage : activée par défaut, version riche) et les petits écrans (téléphone, tablette portrait : désactivée par défaut, version compacte). | oui | 4 | ✅ couverte |
| **EXG-031** Résumé de chaque article : texte brut sans HTML, environ 400 caractères maximum, coupé au mot. | oui | 5 | ✅ couverte |
| **EXG-032** En affichage Titres, un appui long (mobile) ou le survol (PC) montre le résumé. | oui | 1 | ✅ couverte |
| **EXG-033** Un clic sur un article l'ouvre dans le navigateur par défaut (nouvel onglet sur PC). | oui | 1 | ✅ couverte |
| **EXG-034** Les articles lus sont affichés atténués. | oui | 1 | ✅ couverte |
| **EXG-035** Les images distantes sont chargées en différé (*lazy loading*), sans transmettre de référent. | oui | 1 | ✅ couverte |
| **EXG-040** Marquer lu à l'ouverture d'un article. | oui | 2 | ✅ couverte |
| **EXG-041** Marquer lu en défilant (réglable, activé par défaut). | oui | 2 | ✅ couverte |
| **EXG-042** Basculer lu/non lu manuellement sur un article. | oui | 2 | ✅ couverte |
| **EXG-043** *Tout marquer comme lu* sur la vue en cours (fil, catégorie, Aujourd'hui, Tous) avec le choix : tout, plus vieux qu'un jour, plus vieux qu'une semaine. | oui | 4 | ✅ couverte |
| **EXG-044** Les compteurs de non-lus se mettent à jour immédiatement. | oui | 1 | ✅ couverte |
| **EXG-045** En bas de la liste, un bouton marque comme lus tous les articles affichés sur la page. | oui | 2 | ✅ couverte |
| **EXG-046** Les boutons d'un article restent toujours à la même place, et le bouton lu / non lu se lit clairement. | oui | 1 | ✅ couverte |
| **EXG-047** La notification « Annuler » ne cache jamais une fenêtre ouverte. | oui | 1 | ✅ couverte |
| **EXG-050** Ajouter ou retirer un article de « À lire plus tard ». | oui | 3 | ✅ couverte |
| **EXG-051** Les articles mis de côté sont conservés sans limite de durée, même après la purge des 30 jours. | oui | 2 | ✅ couverte |
| **EXG-060** Rechercher dans les titres et résumés des articles conservés (30 jours + à lire plus tard), dans la vue courante ou partout. | oui | 3 | ✅ couverte |
| **EXG-061** Thème clair, sombre ou automatique (suit le système). | oui | 2 | ✅ couverte |
| **EXG-084** Dans l'appli Android, le thème « Automatique » suit le réglage clair ou sombre du téléphone. | oui | 1 | ✅ couverte |
| **EXG-062** Raccourcis clavier sur PC : `j`/`k` article suivant/précédent, `o` ou `Entrée` ouvrir, `m` lu/non lu, `s` à lire plus tard, `Maj+A` tout marquer lu, `r` actualiser, `/` rechercher, `v` changer d'affichage, `g a` Tous, `g t` Aujourd'hui, `?` aide. | oui | 1 | ✅ couverte |
| **EXG-063** Une recherche porte aussi sur les articles déjà lus. | oui | 2 | ✅ couverte |
| **EXG-070** Le collecteur récupère tous les fils actifs toutes les 15 minutes. | oui | 10 | ✅ couverte |
| **EXG-071** Le bouton *Actualiser* déclenche une collecte immédiate puis recharge les articles. | oui | 2 | ✅ couverte |
| **EXG-072** Les articles de plus de 30 jours sont purgés (hors « À lire plus tard »). | oui | 4 | ✅ couverte |
| **EXG-073** Chaque action (lu, favori, abonnement, préférence) est enregistrée localement tout de suite, puis envoyée au dépôt de données au plus tard 5 secondes après, ou dès que l'appli passe en arrière-plan. | oui | 2 | ✅ couverte |
| **EXG-074** Hors connexion, l'appli affiche les articles en cache et met les actions en file d'attente. | oui | 2 | ✅ couverte |
| **EXG-075** Écritures concurrentes depuis deux appareils. | oui | 3 | ✅ couverte |
| **EXG-076** Reprise sur un autre appareil. | oui | 1 | ✅ couverte |
| **EXG-078** À l'ouverture de l'appli (et à chaque actualisation automatique), une collecte est lancée si la dernière date de plus de 20 minutes. | oui | 2 | ✅ couverte |
| **EXG-079** Quand un nouvel article n'a pas d'image dans le fil, le collecteur va chercher l'image de partage déclarée par la page de l'article (`og:image`, à défaut `twitter:image` ou `link rel="image_src"`). | oui | 8 | ✅ couverte |
| **EXG-080** Une collecte se termine toujours avant la limite de 10 minutes imposée par GitHub, même après un gros import ou si des sites sont lents. | oui | 3 | ✅ couverte |
| **EXG-081** L'enregistrement d'une collecte résiste aux pannes passagères de GitHub. | oui | 1 | ✅ couverte |
| **EXG-082** Le bandeau « articles pas à jour » est écrit en langage courant et peut se fermer. | oui | 1 | ✅ couverte |
| **EXG-087** La collecte planifiée évite les minutes les plus demandées sur GitHub (demande du 2026-11-11 : bandeau « pas à jour » à chaque ouverture). | oui | 1 | ✅ couverte |
| **EXG-088** Après une demande de collecte (bouton *Actualiser* ou lancement automatique EXG-078), les nouveaux articles s'affichent dès que le robot a fini. | oui | 3 | ✅ couverte |
| **EXG-092** La collecte est relancée toutes les 15 minutes par un service de réveil extérieur à GitHub (demande du 2026-12-19 : bandeau « pas à jour » à chaque ouverture malgré EXG-087 ; GitHub ne lançait le robot que toutes les 3 à 6 heures). |  | 1 | ✅ couverte |
| **EXG-077** Pas de doublon. | oui | 6 | ✅ couverte |
| **ENF-01** Performance : affichage de la liste en moins de 1,5 s à l'ouverture sur un téléphone de milieu de gamme (articles en cache), défilement fluide avec 2 000 articles chargés. | oui | 2 | ✅ couverte |
| **ENF-02** Accessibilité : navigation complète au clavier, contrastes conformes RGAA/WCAG AA, libellés pour les lecteurs d'écran, zones tactiles d'au moins 44 px. | oui | 6 | ✅ couverte |
| **ENF-03** Sécurité : CSP stricte, aucun script tiers, contenu des fils toujours réduit à du texte brut, clé envoyée uniquement à `api.github.com`. | oui | 1 | ✅ couverte |
| **ENF-04** Confidentialité : aucune donnée personnelle (URL de fil, titre, lecture) dans le dépôt public ni dans ses journaux. | oui | 2 | ✅ couverte |
| **ENF-05** Coût : 0 € (GitHub gratuit). | oui | 1 | ✅ couverte |
| **ENF-06** Compatibilité : Chrome et Edge récents sur PC ; Chrome Android récent ; ~~Firefox PC (sans installation)~~ (retiré le 2026-11-05 : Firefox n'est pas utilisé). | oui | 1 | ✅ couverte |
| **ENF-07** Langue : interface en français. | oui | 1 | ✅ couverte |
| **ENF-08** Volume cible : jusqu'à 300 fils et 1 000 nouveaux articles par jour. | oui | 1 | ✅ couverte |

## Détail des tests

### ENF-01
- tests/e2e/perf.spec.ts › ENF-01 · avec 2 000 articles en cache, la liste s’affiche en moins de 1,5 s
- tests/e2e/perf.spec.ts › ENF-01 · le défilement reste fluide avec 2 000 articles chargés

### ENF-02
- tests/components/dialogs.test.tsx › ENF-02 · la fenêtre reçoit le focus à l’ouverture et le rend au bouton à la fermeture
- tests/components/dialogs.test.tsx › ENF-02 · Échap ferme la fenêtre
- tests/components/dialogs.test.tsx › ENF-02 · Tab ne sort pas de la fenêtre
- tests/e2e/a11y.spec.ts › ENF-02 · aucun problème d’accessibilité sérieux, thème ${scheme === 
- tests/e2e/a11y.spec.ts › ENF-02 · zones tactiles d’au moins 44 px sur écran tactile
- tests/e2e/a11y.spec.ts › ENF-02 · tout se fait au clavier, avec un repère de focus visible

### ENF-03
- tests/unit/text.test.ts › ENF-03 · seules les URL http(s) sont acceptées

### ENF-04
- tests/collector/collect.test.ts › DEC-03 · ENF-04 · les journaux ne contiennent ni adresse ni titre
- tests/unit/workflows.test.ts › DEC-03 · ENF-04 · la collecte écrit uniquement dans le dépôt de données

### ENF-05
- tests/unit/workflows.test.ts › ENF-05 · tout tourne sur les machines gratuites de GitHub

### ENF-06
- tests/e2e/v1.spec.ts › ENF-06 · l’appli démarre et s’utilise sans erreur sur l’écran testé

### ENF-07
- tests/e2e/v1.spec.ts › ENF-07 · l’interface est en français

### ENF-08
- tests/collector/collect.test.ts › ENF-08 · 300 fils et 6 000 articles sans image sont collectés en une fois

### EXG-001
- tests/e2e/setup.spec.ts › EXG-001 · une clé valide affiche les abonnements
- tests/e2e/setup.spec.ts › EXG-001 · une clé invalide est refusée avec un message clair
- tests/e2e/setup.spec.ts › EXG-001 · une clé sans droit d’écriture indique le droit manquant
- tests/e2e/setup.spec.ts › EXG-001 · un dépôt introuvable est signalé
- tests/e2e/v03.spec.ts › EXG-001 · la reconnexion fonctionne après une déconnexion

### EXG-002
- tests/e2e/setup.spec.ts › EXG-002 · la clé est mémorisée, puis effacée par « Déconnecter cet appareil »

### EXG-003
- tests/e2e/setup.spec.ts › EXG-003 · l’appli est installable (manifeste, icônes, service worker)

### EXG-004
- tests/e2e/android-app.spec.ts › EXG-004 · dans l’appli Android, liens normaux et réglage du navigateur masqué
- tests/unit/links.test.ts › EXG-004 · dans l’appli Android, les liens restent normaux et le réglage est masqué

### EXG-010
- tests/e2e/reader.spec.ts › EXG-010 · import du fichier OPML Feedly
- tests/unit/opml.test.ts › EXG-010 · lit un export Feedly : catégories et fils
- tests/unit/opml.test.ts › EXG-010 · un fil dans plusieurs catégories est rattaché à toutes
- tests/unit/opml.test.ts › EXG-010 · ré-importer le même OPML ne crée pas de doublon
- tests/unit/opml.test.ts › EXG-010 · un fichier qui n’est pas un OPML est refusé

### EXG-011
- tests/collector/collect.test.ts › EXG-011 · une adresse de site est résolue vers son fil
- tests/e2e/manage.spec.ts › EXG-011 · ajouter un abonnement dans une catégorie existante
- tests/e2e/manage.spec.ts › EXG-011 · une adresse déjà suivie est refusée
- tests/e2e/manage.spec.ts › EXG-011 · EXG-016 · ajouter un abonnement dans une nouvelle catégorie avec icône
- tests/unit/feed.test.ts › EXG-011 · découvre le fil annoncé par une page HTML
- tests/unit/subscriptions.test.ts › EXG-011 · ajouter un fil dans une catégorie existante
- tests/unit/subscriptions.test.ts › EXG-011 · ajouter un fil dans une nouvelle catégorie avec icône
- tests/unit/subscriptions.test.ts › EXG-011 · adresse invalide, doublon ou catégorie manquante refusés
- tests/unit/subscriptions.test.ts › EXG-011 · nom affiché : saisi, sinon trouvé par le collecteur, sinon le site

### EXG-012
- tests/e2e/v03.spec.ts › EXG-012 · renommer un fil et changer sa catégorie
- tests/e2e/v03.spec.ts › EXG-012 · un fil garde au moins une catégorie
- tests/e2e/v03.spec.ts › EXG-012 · se désabonner d’un fil
- tests/unit/v03.test.ts › EXG-012 · renommer et changer de catégories
- tests/unit/v03.test.ts › EXG-012 · un fil garde au moins une catégorie
- tests/unit/v03.test.ts › EXG-012 · se désabonner

### EXG-013
- tests/e2e/manage.spec.ts › EXG-013 · EXG-016 · créer une catégorie avec icône, la renommer, changer son icône, la réordonner
- tests/e2e/manage.spec.ts › EXG-013 · un nom de catégorie déjà pris est refusé
- tests/e2e/manage.spec.ts › EXG-013 · supprimer une catégorie non vide en déplaçant ses fils
- tests/e2e/manage.spec.ts › EXG-013 · supprimer une catégorie en se désabonnant de ses fils
- tests/unit/subscriptions.test.ts › EXG-013 · créer une catégorie (nom nettoyé, ordre en fin de liste)
- tests/unit/subscriptions.test.ts › EXG-013 · un nom vide ou déjà pris est refusé
- tests/unit/subscriptions.test.ts › EXG-013 · deux noms proches donnent des identifiants distincts
- tests/unit/subscriptions.test.ts › EXG-013 · renommer une catégorie
- tests/unit/subscriptions.test.ts › EXG-013 · réordonner
- tests/unit/subscriptions.test.ts › EXG-013 · supprimer en déplaçant les fils vers une autre catégorie
- tests/unit/subscriptions.test.ts › EXG-013 · supprimer en se désabonnant des fils (un fil rangé ailleurs reste)
- tests/unit/subscriptions.test.ts › EXG-013 · suppression : destination invalide refusée

### EXG-014
- tests/unit/opml.test.ts › EXG-014 · l’export se ré-importe sans perte

### EXG-015
- tests/collector/collect.test.ts › EXG-015 · les échecs consécutifs sont comptés puis remis à zéro
- tests/e2e/reader.spec.ts › EXG-020 · EXG-015 · volet : vues fixes, catégories dépliables, compteurs, fils en erreur

### EXG-016
- tests/components/dialogs.test.tsx › EXG-016 · choisir ou retirer une icône, le choix en cours est annoncé
- tests/e2e/manage.spec.ts › EXG-011 · EXG-016 · ajouter un abonnement dans une nouvelle catégorie avec icône
- tests/e2e/manage.spec.ts › EXG-013 · EXG-016 · créer une catégorie avec icône, la renommer, changer son icône, la réordonner
- tests/unit/subscriptions.test.ts › EXG-016 · associer, changer et retirer une icône

### EXG-017
- tests/collector/collect.test.ts › EXG-017 · une adresse de playlist YouTube est collectée via le fil officiel
- tests/unit/youtube.test.ts › EXG-017 · une playlist YouTube est convertie en fil
- tests/unit/youtube.test.ts › EXG-017 · une chaîne YouTube (/channel/UC…) est convertie en fil
- tests/unit/youtube.test.ts › EXG-017 · les autres adresses ne sont pas modifiées
- tests/unit/youtube.test.ts › EXG-017 · résumé et vignette d’une vidéo viennent de media:group

### EXG-018
- tests/e2e/v03.spec.ts › EXG-018 · icône proposée d’après le nom, et complétion des icônes manquantes
- tests/unit/v03.test.ts › EXG-018 · une icône est proposée d’après le nom de la catégorie
- tests/unit/v03.test.ts › EXG-018 · toutes les icônes proposées font partie de la palette
- tests/unit/v03.test.ts › EXG-018 · les catégories importées reçoivent une icône suggérée
- tests/unit/v03.test.ts › EXG-018 · compléter les icônes manquantes sans toucher aux autres

### EXG-019
- tests/e2e/v11.spec.ts › EXG-019 · un fil en erreur s’explique en mots simples

### EXG-020
- tests/e2e/reader.spec.ts › EXG-020 · EXG-015 · volet : vues fixes, catégories dépliables, compteurs, fils en erreur
- tests/unit/reading.test.ts › EXG-020 · vues Aujourd’hui, Tous, catégorie, fil, à lire plus tard
- tests/unit/reading.test.ts › EXG-020 · compteurs de non-lus par fil et par catégorie

### EXG-021
- tests/e2e/reader.spec.ts › EXG-021 · disposition adaptée à l’écran

### EXG-022
- tests/e2e/reader.spec.ts › EXG-022 · en-tête : nom de la vue, non-lus, actions

### EXG-023
- tests/e2e/v03.spec.ts › EXG-023 · plus anciens d’abord
- tests/unit/v03.test.ts › EXG-023 · tri du plus récent au plus ancien, ou l’inverse

### EXG-024
- tests/e2e/v03.spec.ts › EXG-024 · non lus seulement : l’article lu reste affiché jusqu’au changement de vue

### EXG-030
- tests/e2e/reader.spec.ts › EXG-030 · EXG-035 · affichage Magazine : titre, fil / fraîcheur, début de l’article en option
- tests/e2e/v03.spec.ts › EXG-030 · trois affichages, mémorisés par vue et synchronisés
- tests/unit/reading.test.ts › EXG-030 · âge lisible
- tests/unit/text.test.ts › EXG-030 · trouve la première image, en ignorant les pixels de suivi
- tests/unit/v03.test.ts › EXG-030 · EXG-036 · préférences synchronisées entre appareils (la plus récente gagne)

### EXG-031
- tests/e2e/reader.spec.ts › EXG-031 · le résumé est affiché en texte brut
- tests/unit/feed.test.ts › EXG-031 · le résumé est du texte brut, sans script ni balise
- tests/unit/text.test.ts › EXG-031 · décode les entités nommées et numériques
- tests/unit/text.test.ts › EXG-031 · retire scripts, styles, commentaires et balises
- tests/unit/text.test.ts › EXG-031 · coupe le résumé au mot, sans dépasser 400 caractères

### EXG-032
- tests/e2e/v03.spec.ts › EXG-032 · en affichage Titres, le résumé apparaît au survol ou à l’appui long

### EXG-033
- tests/e2e/reader.spec.ts › EXG-033 · EXG-034 · EXG-040 · EXG-044 · un clic ouvre l’article dans le navigateur et le marque lu

### EXG-034
- tests/e2e/reader.spec.ts › EXG-033 · EXG-034 · EXG-040 · EXG-044 · un clic ouvre l’article dans le navigateur et le marque lu

### EXG-035
- tests/e2e/reader.spec.ts › EXG-030 · EXG-035 · affichage Magazine : titre, fil / fraîcheur, début de l’article en option

### EXG-036
- tests/e2e/v03.spec.ts › EXG-036 · affichage compact : au moins 5 articles visibles sur un téléphone
- tests/e2e/v03.spec.ts › EXG-036 · début de l’article : affiché par défaut sur PC, masqué sur petit écran
- tests/e2e/v03.spec.ts › EXG-036 · l’option est réglée par type d’écran et synchronisée
- tests/unit/v03.test.ts › EXG-030 · EXG-036 · préférences synchronisées entre appareils (la plus récente gagne)

### EXG-037
- tests/e2e/v03.spec.ts › EXG-037 · trois tailles de texte, synchronisées par type d’écran
- tests/unit/links.test.ts › EXG-037 · trois niveaux, Normal par défaut

### EXG-038
- tests/e2e/v03.spec.ts › EXG-038 · sur Android, les articles s’ouvrent dans le navigateur choisi
- tests/e2e/v03.spec.ts › EXG-038 · réglage absent hors Android
- tests/unit/links.test.ts › EXG-038 · lien intent:// vers Brave avec retour à l’adresse normale
- tests/unit/links.test.ts › EXG-038 · seulement sur Android, et seulement si un navigateur est choisi
- tests/unit/links.test.ts › EXG-038 · adresses invalides laissées telles quelles
- tests/unit/links.test.ts › EXG-038 · liste des navigateurs proposés
- tests/unit/links.test.ts › EXG-038 · méthode 2 : écran de Brave visé directement (sans menu de choix)

### EXG-039
- tests/e2e/v12.spec.ts › EXG-039 · le titre est entier et le plus lisible, la source se reconnaît
- tests/e2e/v12.spec.ts › EXG-039 · sur téléphone, image d’au moins 112 × 84 et au moins 5 articles illustrés à l’écran

### EXG-040
- tests/e2e/reader.spec.ts › EXG-033 · EXG-034 · EXG-040 · EXG-044 · un clic ouvre l’article dans le navigateur et le marque lu
- tests/unit/reading.test.ts › EXG-040 · marquer lu puis non lu

### EXG-041
- tests/e2e/v03.spec.ts › EXG-041 · les articles sortis de l’écran par le haut sont marqués lus
- tests/e2e/v03.spec.ts › EXG-041 · réglage : ne pas marquer lu en défilant

### EXG-042
- tests/e2e/reader.spec.ts › EXG-042 · EXG-075 · une écriture en conflit est fusionnée et réessayée sans perte
- tests/e2e/v03.spec.ts › EXG-042 · EXG-050 · balayage : gauche = lu, droite = à lire plus tard

### EXG-043
- tests/e2e/reader.spec.ts › EXG-043 · tout marquer comme lu sur la vue, puis annuler
- tests/e2e/reader.spec.ts › EXG-043 · « plus vieux qu’un jour » ne touche pas aux articles récents
- tests/unit/reading.test.ts › EXG-043 · tout marquer lu couvre le fil, la catégorie ou tout
- tests/unit/v03.test.ts › EXG-043 · annuler un « tout marquer lu » remet les articles non lus

### EXG-044
- tests/e2e/reader.spec.ts › EXG-033 · EXG-034 · EXG-040 · EXG-044 · un clic ouvre l’article dans le navigateur et le marque lu

### EXG-045
- tests/e2e/manage.spec.ts › EXG-045 · le bouton de bas de page marque lus les articles affichés
- tests/unit/reading.test.ts › EXG-045 · marquer lus plusieurs articles d’un coup, sans toucher aux autres

### EXG-046
- tests/e2e/v11.spec.ts › EXG-046 · boutons d’article alignés, bouton lu / non lu lisible (thème ${scheme === 

### EXG-047
- tests/e2e/v11.spec.ts › EXG-047 · la notification « Annuler » ne cache pas les boutons d’une fenêtre

### EXG-050
- tests/e2e/v03.spec.ts › EXG-042 · EXG-050 · balayage : gauche = lu, droite = à lire plus tard
- tests/e2e/v03.spec.ts › EXG-050 · EXG-051 · à lire plus tard : ajout, liste dédiée, retrait
- tests/unit/v03.test.ts › EXG-050 · EXG-051 · à lire plus tard garde une copie de l’article, même purgé

### EXG-051
- tests/e2e/v03.spec.ts › EXG-050 · EXG-051 · à lire plus tard : ajout, liste dédiée, retrait
- tests/unit/v03.test.ts › EXG-050 · EXG-051 · à lire plus tard garde une copie de l’article, même purgé

### EXG-060
- tests/e2e/v03.spec.ts › EXG-060 · recherche sans accents, dans la vue ou partout
- tests/unit/v03.test.ts › EXG-060 · recherche insensible aux accents et à la casse, sur titre et résumé
- tests/unit/v03.test.ts › EXG-060 · recherche rapide sur 20 000 articles

### EXG-061
- tests/e2e/v03.spec.ts › EXG-061 · thème sombre au choix, synchronisé
- tests/e2e/v12.spec.ts › EXG-061 · thème sombre « tableau » et thème clair

### EXG-062
- tests/e2e/v03.spec.ts › EXG-062 · raccourcis clavier

### EXG-063
- tests/e2e/v11.spec.ts › EXG-063 · la recherche trouve aussi les articles déjà lus
- tests/e2e/v11.spec.ts › EXG-063 · sur téléphone, le champ de recherche occupe la barre du haut

### EXG-070
- tests/collector/collect.test.ts › EXG-070 · collecte RSS, Atom et RDF dans le fichier du jour
- tests/collector/collect.test.ts › EXG-070 · un fil en erreur ou trop lent ne bloque pas les autres
- tests/collector/collect.test.ts › EXG-070 · sans abonnements, la collecte se termine sans erreur
- tests/unit/feed.test.ts › EXG-070 · lit un fil RSS 2.0 (titre, lien, date, auteur, image)
- tests/unit/feed.test.ts › EXG-070 · ignore les articles dont le lien n
- tests/unit/feed.test.ts › EXG-070 · lit un fil Atom (liens relatifs, titre html, auteur)
- tests/unit/feed.test.ts › EXG-070 · lit un fil RSS 1.0 (RDF)
- tests/unit/feed.test.ts › EXG-070 · un document qui n’est pas un fil est rejeté
- tests/unit/items.test.ts › EXG-070 · date absente ou future → date de collecte
- tests/unit/workflows.test.ts › EXG-070 · la collecte est planifiée toutes les 15 minutes

### EXG-071
- tests/e2e/reader.spec.ts › EXG-071 · le bouton Actualiser demande une collecte
- tests/unit/workflows.test.ts › EXG-071 · la collecte peut être lancée à la demande (bouton Actualiser)

### EXG-072
- tests/collector/collect.test.ts › EXG-072 · les fichiers de plus de 30 jours sont supprimés
- tests/unit/items.test.ts › EXG-072 · les articles publiés il y a plus de 30 jours ne sont pas collectés
- tests/unit/items.test.ts › EXG-072 · fichiers journaliers expirés après 30 jours
- tests/unit/reading.test.ts › EXG-072 · les marques anciennes sont purgées

### EXG-073
- tests/e2e/reader.spec.ts › EXG-073 · EXG-076 · l’article lu est enregistré sur GitHub et retrouvé sur un autre appareil
- tests/unit/reading.test.ts › EXG-073 · seul le delta non envoyé est transmis

### EXG-074
- tests/e2e/v03.spec.ts › EXG-074 · hors connexion, les actions sont gardées puis envoyées au retour du réseau
- tests/e2e/v03.spec.ts › EXG-074 · les articles en cache restent lisibles sans réseau

### EXG-075
- tests/e2e/reader.spec.ts › EXG-042 · EXG-075 · une écriture en conflit est fusionnée et réessayée sans perte
- tests/unit/reading.test.ts › EXG-075 · la fusion de deux appareils ne perd rien
- tests/unit/reading.test.ts › EXG-075 · favoris et préférences : le plus récent gagne

### EXG-076
- tests/e2e/reader.spec.ts › EXG-073 · EXG-076 · l’article lu est enregistré sur GitHub et retrouvé sur un autre appareil

### EXG-077
- tests/collector/collect.test.ts › EXG-077 · une deuxième collecte n’ajoute aucun doublon (et respecte ETag)
- tests/unit/items.test.ts › EXG-077 · un article déjà vu (même guid) n’est pas ajouté deux fois, même republié
- tests/unit/items.test.ts › EXG-077 · même lien avec un guid différent = doublon
- tests/unit/items.test.ts › EXG-077 · l’index se reconstruit à partir des articles existants
- tests/unit/items.test.ts › EXG-077 · la liste fusionnée est triée et sans doublon
- tests/unit/text.test.ts › EXG-077 · identifiants stables et URL normalisées

### EXG-078
- tests/e2e/fraicheur.spec.ts › EXG-078 · à l’ouverture, une collecte est lancée si la dernière est trop ancienne
- tests/e2e/fraicheur.spec.ts › EXG-078 · pas de collecte inutile si la dernière est récente

### EXG-079
- tests/collector/collect.test.ts › EXG-079 · sans image dans le fil, l’image de partage de la page est retenue
- tests/collector/collect.test.ts › EXG-079 · seuls les articles nouveaux sont concernés
- tests/collector/collect.test.ts › EXG-079 · au plus 20 pages par fil et par collecte
- tests/collector/collect.test.ts › EXG-079 · une page trop lente est abandonnée sans bloquer la collecte
- tests/unit/text.test.ts › EXG-079 · lit og:image, quel que soit l’ordre des attributs
- tests/unit/text.test.ts › EXG-079 · résout les adresses relatives et décode les entités
- tests/unit/text.test.ts › EXG-079 · préfère og:image, puis twitter:image, puis link image_src
- tests/unit/text.test.ts › EXG-079 · refuse les adresses non http(s) et ignore le corps de la page

### EXG-080
- tests/collector/collect.test.ts › EXG-080 · passé le budget, les fils restants sont reportés sans erreur et ce qui est collecté est enregistré
- tests/collector/collect.test.ts › EXG-080 · les fils reportés passent en priorité à la collecte suivante
- tests/collector/collect.test.ts › EXG-080 · passé le budget, plus aucune page d’article n’est ouverte

### EXG-081
- tests/unit/workflows.test.ts › EXG-081 · l’enregistrement réessaie assez longtemps pendant une panne de GitHub

### EXG-082
- tests/e2e/v11.spec.ts › EXG-082 · le bandeau « articles pas à jour » est en langage courant et se ferme

### EXG-083
- tests/e2e/v13.spec.ts › EXG-083 · barre du navigateur aux couleurs du thème affiché
- tests/unit/v13.test.ts › EXG-083 · le logo et les couleurs de l’appli reprennent l’identité « tableau », sans l’ancien vert

### EXG-084
- tests/unit/v13.test.ts › EXG-084 · l’appli Android annonce au site le thème du téléphone et bascule avec lui

### EXG-085
- tests/e2e/v14.spec.ts › EXG-085 · les icônes installées sont jaunes avec des ondes bleues
- tests/unit/v14.test.ts › EXG-085 · l’icône a un fond jaune, des ondes bleues, un fil et un point encre, partout

### EXG-086
- tests/e2e/v141.spec.ts › EXG-086 · le nom FilActu reprend les couleurs du logo (thème ${scheme === 

### EXG-087
- tests/unit/workflows.test.ts › EXG-087 · la collecte évite les minutes 0, 15, 30 et 45

### EXG-088
- tests/e2e/fraicheur.spec.ts › EXG-088 · à l’ouverture, les articles arrivent dès que le robot a fini et le bandeau disparaît
- tests/e2e/fraicheur.spec.ts › EXG-088 · Actualiser affiche les nouveaux articles dès la fin de la collecte
- tests/e2e/fraicheur.spec.ts › EXG-088 · une seule demande de collecte à la fois

### EXG-089
- tests/e2e/export-android.spec.ts › EXG-089 · dans l’appli Android, l’export confie le fichier à l’appli
- tests/e2e/export-android.spec.ts › EXG-089 · une ancienne appli Android affiche un message au lieu de ne rien faire
- tests/e2e/export-android.spec.ts › EXG-089 · sur PC, l’export télécharge le fichier
- tests/unit/v151.test.ts › EXG-089 · le fichier exporté passe par l’appli Android, ou par le navigateur ailleurs
- tests/unit/v151.test.ts › EXG-089 · l’appli Android ouvre la fenêtre d’enregistrement et confirme

### EXG-090
- tests/e2e/v16.spec.ts › EXG-090 · glisser change de catégorie, en boucle, et le réglage est synchronisé
- tests/e2e/v16.spec.ts › EXG-090 · un défilement vertical ou un geste trop court ne change pas de catégorie
- tests/e2e/v16.spec.ts › EXG-090 · par défaut, glisser sur un article garde son rôle (lu / à lire plus tard)
- tests/e2e/v16.spec.ts › EXG-090 · sur PC (sans écran tactile), le réglage n’apparaît pas
- tests/unit/v16.test.ts › EXG-090 · catégorie suivante / précédente dans l’ordre du volet, en boucle
- tests/unit/v16.test.ts › EXG-090 · hors d’une catégorie : première vers la gauche, dernière vers la droite
- tests/unit/v16.test.ts › EXG-090 · sans catégorie, ou avec une seule, rien ne change

### EXG-091
- tests/e2e/export-android.spec.ts › EXG-091 · le fichier exporté porte la date du jour au format AAAA.MM.JJ
- tests/unit/v161.test.ts › EXG-091 · le nom du fichier d’export porte la date au format AAAA.MM.JJ avant l’extension
- tests/unit/v161.test.ts › EXG-091 · mois et jour sur deux chiffres, date locale de l’appareil

### EXG-092
- tests/unit/workflows.test.ts › EXG-092 · le service de réveil extérieur peut lancer la collecte sans paramètre
