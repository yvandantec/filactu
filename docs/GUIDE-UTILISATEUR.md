# FilActu — Guide utilisateur

> Version 1.0 — à jour de FilActu 1.0.0. Les captures d'écran montrent des articles d'exemple.

## 1. Ce qu'est FilActu

FilActu rassemble vos fils RSS (blogs, journaux, sites) dans une seule liste, rangée par catégories, comme Feedly.
Vous lisez le résumé de chaque article ; un clic ouvre l'article complet dans votre navigateur.
Ce que vous avez lu est retenu : vous reprenez votre lecture sur le PC, le téléphone ou la tablette, là où vous l'avez laissée.

Vos données (abonnements, lectures) sont stockées dans **votre** dépôt GitHub privé `filactu-data`. Personne d'autre n'y a accès.

## 2. Première installation (une seule fois)

### 2.1 Créer la clé d'accès GitHub

1. Ouvrez <https://github.com/settings/personal-access-tokens/new>.
2. **Nom** : `FilActu` ; **Expiration** : 1 an (vous la renouvellerez).
3. **Repository access** → *Only select repositories* → cochez `filactu` et `filactu-data`.
4. **Permissions** → *Repository permissions* :
   - **Contents** : *Read and write*
   - **Actions** : *Read and write*
5. Cliquez **Generate token** et copiez la clé (elle commence par `github_pat_`). Gardez-la dans votre gestionnaire de mots de passe : GitHub ne vous la remontrera plus.

### 2.2 Donner la clé au robot de collecte

Le robot qui récupère vos fils toutes les 15 minutes a besoin de la même clé pour écrire dans votre dépôt privé.

1. Ouvrez <https://github.com/yvandantec/filactu/settings/secrets/actions/new>.
2. **Name** : `DATA_REPO_TOKEN`
3. **Secret** : collez la clé créée au § 2.1.
4. Cliquez **Add secret**.

Tant que ce secret n'existe pas, le robot ne fait rien (sans erreur).

### 2.3 Ouvrir FilActu

- Adresse : **<https://yvandantec.github.io/filactu/>**
- Au premier lancement, collez la clé, puis validez. Le dépôt de données `yvandantec/filactu-data` est proposé par défaut.

### 2.4 Installer l'appli

- **Android (recommandé) : l'appli FilActu.** Téléchargez le fichier **FilActu-x.y.z.apk** depuis la page <https://github.com/yvandantec/filactu/releases> (rubrique *Assets*), ouvrez-le et acceptez l'installation (Android demande d'autoriser une fois l'installation depuis le navigateur ou l'application Fichiers). Avec cette appli, **chaque article s'ouvre directement dans votre navigateur par défaut** (Brave, Firefox…), dans un nouvel onglet, sans onglet intégré ni menu de choix. Le contenu de FilActu se met à jour tout seul ; l'APK ne se réinstalle que si une nouvelle version d'appli est annoncée. Pour la mettre à jour, téléchargez la nouvelle APK et ouvrez-la : elle s'installe par-dessus l'ancienne, sans perdre vos réglages. La version 1.1.0 de l'appli apporte le thème qui suit le téléphone ; la version 1.2.0, l'icône jaune et bleue ; la version 1.3.0, l'export des abonnements en OPML. Si vous aviez installé FilActu via Chrome, supprimez cette ancienne icône.
- **Android, autre possibilité** : ouvrez l'adresse dans Chrome → menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil »). L'icône FilActu (carré noir, ondes jaunes) apparaît avec vos autres applis.
- **PC** : dans Chrome ou Edge, cliquez l'icône d'installation à droite de la barre d'adresse. Vous pouvez aussi simplement garder l'onglet ouvert.

Répétez l'étape 2.3 sur chaque appareil : la clé est saisie une fois par appareil.

### 2.5 Importer vos abonnements Feedly

1. Dans Feedly : **Organize** (ou *Manage feeds*) → **Export OPML**. Un fichier `feedly-….opml` est téléchargé.
2. Dans FilActu : **Réglages** → **Importer un fichier OPML** → choisissez le fichier.
3. Vos catégories et vos fils apparaissent. Les premiers articles arrivent à la collecte suivante (15 minutes au plus), ou tout de suite si vous appuyez sur **Actualiser** ⟳.

### 2.6 Réveiller le robot toutes les 15 minutes

GitHub ne lance pas le robot à l'heure prévue : sur un compte gratuit, il ne le fait souvent que toutes les 3 à 6 heures. Un service gratuit, **cron-job.org**, donne donc le signal de départ toutes les 15 minutes. Il lui faut sa propre clé, qui ne sert qu'à lancer la collecte : il ne peut lire ni vos fils ni vos lectures.

**A. Créer la clé du service de réveil**

1. Ouvrez <https://github.com/settings/personal-access-tokens/new>.
2. **Token name** : `FilActu réveil` ; **Expiration** : la durée la plus longue proposée.
3. **Repository access** → *Only select repositories* → cochez **seulement** `filactu` (pas `filactu-data`).
4. **Permissions** → *Repository permissions* → **Actions** : *Read and write*. Ne touchez à rien d'autre.
5. Cliquez **Generate token** et copiez la clé (elle commence par `github_pat_`).

**B. Créer le réveil sur cron-job.org**

1. Créez un compte gratuit sur <https://cron-job.org> et confirmez votre adresse e-mail.
2. Cliquez **Create cronjob**.
3. Onglet **Common** :
   - **Title** : `FilActu collecte`
   - **URL** : `https://api.github.com/repos/yvandantec/filactu/actions/workflows/collect.yml/dispatches`
   - **Execution schedule** : *Every 15 minutes*.
4. Onglet **Advanced** :
   - **Request method** : `POST`
   - **Headers** : ajoutez ces trois lignes (bouton *Add*), en remplaçant `VOTRE_CLE` par la clé copiée en A :
     - `Authorization` → `Bearer VOTRE_CLE`
     - `Accept` → `application/vnd.github+json`
     - `X-GitHub-Api-Version` → `2022-11-28`
   - **Request body** : `{"ref":"main"}`
5. Cliquez **Test run** (ou *Save* puis *Test run*) : la réponse doit être **204**. Si vous lisez 401, la clé est mal collée ; 404, l'adresse ou la permission *Actions* est fausse. Enregistrez avec **Save**.

Pour vérifier : sur <https://github.com/yvandantec/filactu/actions/workflows/collect.yml>, une collecte doit apparaître toutes les 15 minutes, marquée *workflow_dispatch*.

**Quand la clé expire**, le bandeau « pas à jour » revient régulièrement et cron-job.org vous prévient par e-mail des échecs. Refaites l'étape A, puis remplacez la clé dans l'en-tête `Authorization` du réveil.

## 3. L'écran principal

![FilActu sur PC : volet de gauche, liste des articles en affichage Magazine](images/pc-magazine.png)

| Zone | Rôle |
|---|---|
| **Volet de gauche** | *Aujourd'hui*, *Tous les articles*, *À lire plus tard*, puis vos catégories avec leur icône. Touchez le chevron d'une catégorie pour voir ses fils. Le chiffre indique le nombre d'articles non lus. |
| **En-tête** | Nom de la vue, nombre de non-lus et boutons : 🔍 *Rechercher*, ▦ *Options d'affichage*, ✓✓ *Tout marquer comme lu*, ⟳ *Actualiser* (lance une collecte immédiate). |
| **Liste d'articles** | Par défaut, seuls les articles **non lus** sont affichés, du plus récent au plus ancien. |

Sur téléphone, le volet est caché : touchez ☰ en haut à gauche, ou glissez depuis le bord gauche.

### Passer d'une catégorie à l'autre en glissant le doigt (téléphone, tablette, appli Android)

Dans *Réglages*, choisissez **Glisser le doigt sur la liste : Changer de catégorie**. Ensuite, glissez le doigt horizontalement sur la liste d'articles :

- **vers la gauche** : catégorie suivante (dans l'ordre du volet) ;
- **vers la droite** : catégorie précédente ;
- après la dernière catégorie, on revient à la première, et inversement : on tourne en boucle ;
- depuis *Aujourd'hui*, *Tous les articles*, *À lire plus tard* ou un fil seul, on arrive sur la première catégorie (vers la gauche) ou la dernière (vers la droite).

Dans ce mode, glisser sur un article ne le marque plus lu ni « à lire plus tard » : utilisez les deux boutons à droite de l'article. Glisser depuis le tout bord gauche ouvre toujours le volet.

<p>
  <img src="images/telephone-magazine.png" alt="FilActu sur téléphone : liste des articles" width="260">
  <img src="images/telephone-volet.png" alt="FilActu sur téléphone : volet de navigation ouvert" width="260">
</p>

## 4. Lire

- **Toucher ou cliquer un article** ouvre l'article complet dans votre navigateur. Il est alors marqué comme lu.
- **Options d'affichage** (▦), retenues pour chaque vue et synchronisées entre vos appareils :
  - **Titres** : une ligne par article (fil, titre, fraîcheur), pour parcourir très vite. Sur PC, laissez la souris sur un titre pour voir le résumé ; sur mobile, faites un appui long.
  - **Magazine** (par défaut) : pour chaque article, la source (icône et nom en couleur) et sa fraîcheur sur une ligne, puis le titre **en entier**, jamais coupé, avec l'image à droite quand le site en fournit une. Les boutons « Lire plus tard » et lu / non lu sont sur la ligne de la source.
  - **Cartes** : grille avec grandes images (les articles sans image n'affichent que leur titre).
  - Les images viennent du fil. Quand un site n'en met pas dans son fil, FilActu va chercher l'image que la page de l'article affiche quand on la partage sur les réseaux sociaux. Cela ne vaut que pour les nouveaux articles.
  - **Afficher le début de l'article** : ajoute deux lignes de résumé sous chaque titre. Ce réglage est distinct selon l'écran : **activé par défaut sur PC** (version riche), **désactivé par défaut sur téléphone** (version compacte). Il vaut pour toutes les vues.
  - **Taille du texte** : *Petit*, *Normal* ou *Grand*, pour les titres, le fil / la fraîcheur et le début de l'article. Réglée séparément pour le PC et le téléphone.
  - **Non lus seulement** : coché par défaut. Un article que vous lisez reste affiché (atténué) jusqu'à ce que vous changiez de vue.
  - **Plus anciens d'abord** : inverse l'ordre.

<p>
  <img src="images/telephone-options.png" alt="Options d'affichage sur téléphone" width="260">
</p>

| Titres | Cartes |
|---|---|
| ![Affichage Titres](images/pc-titres.png) | ![Affichage Cartes](images/pc-cartes.png) |

## 5. Lu / non lu

- Un article devient **lu** quand vous l'ouvrez, ou quand vous le faites **défiler au-delà du haut de l'écran**. Ce second comportement se désactive dans **Réglages → Marquer comme lu en défilant**.
- Bouton rond à droite de chaque article, toujours au même endroit : cercle vide = non lu, cercle coché (jaune en thème sombre, ambre en thème clair) = lu ; touchez-le pour basculer. Sur mobile, **balayez l'article vers la gauche** (sauf si le glissement sert à changer de catégorie, voir § 3) ; sur PC, touche `m`.
- **Tout marquer comme lu** (✓✓) : choisissez *Tout*, *Plus vieux qu'un jour* ou *Plus vieux qu'une semaine*. Une notification **Annuler** reste affichée 10 secondes.
- **Marquer la page comme lue** : en bas de la liste, le bouton *Marquer les N articles affichés comme lus* marque d'un coup les articles que vous venez de parcourir.

## 6. À lire plus tard

Bouton 🔖 sur l'article, **balayage vers la droite** sur mobile (sauf si le glissement sert à changer de catégorie, voir § 3), ou touche `s` sur PC. Retrouvez-les dans *À lire plus tard* (volet de gauche).
Ces articles sont gardés **pour toujours**, alors que les autres disparaissent après 30 jours. Touchez à nouveau 🔖 pour en retirer un.

## 7. Gérer les abonnements et les catégories

### Ajouter un fil
1. En bas du volet de gauche, touchez **+ Ajouter un fil**.
2. Collez l'adresse du fil, ou simplement celle du site : FilActu trouve le fil tout seul. Pour **YouTube**, l'adresse d'une playlist (`youtube.com/playlist?list=…`) ou d'une chaîne (`youtube.com/channel/…`) suffit : chaque nouvelle vidéo apparaît avec sa miniature et sa description.
3. Donnez-lui un nom si vous le souhaitez ; sinon le titre du fil est repris automatiquement.
4. Choisissez sa **catégorie**, ou *+ Nouvelle catégorie…* pour en créer une au passage : une icône est proposée d'après son nom.
5. Touchez **Ajouter** : une collecte est lancée aussitôt, les articles arrivent en moins d'une minute.

### Renommer un fil, le déplacer, s'en désabonner
Dans le volet, dépliez la catégorie, puis touchez **⋯** à droite du fil (sur PC, il apparaît au survol) :
- changez son **nom** ;
- cochez une ou plusieurs **catégories** (au moins une) ;
- **Se désabonner** le retire de vos abonnements.

### Gérer les catégories
Dans le volet, à droite de « Catégories », touchez **Gérer** :
- **Créer** : saisissez un nom ; **une icône est proposée automatiquement** (⚽ pour « Sport », 💻 pour « Tech », 📰 pour « Actualités »…). Choisissez-en une autre si vous préférez, puis *Créer la catégorie*.
- **Proposer les icônes manquantes** : donne d'un coup une icône à toutes les catégories qui n'en ont pas (par exemple celles importées depuis Feedly).
- **Renommer** : modifiez le nom dans sa case puis appuyez sur Entrée (ou touchez ailleurs).
- **Icône** : touchez la case carrée à gauche du nom, puis choisissez une icône (∅ pour aucune).
- **Ordre** : flèches ˄ ˅ pour monter ou descendre la catégorie dans le volet.
- **Supprimer** : si certains fils ne sont rangés que dans cette catégorie, FilActu vous demande de les **déplacer** vers une autre catégorie ou de vous **désabonner**. Un fil rangé aussi ailleurs y reste simplement.

### Et aussi
- **Fil en erreur** ⚠ : le site n'a pas répondu lors des 3 dernières collectes. Ouvrez le menu ⋯ du fil : FilActu indique depuis quand et pourquoi (page introuvable, site en panne, site trop lent…). Certains sites refusent les lecteurs automatiques : FilActu ne contourne pas ce refus.
- **Exporter** : Réglages → *Exporter en OPML* (sauvegarde, ou retour vers un autre lecteur). Le fichier porte la date du jour, par exemple `filactu-abonnements-2026.11.21.opml` (année.mois.jour) : plusieurs sauvegardes ne s'écrasent pas et se rangent dans l'ordre.
  - Sur PC et dans Chrome sur le téléphone, il arrive dans les **Téléchargements** (sur PC, **Ctrl + J** affiche la liste).
  - Dans l'appli Android (version 1.3.0 ou plus récente), Android ouvre sa fenêtre d'enregistrement : choisissez le dossier (Téléchargements, par exemple), puis touchez **Enregistrer**. Le message « Fichier enregistré » confirme l'opération ; vous le retrouvez ensuite dans l'appli **Fichiers**.

## 8. Rechercher

🔍 ou touche `/`. La recherche porte sur les titres et résumés, sans tenir compte des accents ni des majuscules (« entree » trouve « Entrée »). Elle cherche dans la vue affichée, **y compris les articles déjà lus** ; cochez **Partout** pour chercher dans tous les articles des 30 derniers jours et dans vos articles à lire plus tard. Fermez avec ✕ ou `Échap`.

## 9. Raccourcis clavier (PC)

| Touche | Action |
|---|---|
| `j` / `k` | Article suivant / précédent |
| `o` ou `Entrée` | Ouvrir l'article dans le navigateur |
| `m` | Lu / non lu |
| `s` | À lire plus tard |
| `Maj` + `A` | Tout marquer comme lu (avec Annuler) |
| `v` | Changer d'affichage |
| `r` | Actualiser |
| `/` | Rechercher |
| `g` puis `t` / `a` / `s` | Aller à Aujourd'hui / Tous / À lire plus tard |
| `?` | Afficher l'aide des raccourcis |

### Sans souris

Tout se fait au clavier : `Tab` passe d'un bouton à l'autre (un contour vert montre où vous êtes), `Entrée` active, `Échap` ferme une fenêtre et vous ramène là où vous étiez. Sur téléphone et tablette, chaque bouton offre une zone de toucher d'au moins 44 pixels. Les contrastes et les libellés suivent les règles d'accessibilité (WCAG AA) pour les lecteurs d'écran.

## 10. Plusieurs appareils et hors connexion

- Chaque action (lu, à lire plus tard, préférences d'affichage, thème) est enregistrée sur l'appareil immédiatement, puis envoyée à GitHub dans les secondes qui suivent.
- Sur l'autre appareil, l'état est rafraîchi à l'ouverture, au bouton ⟳ et toutes les 2 minutes quand l'appli est affichée.
- **Sans réseau** : un bandeau « Hors connexion » s'affiche ; vous lisez les articles déjà chargés et vos actions sont envoyées automatiquement au retour du réseau.

## 11. Réglages

| Réglage | Effet |
|---|---|
| Thème | Automatique (comme le téléphone ou le PC), clair ou sombre. Le thème sombre est le « tableau » : fond noir, sources en jaune. Quand le téléphone passe du clair au sombre, FilActu suit aussitôt. |
| Taille du texte des articles | Petit, Normal ou Grand (réglée séparément pour le PC et le téléphone) |
| Ouvrir les articles avec *(Android seulement)* | Navigateur qui ouvre les articles : Brave, Firefox, Edge, Samsung Internet ou Chrome. *Automatique* garde l'onglet intégré de Chrome. |
| Glisser le doigt sur la liste *(écran tactile seulement)* | *Marquer lu / À lire plus tard* (par défaut) : glisser un article vers la gauche le marque lu, vers la droite le met de côté. *Changer de catégorie* : glisser passe à la catégorie suivante ou précédente, en boucle (voir § 3). |
| Marquer comme lu en défilant | Activé par défaut |
| Afficher le début des articles | Même option que dans ▦, réglée séparément pour le PC et le téléphone |
| Masquer les fils sans articles non lus | Allège le volet de gauche |
| Importer / Exporter OPML | Voir § 2.5 et § 7 |
| Déconnecter cet appareil | Efface la clé et le cache de cet appareil (vos données restent sur GitHub) |

## 12. Questions fréquentes

**Les nouveaux articles n'arrivent pas, ou le bandeau « Les articles n'ont pas été mis à jour depuis… » s'affiche.** GitHub lance le robot moins souvent que prévu (parfois toutes les quelques heures) : vérifiez d'abord que le réveil cron-job.org est en place et que sa clé n'a pas expiré (§ 2.6). En plus, FilActu demande lui-même une collecte à chaque ouverture quand la dernière date de plus de 20 minutes. Le robot ne met qu'une trentaine de secondes : FilActu surveille sa fin et affiche les nouveaux articles aussitôt, puis le bandeau disparaît. Si le bandeau reste affiché plus de 3 minutes, la **clé du robot a expiré** : renouvelez-la (§ 2.1) puis mettez-la dans le secret `DATA_REPO_TOKEN` (§ 2.2). Attention : « Regenerate token » sur GitHub rend l'ancienne clé inutilisable partout, il faut donc la remplacer **à la fois** dans le secret et sur chaque appareil.

**Après un gros import, certains fils n'ont pas encore d'articles.** Pour ne jamais dépasser le temps que GitHub lui accorde, le robot s'arrête au bout de 6 minutes et garde ce qu'il a déjà récupéré. Les fils qu'il n'a pas eu le temps de lire passent en premier à la collecte suivante. Ils ne sont pas signalés en erreur ; patientez une ou deux collectes.

**Un article n'a pas de vignette.** Ni le fil ni la page de l'article ne proposent d'image, ou le site n'a pas répondu à temps. Les articles collectés avant la version 0.4.1 ne reçoivent pas d'image après coup.

**« Clé refusée » ou « droit manquant ».** La clé a expiré ou il lui manque un droit : refaites les § 2.1 et 2.2, puis Réglages → *Déconnecter cet appareil* et saisissez la nouvelle clé.

**Les articles s'ouvrent dans un onglet intégré de Chrome au lieu de mon navigateur (Brave…).** C'est le comportement normal d'une appli installée par Chrome. Dans Réglages → *Ouvrir les articles avec*, choisissez votre navigateur : les articles s'y ouvriront directement. Si Android affiche à chaque fois un menu « Ouverture avec », choisissez plutôt **Brave — méthode 2 (sans menu de choix)**. Si ce menu persiste encore, c'est Chrome qui l'impose : il suffit alors de toucher Brave.

**Dans l'appli Android, FilActu reste en sombre alors que le téléphone est en clair (ou l'icône est encore verte).** Vous avez l'ancienne version de l'appli (1.0.0). Installez la version 1.1.0 ou plus récente (voir *Installer l'appli*) : elle suit le thème du téléphone et porte la nouvelle icône. En attendant, Réglages → *Thème* → *Clair* force le thème clair.

**Dans l'appli Android, *Exporter en OPML* n'enregistre aucun fichier.** Avant la version 1.3.0, l'appli ne savait pas enregistrer de fichier : FilActu affiche alors un message qui le signale. Installez la version 1.3.0 ou plus récente (voir *Installer l'appli*), ou faites l'export depuis Chrome ou depuis le PC.

**Android dit « appli déjà installée » puis « impossible de lancer l'application ».** Une installation précédente a échoué à moitié. Le plus efficace est de **vider le cache de Chrome** (Paramètres du téléphone → Applications → Chrome → Stockage → *Vider le cache*), puis de réinstaller. Sinon, dans l'ordre :
1. Paramètres du téléphone → Applications : si « FilActu » apparaît, désinstallez-la. Supprimez aussi toute icône FilActu de l'écran d'accueil.
2. Chrome → ⋮ → Paramètres → Paramètres des sites → Toutes les données des sites → `yvandantec.github.io` → **Effacer et réinitialiser**.
3. Redémarrez le téléphone, rouvrez l'adresse dans Chrome, puis ⋮ → **Installer l'application**.
4. Sur Samsung, si l'installation échoue encore : Paramètres → Sécurité et confidentialité → **Blocage automatique** peut empêcher l'installation ; désactivez-le le temps d'installer, puis réactivez-le aussitôt.

**J'ai perdu mon téléphone.** Sur GitHub, supprimez la clé (*Settings → Developer settings → Personal access tokens*) et créez-en une nouvelle pour vos autres appareils.

**Combien ça coûte ?** Rien : tout fonctionne avec un compte GitHub gratuit.
