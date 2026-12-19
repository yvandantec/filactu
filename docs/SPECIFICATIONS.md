# FilActu — Spécifications

> Version 1.0 — 2026-11-05 — lots **V0.1 à V1.0 livrés** (voir [TRACABILITE.md](TRACABILITE.md))
> Chaque exigence porte un identifiant (`EXG-…`). Les tests y font référence : voir [STRATEGIE-TESTS.md](STRATEGIE-TESTS.md).

## 1. Vision

FilActu est un lecteur de fils RSS personnel, inspiré de Feedly :

- une **seule application web installable** (PWA) qui s'utilise sur PC, sur téléphone et sur tablette Android ;
- un **robot GitHub** qui récupère les fils toutes les 15 minutes ;
- un **état synchronisé** (abonnements, articles lus, articles à lire plus tard) rangé dans un dépôt GitHub privé, pour reprendre la lecture depuis n'importe quel appareil ;
- pas de serveur à administrer et un coût nul.

### Hors périmètre (V1)

- Lecture de l'article complet dans l'appli : un clic ouvre toujours le navigateur par défaut.
- Multi-utilisateur, partage, annotations, surlignage, IA, filtres automatiques, notifications push.
- Fils nécessitant une authentification.

## 2. Glossaire

| Terme | Définition |
|---|---|
| **Fil** (feed) | Une source RSS/Atom/RDF identifiée par son URL. |
| **Abonnement** | Un fil suivi par l'utilisateur, avec un titre personnalisable, rangé dans une ou plusieurs catégories. |
| **Catégorie** | Regroupement nommé d'abonnements (équivalent des « Feeds » de Feedly). |
| **Article** (item) | Un élément d'un fil : titre, lien, date, auteur, résumé, image. |
| **Résumé** | Texte brut extrait de la description de l'article, tronqué à environ 400 caractères. |
| **Lu / non lu** | État d'un article pour l'utilisateur. |
| **À lire plus tard** | Liste d'articles mis de côté, conservés sans limite de durée. |
| **Collecteur** | Le programme lancé par GitHub Actions qui télécharge les fils et produit les fichiers d'articles. |
| **Dépôt app** | `yvandantec/filactu` (public) : code, documentation, tests, collecteur, workflows, site GitHub Pages. |
| **Dépôt données** | `yvandantec/filactu-data` (privé) : abonnements, état de lecture, articles collectés. |
| **Clé** | Jeton d'accès personnel GitHub (fine-grained) saisi une fois par appareil. |

## 3. Architecture

```
            ┌────────────────────────── GitHub ───────────────────────────┐
            │                                                              │
            │  filactu (public)                 filactu-data (privé)       │
            │  ├─ app PWA ──► GitHub Pages      ├─ state/subscriptions.json│
            │  ├─ collector/                    ├─ state/reading.json      │
            │  └─ .github/workflows/collect.yml ├─ items/2026-11-04.json   │
            │        │  toutes les 15 min       ├─ items/…                 │
            │        └─ lit les abonnements ───►└─ meta/feeds-status.json  │
            │           écrit les articles ────►                           │
            └──────────────────────────────────────────────────────────────┘
                    ▲                         ▲
     charge l'app   │                         │  lit/écrit via l'API GitHub
     (HTTPS)        │                         │  avec la clé de l'appareil
              ┌─────┴─────────────────────────┴─────┐
              │  PC (navigateur) · Téléphone · Tablette │
              └─────────────────────────────────────────┘
```

### 3.1 Choix structurants (décisions)

| ID | Décision | Raison |
|---|---|---|
| DEC-01 | PWA unique pour tous les appareils | Un seul code à faire évoluer et à tester ; installable sur Android. |
| DEC-02 | Le collecteur tourne dans le **dépôt public** et écrit dans le dépôt privé | Les minutes GitHub Actions sont illimitées pour un dépôt public. Une collecte toutes les 15 min dans un dépôt privé (~2 900 min/mois) dépasserait le quota gratuit (2 000 min/mois). |
| DEC-03 | Les journaux du collecteur ne contiennent **aucune URL, aucun titre de fil ni d'article** | Ils sont publics (voir DEC-02). On n'y écrit que des compteurs. |
| DEC-04 | Articles stockés **par jour** (`items/AAAA-MM-JJ.json`) | L'appareil ne télécharge que les jours qui lui manquent et le jour en cours ; il garde le reste en cache. |
| DEC-05 | État de lecture fusionnable (union des « lus », dernier gagnant pour les favoris) | Deux appareils peuvent écrire en même temps sans perdre de données. |
| DEC-06 | Pas de framework lourd : TypeScript + Vite + Preact | Appli légère, démarrage rapide sur mobile, outillage de test standard (Vitest, Playwright). |
| DEC-07 | La clé GitHub est stockée sur l'appareil et n'est jamais envoyée ailleurs qu'à `api.github.com` | Sécurité. |
| DEC-08 | Sur Android, une petite appli native (dossier `android/`, Java, WebView) remplace l'installation par Chrome | Une appli installée par Chrome ouvre toujours les liens dans un onglet intégré de Chrome ou via un menu de choix, quel que soit le navigateur par défaut. L'appli native confie les liens à Android, qui ouvre directement le navigateur par défaut. Clé de signature hors dépôt (`~/.android-keys`). |
| DEC-09 | Le signal de départ de la collecte vient d'un service de réveil extérieur (cron-job.org), la planification GitHub restant en secours | Sur un compte gratuit, GitHub ne garantit pas l'heure des tâches planifiées : en décembre 2026 il n'en lançait qu'une sur quinze environ. Le service extérieur ne reçoit qu'une clé limitée au lancement de la collecte : il ne peut lire ni les fils ni les données de lecture. |

### 3.2 Modèle de données (dépôt `filactu-data`)

**`state/subscriptions.json`**
```json
{
  "version": 1,
  "updatedAt": "2026-11-04T08:00:00Z",
  "categories": [{ "id": "tech", "name": "Tech", "order": 0, "icon": "💻" }],
  "feeds": [{
    "id": "f_3a9c…",              // hash de l'URL du fil
    "url": "https://exemple.fr/feed.xml",
    "siteUrl": "https://exemple.fr",
    "title": "Exemple",             // titre personnalisé ou titre du fil
    "categories": ["tech"],
    "addedAt": "2026-11-04T08:00:00Z",
    "status": "active"              // active | pending (URL à découvrir) | error
  }]
}
```

**`state/reading.json`**
```json
{
  "version": 1,
  "read":    { "<itemId>": "2026-11-04T08:05:00Z" },
  "unread":  { "<itemId>": "2026-11-04T08:06:00Z" },
  "markedBefore": { "feed:f_3a9c…": "2026-11-03T00:00:00Z", "category:tech": "…", "all": "…" },
  "saved":   { "<itemId>": { "at": "…", "removed": false, "item": { /* copie de l'article */ } } },
  "prefs":   { "view:category:tech": "magazine", "markOnScroll": true, "theme": "auto", "updatedAt": "…" }
}
```
Un article est **lu** si : (horodatage dans `read` > horodatage dans `unread`) **ou** (sa date de collecte est antérieure à un `markedBefore` qui le couvre, et il n'est pas dans `unread` après cette date).

**`items/AAAA-MM-JJ.json`** (articles collectés ce jour-là, heure UTC)
```json
{
  "date": "2026-11-04",
  "items": [{
    "id": "i_8be1…",               // hash(feedId + guid || link)
    "feedId": "f_3a9c…",
    "title": "…", "link": "https://…", "author": "…",
    "published": "2026-11-04T07:30:00Z", "fetched": "2026-11-04T07:45:00Z",
    "summary": "texte brut ≤ 400 car.", "image": "https://…/vignette.jpg"
  }]
}
```

**`meta/feeds-status.json`** : par fil, date du dernier succès, dernière erreur, favicon, nombre d'échecs consécutifs.

## 4. Exigences fonctionnelles

### 4.1 Mise en route et connexion

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-001 | Au premier lancement sur un appareil, l'appli demande la clé GitHub et le nom du dépôt de données. | Une clé valide affiche la liste des abonnements. Une clé invalide ou sans droits affiche un message clair qui dit quel droit manque. |
| EXG-002 | La clé est mémorisée sur l'appareil et peut être effacée depuis les réglages (« Déconnecter cet appareil »). | Après déconnexion, l'appli ne contient plus aucune donnée en cache. |
| EXG-004 | Appli Android à installer (APK) qui affiche FilActu et ouvre chaque article **directement dans le navigateur par défaut** du téléphone (Brave…), sans onglet intégré ni menu de choix. | Les pages de FilActu restent dans l'appli ; tout autre lien est confié à Android (ACTION_VIEW). Retour arrière, import OPML (choix de fichier) et données hors connexion fonctionnent. Le site détecte l'appli et masque le réglage « Ouvrir les articles avec ». Les mises à jour du site arrivent sans réinstaller l'APK. |
| EXG-003 | L'appli s'installe sur Android (téléphone et tablette) et sur PC (Chrome/Edge). | Le manifeste (avec un identifiant `id` stable) et le service worker sont valides ; l'icône FilActu apparaît sur l'écran d'accueil ; l'appli s'ouvre en plein écran. |
| EXG-083 | L'icône de l'appli reprend l'identité « tableau » (DESIGN.md) : ~~fond encre, fil clair, ondes en jaune signal~~ (couleurs remplacées par EXG-085) ; plus aucune trace de l'ancien vert. | Même dessin partout : écran d'accueil (site installé et appli Android), onglet du navigateur, logo du volet. La couleur de la barre du navigateur suit le thème affiché (clair ou sombre). |
| EXG-085 | L'icône de l'appli est claire et colorée (demande du 2026-11-08, « trop noire ») : fond jaune signal `#FFCF3A`, ondes en bleu `#2C6BED`, fil et point en encre `#12161C`. | Même dessin et mêmes couleurs partout : écran d'accueil (site installé et appli Android), onglet du navigateur, logo du volet et de l'écran de connexion. Les adresses des icônes changent pour que navigateurs et téléphones chargent la nouvelle. Nécessite d'installer la nouvelle APK (1.2.0) pour l'appli Android. |
| EXG-086 | Le nom « FilActu » affiché à côté du logo reprend les couleurs du logo (demande du 2026-11-08) : « Fil » en bleu, « Actu » dans la couleur normale du texte (blanc sur fond sombre, noir sur fond clair). | Dans le volet et sur l'écran de connexion, en thème clair comme en sombre. Les deux couleurs restent lisibles sur le fond : le nom est un grand texte gras (au moins 18,7 px), donc contraste d'au moins 3:1 (ENF-02). |

### 4.2 Abonnements et catégories

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-010 | Importer un fichier OPML (export Feedly). | Les catégories et les fils sont créés ; un fil présent dans plusieurs catégories est rattaché à toutes ; une ré-importation ne crée pas de doublon ; un résumé « X fils, Y catégories importés, Z ignorés » s'affiche. |
| EXG-011 | Ajouter un abonnement par URL de fil **ou** de site, avec un nom facultatif, et le ranger dans une catégorie existante ou nouvelle. | Bouton « Ajouter un fil » dans le volet. Une adresse invalide ou déjà suivie est refusée avec un message. Sans nom saisi, le titre du fil est repris après la première collecte. Une URL de site est résolue par le collecteur (balise `<link rel="alternate">`) ; une collecte est lancée aussitôt. |
| EXG-012 | Renommer, déplacer (changer de catégorie), désabonner un fil. | Menu ⋯ sur le fil dans le volet. Un fil garde au moins une catégorie. Effet visible immédiatement et sur les autres appareils après synchronisation. |
| EXG-013 | Créer, renommer, réordonner, supprimer une catégorie. | Écran « Gérer les catégories » accessible depuis le volet. Un nom vide ou déjà pris est refusé. Supprimer une catégorie non vide demande où déplacer ses fils (ou de les désabonner) ; un fil rangé aussi dans une autre catégorie y reste simplement. |
| EXG-017 | Accepter les adresses de pages YouTube (playlist, chaîne) comme abonnements. | Une adresse `youtube.com/playlist?list=…` ou `youtube.com/channel/…` est convertie par le collecteur en fil YouTube officiel (`feeds/videos.xml`) ; la description et la miniature de chaque vidéo servent de résumé et de vignette. |
| EXG-018 | Proposer automatiquement une icône d'après le nom de la catégorie. | Pendant la saisie du nom (création, ajout de fil), l'icône suggérée est présélectionnée tant que l'utilisateur n'en a pas choisi une autre ; les catégories importées reçoivent une icône suggérée ; un bouton « Proposer les icônes manquantes » complète les catégories sans icône. |
| EXG-016 | Associer une icône à une catégorie. | Choix parmi une palette d'icônes (ou aucune) à la création et ensuite ; l'icône s'affiche devant le nom de la catégorie dans le volet et est synchronisée. |
| EXG-014 | Exporter les abonnements en OPML. | Le fichier se réimporte dans Feedly ou dans FilActu sans perte. |
| EXG-089 | Dans l'appli Android, *Exporter en OPML* enregistre vraiment le fichier (demande du 2026-11-11 : « je ne retrouve pas le fichier »). | Android ouvre sa fenêtre d'enregistrement, avec le nom `filactu-abonnements-AAAA.MM.JJ.opml` proposé (EXG-091) ; l'utilisateur choisit le dossier (Téléchargements par défaut) ; un message confirme l'enregistrement ou signale l'échec. Avec une ancienne version de l'appli, un message demande d'installer la nouvelle APK (1.3.0) au lieu de ne rien faire. Sur PC et dans un navigateur, le fichier part dans les téléchargements comme avant. |
| EXG-015 | Signaler les fils en erreur. | Une icône d'alerte apparaît sur un fil après 3 échecs consécutifs, avec la date du dernier succès. |
| EXG-019 | Un fil en erreur s'explique en mots simples. | Dans le volet, le nom du fil lu par un lecteur d'écran indique « en erreur ». La fenêtre du fil dit depuis quand il ne répond plus et pourquoi, sans code technique : page introuvable, accès refusé au robot, panne du site, site trop lent, aucun fil à cette adresse. |

### 4.3 Navigation (inspirée de Feedly)

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-020 | Volet de navigation avec : **Aujourd'hui**, **Tous les articles**, **À lire plus tard**, puis les catégories dépliables contenant leurs fils. | Chaque catégorie et chaque fil affiche son nombre de non-lus ; l'option « masquer les fils sans non-lus » est disponible. |
| EXG-021 | Disposition adaptée à l'écran. | PC et tablette paysage : volet fixe à gauche. Téléphone et tablette portrait : volet escamotable (bouton menu, glissement depuis le bord). |
| EXG-022 | En-tête de liste : nom de la vue, nombre de non-lus, boutons *Tout marquer comme lu*, *Changer d'affichage*, *Actualiser*, *Rechercher*. | — |
| EXG-023 | Les articles sont triés du plus récent au plus ancien ; l'option « plus ancien d'abord » est disponible par vue. | — |
| EXG-024 | Filtre « non lus seulement » / « tous ». | Mémorisé par vue ; « non lus seulement » par défaut. Un article lu pendant la consultation reste affiché (atténué) jusqu'au changement de vue. |
| EXG-090 | Sur écran tactile (appli Android, téléphone, tablette), on peut changer de catégorie en glissant le doigt sur la liste (demande du 2026-11-14). Un réglage choisit ce que fait le glissement sur la liste : *Marquer lu / À lire plus tard* (comportement d'avant, par défaut, EXG-042, EXG-050) ou *Changer de catégorie*. | Avec *Changer de catégorie* : glisser vers la gauche affiche la catégorie suivante, vers la droite la précédente, dans l'ordre du volet ; après la dernière on revient à la première et inversement (boucle). Depuis *Aujourd'hui*, *Tous les articles*, *À lire plus tard* ou un fil seul : vers la gauche = première catégorie, vers la droite = dernière. Un glissement surtout vertical (défilement) ne change rien ; le glissement depuis le bord gauche ouvre toujours le volet (EXG-021). Les boutons lu / à lire plus tard de chaque article restent disponibles. Le réglage n'apparaît que sur écran tactile et est synchronisé. Aucune nouvelle APK à installer. |
| EXG-091 | Le nom du fichier d'export OPML porte la date du jour de l'export, au format AAAA.MM.JJ, juste avant l'extension (demande du 2026-11-21). | Le fichier proposé s'appelle `filactu-abonnements-AAAA.MM.JJ.opml` (par exemple `filactu-abonnements-2026.11.21.opml`), avec la date locale de l'appareil, mois et jour sur deux chiffres ; sur PC, dans un navigateur et dans l'appli Android. Le contenu du fichier ne change pas. Aucune nouvelle APK à installer. |

### 4.4 Liste d'articles et résumé

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-030 | Trois affichages : **Titres** (une ligne par article : source, titre — renvoyé à la ligne s'il est long, jamais coupé —, âge), **Magazine** (source et fraîcheur sur une ligne, titre en entier dessous, vignette à droite — voir EXG-039), **Cartes** (grille, grande image, titre, fil, fraîcheur). | Le choix est mémorisé par fil ou catégorie et synchronisé. Par défaut : Magazine. |
| EXG-037 | Taille du texte des articles réglable sur 3 niveaux : Petit, Normal, Grand. | Réglage dans « Options d'affichage » et « Réglages », distinct pour grand et petit écran, synchronisé ; il agrandit ou réduit titres, fil / fraîcheur et début de l'article dans les 3 affichages. |
| EXG-038 | Sur Android, choisir le navigateur qui ouvre les articles (Brave, Firefox, Edge, Samsung Internet, Chrome), au lieu de l'onglet intégré de Chrome. | Réglage visible seulement sur Android ; le lien de l'article devient un lien `intent://` vers l'application choisie, avec retour à l'adresse normale si elle n'est pas installée. « Automatique » garde le comportement standard. Pour Brave, une « méthode 2 » vise directement l'écran de Brave, au cas où Chrome affiche un menu de choix. |
| EXG-039 | En affichage Magazine, le titre est l'élément le plus lisible de chaque article et la source se reconnaît d'un coup d'œil. | Le titre n'est jamais coupé, même long, et s'écrit plus grand que tout le reste de la ligne. La ligne du dessus montre l'icône (ou l'initiale) de la source, son nom complet et la fraîcheur, plus discrète. L'image, quand il y en a une, mesure au moins 112 × 84 px sur téléphone. Les boutons « Lire plus tard » et lu / non lu sont sur la ligne de la source, alignés à droite. Sur un téléphone, au moins 5 articles illustrés tiennent à l'écran (davantage sans image ou avec des titres courts). Polices Barlow et Barlow Condensed hébergées avec l'appli. |
| EXG-036 | Option « Afficher le début de l'article », réglée séparément pour les grands écrans (PC, tablette paysage : activée par défaut, version riche) et les petits écrans (téléphone, tablette portrait : désactivée par défaut, version compacte). | En Magazine sans début d'article, au moins 5 articles sont visibles sur un écran de téléphone (390 × 844). Chaque réglage est synchronisé entre les appareils du même type d'écran. |
| EXG-031 | Résumé de chaque article : texte brut sans HTML, environ 400 caractères maximum, coupé au mot. | Pas de script, pas de style ni de traqueur hérité du fil. |
| EXG-032 | En affichage Titres, un appui long (mobile) ou le survol (PC) montre le résumé. | — |
| EXG-033 | Un clic sur un article l'ouvre dans le **navigateur par défaut** (nouvel onglet sur PC). | L'article est marqué lu. |
| EXG-034 | Les articles lus sont affichés atténués. | — |
| EXG-035 | Les images distantes sont chargées en différé (*lazy loading*), sans transmettre de référent. | `loading="lazy"`, `referrerpolicy="no-referrer"`. |

### 4.5 Lu / non lu

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-040 | Marquer lu à l'ouverture d'un article. | — |
| EXG-041 | Marquer lu en défilant (réglable, activé par défaut). | Un article est marqué lu quand il est entièrement sorti par le haut de l'écran. |
| EXG-042 | Basculer lu/non lu manuellement sur un article. | Bouton sur l'article ; balayage vers la gauche sur mobile (sauf si le glissement change de catégorie, EXG-090). |
| EXG-043 | *Tout marquer comme lu* sur la vue en cours (fil, catégorie, Aujourd'hui, Tous) avec le choix : tout, plus vieux qu'un jour, plus vieux qu'une semaine. | Une notification « Annuler » est proposée pendant 10 secondes. |
| EXG-044 | Les compteurs de non-lus se mettent à jour immédiatement. | — |
| EXG-045 | En bas de la liste, un bouton marque comme lus tous les articles affichés sur la page. | Le bouton indique le nombre d'articles non lus concernés et n'apparaît que s'il y en a ; les articles non encore chargés plus bas ne sont pas touchés. |
| EXG-046 | Les boutons d'un article restent toujours à la même place, et le bouton lu / non lu se lit clairement. | En affichage Magazine, « Lire plus tard » et « Marquer comme lu » sont alignés d'un article à l'autre, avec ou sans image. Le bouton lu / non lu est un cercle vide (non lu) ou un cercle coché (lu), avec un contraste d'au moins 3:1 sur le fond dans les deux états et les deux thèmes. |
| EXG-047 | La notification « Annuler » ne cache jamais une fenêtre ouverte. | Quand une fenêtre s'ouvre pendant que la notification est affichée, tous les boutons de la fenêtre restent utilisables ; la notification reste disponible une fois la fenêtre fermée, dans son délai. |

### 4.6 À lire plus tard

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-050 | Ajouter ou retirer un article de « À lire plus tard ». | Bouton sur l'article ; balayage vers la droite sur mobile (sauf si le glissement change de catégorie, EXG-090) ; touche `s` sur PC. |
| EXG-051 | Les articles mis de côté sont conservés **sans limite de durée**, même après la purge des 30 jours. | Une copie de l'article est stockée dans `reading.json`. |

### 4.7 Recherche, apparence, raccourcis

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-060 | Rechercher dans les titres et résumés des articles conservés (30 jours + à lire plus tard), dans la vue courante ou partout. | Résultats en moins d'une seconde pour 20 000 articles ; recherche insensible aux accents et à la casse. |
| EXG-061 | Thème clair, sombre ou automatique (suit le système). | — |
| EXG-084 | Dans l'appli Android, le thème « Automatique » suit le réglage clair ou sombre du téléphone. | L'appli Android annonce au site le thème du téléphone (et non un thème sombre fixe) ; quand le téléphone change de thème, l'appli bascule sans être relancée. Les barres du haut et du bas du téléphone prennent la couleur du fond de l'appli, avec des icônes lisibles. Nécessite d'installer la nouvelle APK (1.1.0). |
| EXG-062 | Raccourcis clavier sur PC : `j`/`k` article suivant/précédent, `o` ou `Entrée` ouvrir, `m` lu/non lu, `s` à lire plus tard, `Maj+A` tout marquer lu, `r` actualiser, `/` rechercher, `v` changer d'affichage, `g a` Tous, `g t` Aujourd'hui, `?` aide. | La touche `?` affiche la liste des raccourcis. |
| EXG-063 | Une recherche porte aussi sur les articles déjà lus. | Pendant une recherche, le filtre « non lus seulement » ne s'applique pas ; « Partout » élargit à tous les articles conservés. Sur téléphone, le champ de recherche occupe la barre du haut (les autres boutons sont masqués pendant la recherche). |

### 4.8 Synchronisation et collecte

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EXG-070 | Le collecteur récupère tous les fils actifs toutes les 15 minutes. | Prend en charge RSS 0.9x/1.0 (RDF)/2.0 et Atom ; respecte `ETag`/`Last-Modified` ; délai maximal de 20 s par fil ; un fil en erreur ne bloque pas les autres. |
| EXG-071 | Le bouton *Actualiser* déclenche une collecte immédiate puis recharge les articles. | Indicateur de progression ; message si la collecte n'est pas terminée au bout de 3 minutes. |
| EXG-072 | Les articles de plus de 30 jours sont purgés (hors « À lire plus tard »). | Les fichiers `items/` de plus de 30 jours sont supprimés. |
| EXG-073 | Chaque action (lu, favori, abonnement, préférence) est enregistrée localement tout de suite, puis envoyée au dépôt de données au plus tard 5 secondes après, ou dès que l'appli passe en arrière-plan. | — |
| EXG-074 | Hors connexion, l'appli affiche les articles en cache et met les actions en file d'attente. | Les actions sont envoyées au retour du réseau, sans perte. |
| EXG-075 | Écritures concurrentes depuis deux appareils. | Aucune perte : en cas de conflit, l'appli relit le fichier distant, fusionne (DEC-05) et réessaie. |
| EXG-076 | Reprise sur un autre appareil. | Un article lu sur un appareil apparaît lu sur l'autre au plus tard à la prochaine ouverture ou actualisation (et toutes les 2 minutes quand l'appli est au premier plan). |
| EXG-078 | À l'ouverture de l'appli (et à chaque actualisation automatique), une collecte est lancée si la dernière date de plus de 20 minutes. | GitHub espace en pratique les collectes planifiées de plusieurs heures ; l'appli compense. Au plus une demande toutes les 15 minutes par appareil. Si la collecte reste ancienne de plus de 2 heures, le bandeau indique que la clé du robot (`DATA_REPO_TOKEN`) a peut-être expiré. |
| EXG-079 | Quand un nouvel article n'a pas d'image dans le fil, le collecteur va chercher l'image de partage déclarée par la page de l'article (`og:image`, à défaut `twitter:image` ou `link rel="image_src"`). | Seulement pour les articles nouveaux sans image ; au plus 20 pages par fil et par collecte ; délai de 10 s par page ; une page injoignable ou sans image laisse l'article sans vignette, sans mettre le fil en erreur ; seule une adresse http(s) est retenue ; les journaux n'indiquent qu'un nombre de vignettes trouvées (DEC-03). |
| EXG-080 | Une collecte se termine toujours avant la limite de 10 minutes imposée par GitHub, même après un gros import ou si des sites sont lents. | Le collecteur dispose d'un budget de 6 minutes : passé ce délai, il ne commence plus de nouveau fil ni de nouvelle page d'article, enregistre ce qu'il a déjà collecté et reporte les fils restants au passage suivant, sans les compter en erreur. Les fils sont traités du plus anciennement interrogé au plus récent, pour qu'aucun ne soit oublié durablement. Les journaux n'indiquent que le nombre de fils reportés (DEC-03). |
| EXG-081 | L'enregistrement d'une collecte résiste aux pannes passagères de GitHub. | Si l'envoi vers le dépôt de données est refusé, le robot réessaie au moins 6 fois, avec des attentes croissantes totalisant entre 1 min 30 et 3 min ; un rebasage interrompu est annulé avant l'essai suivant ; le travail reste sous la limite de 10 minutes (budget de collecte de 6 minutes compris, EXG-080). |
| EXG-082 | Le bandeau « articles pas à jour » est écrit en langage courant et peut se fermer. | Il indique depuis combien de temps les articles n'ont pas été mis à jour, sans mot technique (ni « secret », ni nom de variable, ni numéro de paragraphe) ; il propose un lien « Comment réparer » vers le guide et un bouton pour le fermer. Réglages indiquent « Dernière mise à jour : il y a … ». |
| EXG-087 | La collecte planifiée évite les minutes les plus demandées sur GitHub (demande du 2026-11-11 : bandeau « pas à jour » à chaque ouverture). | Toujours 4 collectes par heure, espacées de 15 minutes, mais jamais aux minutes 0, 15, 30 ni 45, que GitHub abandonne le plus souvent quand il est chargé. |
| EXG-088 | Après une demande de collecte (bouton *Actualiser* ou lancement automatique EXG-078), les nouveaux articles s'affichent dès que le robot a fini. | L'appli vérifie toutes les 5 secondes si le robot a terminé (au plus 3 minutes) et recharge les articles aussitôt, sans attente fixe ; le bandeau « pas à jour » disparaît alors. Une seule demande à la fois : un appui sur *Actualiser* pendant une collecte en cours n'en relance pas une seconde. |
| EXG-092 | La collecte est relancée toutes les 15 minutes par un service de réveil extérieur à GitHub (demande du 2026-12-19 : bandeau « pas à jour » à chaque ouverture malgré EXG-087 ; GitHub ne lançait le robot que toutes les 3 à 6 heures). | Le service (gratuit, par exemple cron-job.org) envoie à GitHub la même demande que le bouton *Actualiser* (`POST …/actions/workflows/collect.yml/dispatches`, branche `main`), avec une clé dédiée limitée au dépôt `filactu` et à la permission *Actions* (DEC-09). La demande ne doit exiger aucun paramètre. La planification GitHub reste en place en secours. Le guide (§ 2.6) décrit le réglage pas à pas. |
| EXG-077 | Pas de doublon. | Un même article (même fil, même guid ou même lien) n'apparaît qu'une fois, même s'il est republié avec une nouvelle date. |

## 5. Exigences non fonctionnelles

| ID | Exigence |
|---|---|
| ENF-01 | **Performance** : affichage de la liste en moins de 1,5 s à l'ouverture sur un téléphone de milieu de gamme (articles en cache), défilement fluide avec 2 000 articles chargés. |
| ENF-02 | **Accessibilité** : navigation complète au clavier, contrastes conformes RGAA/WCAG AA, libellés pour les lecteurs d'écran, zones tactiles d'au moins 44 px. |
| ENF-03 | **Sécurité** : CSP stricte, aucun script tiers, contenu des fils toujours réduit à du texte brut, clé envoyée uniquement à `api.github.com`. |
| ENF-04 | **Confidentialité** : aucune donnée personnelle (URL de fil, titre, lecture) dans le dépôt public ni dans ses journaux. |
| ENF-05 | **Coût** : 0 € (GitHub gratuit). |
| ENF-06 | **Compatibilité** : Chrome et Edge récents sur PC ; Chrome Android récent ; ~~Firefox PC (sans installation)~~ (retiré le 2026-11-05 : Firefox n'est pas utilisé). |
| ENF-07 | **Langue** : interface en français. |
| ENF-08 | **Volume cible** : jusqu'à 300 fils et 1 000 nouveaux articles par jour. |

## 6. Design (identité FilActu, 2026-11-06)

Choisi par le propriétaire le 2026-11-06 après l'analyse d'interface (piste « tableau », sans l'analogie de la gare). Le détail est consigné dans `DESIGN.md`.

- **Couleurs** : thème sombre « tableau » (fond encre `#12161C`, titres presque blancs, sources en jaune signal `#FFCF3A`, actions principales en bleu `#2C6BED`) ; thème clair avec la même mise en page (fond `#F7F8FA`, sources en ambre `#8A5A00`). Le thème suit le téléphone, et peut être forcé dans Réglages.
- **Typographie** : Barlow pour les titres et le texte, Barlow Condensed en capitales pour les noms de sources et les titres de vue ; polices hébergées avec l'appli.
- **Formes** : pastille de source ronde, images aux coins arrondis, boutons ronds, filets de séparation fins.
- **Volet gauche** : logo, entrées fixes (Aujourd'hui, Tous, À lire plus tard), catégories avec chevron et compteur, bouton « + Ajouter un fil » en bas, accès Réglages.
- **Zone principale** : en-tête de vue (titre, compteur, actions à droite), liste d'articles centrée, grille en Cartes.
- **Mobile** : barre supérieure avec menu, titre de vue et actions ; bouton « Marquer les N articles affichés comme lus » en bas de liste ; balayages sur les articles.

## 7. Sécurité de la clé GitHub

Clé *fine-grained* créée par l'utilisateur, limitée à :

| Dépôt | Droits |
|---|---|
| `filactu-data` | Contents : lecture et écriture |
| `filactu` | Actions : lecture et écriture (pour le bouton *Actualiser*) |

Le workflow du collecteur lit la clé dans le **secret** `DATA_REPO_TOKEN` du dépôt `filactu`. Pour rester simple, c'est la même clé. Une clé dédiée, limitée à Contents sur `filactu-data`, reste possible. Sans ce secret, la collecte est ignorée sans erreur.

## 8. Risques identifiés

| Risque | Parade |
|---|---|
| GitHub désactive les workflows planifiés d'un dépôt public sans activité pendant 60 jours. | Un workflow mensuel réactive la planification ; une alerte s'affiche dans l'appli si la dernière collecte date de plus de 2 heures. |
| ~~Les planifications GitHub peuvent prendre du retard (5 à 20 min aux heures chargées).~~ En pratique GitHub abandonne la plupart des tâches planifiées (une sur quinze lancée en décembre 2026). | Service de réveil extérieur toutes les 15 minutes (EXG-092, DEC-09) ; l'appli demande aussi une collecte à l'ouverture ; le bouton *Actualiser* lance une collecte immédiate. |
| La clé du service de réveil expire (1 an au plus). | Le bandeau « pas à jour » réapparaît ; le guide (§ 2.6) explique comment la renouveler. |
| L'historique du dépôt de données grossit (un commit par collecte). | Un workflow mensuel compacte l'historique (nouveau commit racine). |
| Certains sites bloquent les robots ou exigent un navigateur. | Identifiant de robot explicite, statut d'erreur visible (EXG-015). |
| Limite de l'API GitHub (5 000 requêtes/h). | Requêtes conditionnelles (ETag), regroupement des écritures (EXG-073). |

## 9. Lots de livraison

| Lot | Contenu | Exigences |
|---|---|---|
| **V0.1 — Socle** | Squelette PWA, connexion, collecteur, import OPML, liste Magazine, ouverture dans le navigateur, lu à l'ouverture | EXG-001→003, 010, 020→022, 030 (Magazine), 031, 033, 040, 070, 072, 073, 077 |
| **V0.1.2 — Abonnements et catégories** | Ajout d'un fil, gestion et icônes des catégories, marquer la page lue | EXG-011, 013, 016, 045 |
| **V0.1.3 — Fils YouTube** | Adresses de pages YouTube reconnues | EXG-017 |
| **V0.2 — Feedly-like** | 3 affichages, lu en défilant, tout marquer lu, à lire plus tard, renommer/déplacer un fil | EXG-012, 014, 015, 023, 024, 030, 032, 034, 041→044, 050, 051 |
| **V0.3.1 — Affichage compact, icônes suggérées** | Demandes du 2026-11-04 | EXG-018, 036 |
| **V0.3.2 — Confort de lecture** | Taille du texte, navigateur des articles sur Android | EXG-037, 038 |
| **V0.3.4 — Fraîcheur des articles** | Collecte lancée par l'appli à l'ouverture | EXG-078 |
| **V0.4 — Appli Android** | APK qui ouvre les articles dans le navigateur par défaut | EXG-004 |
| **V0.4.1 — Vignettes** | Image de l'article cherchée sur sa page quand le fil n'en donne pas | EXG-079 |
| **V0.4.2 — Grands volumes** | Collecte toujours terminée à temps, tenue de charge vérifiée | EXG-080, ENF-08 |
| **V0.3 — Confort** | Recherche, thème sombre, raccourcis, hors connexion, actualisation à la demande, robustesse de la synchro | EXG-060→062, 071, 074→076 |
| **V1.0** | Finitions, accessibilité, performance, documentation complète | EXG-035, ENF-01→08 |
| **V1.0.1 — Robustesse de l'enregistrement** | Le robot patiente pendant une panne passagère de GitHub | EXG-081 |
| **V1.1 — Lisibilité** | Recherche, ligne d'article, messages clairs, notification Annuler (analyse d'interface du 2026-11-06) | EXG-019, 046, 047, 063, 082 |
| **V1.2 — Identité visuelle** | Thème « tableau » sombre et clair, titre en entier, source mise en avant | EXG-039 |
| **V1.3 — Icône et thème sur Android** | Icône aux couleurs « tableau », thème du téléphone suivi dans l'appli Android | EXG-083, 084 |
| **V1.4 — Icône jaune et bleue** | Icône moins noire : fond jaune, ondes bleues | EXG-085 |
| **V1.4.1 — Titre aux couleurs du logo** | « Fil » en bleu, « Actu » en blanc ou noir selon le fond | EXG-086 |
| **V1.5 — Mise à jour plus fiable** | Robot planifié hors des heures pleines, articles affichés dès la fin de la collecte | EXG-087, 088 |
| **V1.5.1 — Export sur Android** | L'appli Android enregistre le fichier d'export OPML | EXG-089 |
| **V1.6 — Glisser entre catégories** | Changer de catégorie d'un glissement de doigt, en boucle (au choix dans les réglages) | EXG-090 |
| **V1.6.1 — Export daté** | La date de l'export dans le nom du fichier OPML | EXG-091 |
| **V1.6.2 — Collecte régulière** | Réveil du robot par un service extérieur à GitHub | EXG-092 |
