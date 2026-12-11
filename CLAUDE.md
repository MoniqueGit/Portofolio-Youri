# CLAUDE.md — Instructions projet Portfolio Youri Figuié

## Identité (NE JAMAIS MODIFIER)
- **Nom** : Youri Figuié
- **Email** : youri.figuie@etu.umontpellier.fr
- **Tél** : 06 47 20 91 58
- **LinkedIn** : linkedin.com/in/youri-fg/
- **GitHub** : github.com/MoniqueGit/Portofolio-Youri
- **Lieu** : Prades-Le-Lez (34730) · travaille à Blagnac (31)
- **Âge** : 19 ans · Permis B

## Formation
- **BUT GEII** — IUT Montpellier — 2025/Présent
- **Bac Général** Maths & NSI — Lycée Jean Jaurès — Mention Assez Bien — 2022/2025
- **En alternance chez Collins Aerospace depuis 2026** (le site n'est plus une
  candidature mais une vitrine : décision de Youri du 14/09/2026)

## Expériences réelles
1. **Technicien de maintenance électronique — Collins Aerospace, site de Blagnac —
   depuis 2026** (poste actuel). Équipe et **missions détaillées** restent à
   renseigner par Youri dans `client/src/content/collins.ts`. Ne rien inventer :
   un tuteur d'alternance lit cette page.
2. Réserviste Opérationnel — Armée de Terre, 3e RPIMa, **Carcassonne** — **2025**/Présent.
   Données dans `profile.ts`, export `engagement` (et non plus dans `experiences` :
   le réserviste a sa propre carte). **Grade et spécialité NON RENSEIGNÉS** — les
   champs existent, vides, et les lignes ne s'affichent pas tant qu'ils le sont.
3. Figurant — France Télévisions, "Karma - Trop jeunes pour se taire" — 2025-2026
4. Hôte de caisse polyvalent — Log'in Solutions, Prades-Le-Lez — 2024
5. Secrétaire du BDE GEII, IUT de Montpellier — mandat 2026-2027 (confirmé le 08/12/2026)

## Projets académiques réels (ces 9, confirmés par Youri le 08/12/2026)
Tous menés avec **Eddie Fisher** (binôme ; groupe de cinq pour le tracker), crédité sur chaque
carte et chaque dossier avec un lien vers https://eddiefisher3107.github.io/projets.html
(champ `equipe`). Jamais sur les projets personnels. Ne pas attribuer à Youri seul un travail
que seul le site d'Eddie décrit.
- **BUT 1** : dé électronique (analyse d'une carte puis réparation d'une autre, **pas une
  conception**), carte STM32 (carte Jipada), robot suiveur de ligne (versions analogique et
  numérique), capteur PT100, testeur de batterie, commande de malaxeur, tracker de lumière
- **BUT 2** : shield moteur (en cours), transmission infrarouge

## Compétences réelles (NE PAS INVENTER d'autres)
- Langages : C/C++, Python, HTML
- Embarqué : STM32, électronique, soudure PCB
- Outils : n8n (automation), Git
- Savoir-être : rigueur, travail en équipe
- Anglais B2 technique

---

## Stack technique
- React 19 + TypeScript + Vite + Tailwind CSS 4
- Framer Motion, React Hook Form + Zod, Wouter, Lucide React
- Three.js, React Three Fiber et drei : chargés **à la demande**, seulement si un modèle 3D
  est déclaré (voir plus bas)
- Fichiers clés :
  - `client/src/content/profile.ts` — **tout le contenu du site** (textes, expériences,
    projets, compétences). Source unique de vérité : pour corriger un texte, c'est ici.
  - `client/src/content/collins.ts` — faits sur Collins Aerospace (chiffres sourcés
    et datés) + la mission de Youri, À COMPLÉTER par lui
  - `client/src/content/competences.ts` — référentiel officiel du BUT GEII,
    parcours ESE. **GÉNÉRÉ, ne pas réécrire à la main** (voir plus bas)
  - `client/src/content/modeles.ts` — emplacements 3D
  - `client/src/pages/home.tsx` — assemble les sections de `components/sections/`
  - `client/src/pages/collins.tsx` — page dédiée `/collins`
  - `client/src/components/layout.tsx` — navigation, menu mobile, carte de fin (`Fin`)
  - `client/src/components/scene.tsx` — défilement (`useScene`), titres, libellés
  - `client/src/components/main-vivante.tsx` — balancement des mains de l'accueil (WebGL), images intactes
  - `client/src/components/module.tsx` — modules, circuit et piste rouge (`Bus`) qui les relie
  - `client/src/components/slot-3d.tsx`, `scene-3d.tsx` — affichage des modèles 3D
  - `client/src/components/project-dossier.tsx` — fenêtre d'un dossier de projet
  - `client/src/index.css` — jetons et portée `.fiche` ; `client/src/crimson.css` — scènes ;
    `client/src/clair.css` — mode blanc
  - `client/src/lib/theme.ts`, `components/bouton-theme.tsx` — bascule noir / blanc

## Design — DA « Crimson »
> Quatrième direction du site, adoptée le 07/12/2026 à la demande explicite de Youri. Elle
> remplace la « planche de bord » claire. **Les règles complètes sont dans `DESIGN.md`** :
> le lire avant toute évolution visuelle.

L'essentiel :
- Noir pour parcourir, rouge pour la lumière, **fiche argentée (`.fiche`) pour lire**.
- Jamais de texte rouge sur noir. Texte courant à 7:1 minimum, rien sous 13 px : le site
  est vidéoprojeté devant un jury (contrainte explicite de Youri).
- STIX Two Text pour les titres, Geist pour le reste, auto-hébergées.
- Les mains robotiques du hero ont été créées par Youri (avec ChatGPT) : ne pas les changer.
- **Deux modes.** Le noir est celui par défaut ; le blanc (`data-theme="clair"`) est un bouton
  demandé par Youri pour une enseignante. Toute évolution visuelle se vérifie dans les deux.
- Un seul effet au pointeur conservé : l'aimantation des boutons (`useAimant`). Réticule,
  halo et inclinaison ont été retirés à sa demande.
- Le point rouge « en cours » se déduit de `period.startsWith("Depuis")` : rien à saisir.

### Performance des animations — règles issues de mesures
- **Au défilement, n'écrire que `transform` et `opacity`.** Un masque CSS sur une couche
  animée avait coûté 33 images/s (14/09/2026).
- **Un canvas présent coûte même sans dessiner** (18 images/s pour sept canvas, 15/09/2026) :
  `Slot3D` le démonte hors écran. Arrêter la boucle ne suffit pas.
- Écrire dans le DOM par `ref`, jamais un `setState` par image. Pas de `useSpring` au défilement.
- Mesurer avant de pousser : défilement scripté, processeur ×4, médiane de trois essais au
  moins (le banc a ±5 images/s de bruit).

### Modèles 3D
Déposer un `.glb` dans `client/public/modeles/` et remplir une ligne de `modeles.ts`. Mode
d'emploi et limites de poids : `client/public/modeles/README.md`. Tout échec laisse l'image.

### Briefs externes
Youri transmet parfois des prompts produits par un autre modèle. Ils contiennent des faits
**inventés** (grade « Sergent », composants PN532 ou servo sur Locker Room RFID, « Depuis
2026 » et « Blagnac » pour la réserve, certifications) : ne jamais les reprendre.

### Réserve opérationnelle
Le réserviste vit dans l'export `engagement` de `profile.ts`. `grade` et `specialite` sont
vides et **ne s'affichent pas** tant qu'ils le sont : un grade militaire ne se suppose pas.
Pas d'insigne d'unité ni d'emblème de l'Armée de Terre sans autorisation.

### Le référentiel de compétences du BUT (28/09/2026)
`client/src/content/competences.ts` contient les **4 compétences** et les
**29 apprentissages critiques** du parcours ESE (Électronique et systèmes embarqués) :
Concevoir · Vérifier · Assurer le MCO · Implanter.

**Le fichier est GÉNÉRÉ par extraction du PDF officiel**, pas recopié. Le PDF fourni
couvre trois parcours ; seules ses **pages 2 à 5** concernent l'ESE — les pages 7-10
sont EME et 12-15 AII. Les titres de parcours PRÉCÈDENT leur bloc, et l'ordre réel des
pages vient de l'arbre `/Kids`, pas du numéro d'objet : s'y fier donne le mauvais
parcours. Vérification indépendante : la 4ᵉ compétence de l'ESE est « Implanter un
système **matériel ou logiciel** » (les deux autres parcours ont « Installer … énergie »
et « Intégrer … procédé industriel »), et ses codes portent le suffixe `ESE`.

Les libellés sont repris mot pour mot : ne pas les reformuler, des enseignants les
connaissent par cœur.

⚠ **Anomalie du PDF source, laissée telle quelle** : `AC33.03` y apparaît deux fois
(« Produire une procédure de maintenance » et « Proposer un appui technique… »). Le
second est vraisemblablement `AC33.04`. À faire confirmer par l'IUT — ce n'est pas au
site de renuméroter un référentiel officiel.

### Projets : année, compétences et pièces de dossier
Trois champs ajoutés au type `Project` le 28/09/2026 :
- `annee` (1 | 2 | 3) — regroupe les projets dans la section Projets.
- `acs` — codes du référentiel travaillés. ⚠ **PROPOSITION** déduite des descriptions
  que Youri a lui-même écrites, pas une validation. La page l'écrit noir sur blanc :
  « rapprochement proposé …, à valider avec l'enseignant ». Un site ne valide pas une
  compétence, un enseignant si. Ne jamais retirer cette mention.
- `documents` — pièces du dossier (cahier des charges, fiche de mesures, rapport).
  Les fichiers se déposent dans `client/public/dossiers/`. Une pièce déclarée mais
  sans fichier s'affiche « à déposer » : on voit ce que le dossier contient ET ce
  qu'il lui manque, au lieu d'une liste vide.

Dans la section Compétences, le référentiel affiche sur fond rouge le code des apprentissages
déjà travaillés (déduits des `acs` des projets). Ils sont marqués
« travaillés en projet », jamais « validés ».

### `passions` — la section personnelle
`export const passions` dans `profile.ts`, rendu dans la section `#profil`. Les trois
centres d'intérêt viennent des données existantes ; `texte` et chaque `detail` sont
**vides et à écrire par Youri**. Ne rien inventer : une personnalité inventée se
dément au premier entretien.

### Hébergement : Vercel ne change rien aux animations
Question posée par Youri le 15/09/2026, à ressortir si elle revient. GSAP, Three.js,
WebGL et toute la 3D s'exécutent dans le NAVIGATEUR du visiteur. GitHub Pages et
Vercel servent les mêmes fichiers statiques. Changer d'hébergeur n'ouvre aucune
possibilité d'animation — ça ne ferait que déplacer le déploiement.

## Cahier des charges du portfolio BUT2 (11/12/2026)
Exigences de l'IUT, écarts et tâches : `docs/portfolio-but2.md`. À lire avant toute évolution
de la structure ou du contenu. Rendu du lien le **18/01/2027**.

## Git
- Remote GitHub : `origin` → https://github.com/MoniqueGit/Portofolio-Youri.git
- Branche principale : `main`
- Push : `git push origin main` **déploie le site** : jamais sans l'accord explicite de Youri

## Logo Collins Aerospace
- Déposer le fichier dans `client/public/collins/` (PNG ou SVG, fond transparent,
  version claire puisqu'il est posé sur le panneau sombre).
- Le renseigner dans `client/src/content/collins.ts` : `logo: "collins.svg"`.
- Sans logo, la page affiche proprement le nom en typographie : rien n'est cassé.

## Routage GitHub Pages
Le site a deux routes (`/` et `/collins`). GitHub Pages ne sert pas les routes
profondes : `client/public/404.html` les réécrit en `?p=chemin`, et un script en
tête de `client/index.html` les restaure avant le démarrage de l'application.
**Les deux vont ensemble** — modifier l'un sans l'autre casse les liens directs.
Les liens internes passent par `<Link>` de wouter, jamais par `<a href="/...">` :
le site est servi sous `/Portofolio-Youri/`.

⚠ Pour tester le build GitHub Pages en local, `vite preview` a BESOIN de la base,
sinon il sert à la racine et les fichiers renvoient 404 :
`npx vite preview --base /Portofolio-Youri/`

## Photos de projet
- Déposer les images dans `client/public/projets/` (JPG ou WebP, format paysage ~16/10,
  largeur 1200–1600 px, < 300 Ko). La couverture s'affiche entière sur fond rouge (`.cr-photo`) :
  un format portrait convient aussi.
- Les référencer dans `client/src/content/profile.ts` sur le projet concerné :
  `cover: "carte-stm32.jpg"` pour la vignette, `gallery: ["...", "..."]` pour le dossier.
- Sans `cover`, la carte affiche proprement son icône de repli : rien n'est cassé,
  le dossier indique simplement « Photos du projet à venir ».

## Skills installés
De https://github.com/anthropics/skills (Apache 2.0), copiés dans `.claude/skills/` :
- **`frontend-design`** — direction artistique, typographie, et surtout la liste des
  tics visuels qui trahissent une page générée. À relire avant toute évolution de la DA.
- **`webapp-testing`** — outillage Playwright pour piloter le site en local
  (captures, console, découverte d'éléments). `scripts/with_server.py` lance
  `npm run dev:client` et attend que le port réponde avant de jouer le script.

De https://github.com/vercel-labs/skills (MIT), installé par `npx skills add` :
- **`find-skills`** — recherche et installation de skills via `npx skills`.
  Posé dans `.agents/skills/` avec un lien symbolique depuis `.claude/skills/`,
  et tracé dans `skills-lock.json` (source + empreinte SHA-256).
  **Limite dans cet environnement** : `skills.sh` est bloqué par le proxy réseau,
  donc `npx skills find` ne renvoie jamais rien — et il annonce « No skills found »
  au lieu de signaler l'échec réseau. `npx skills add <url github>` fonctionne,
  lui, puisqu'il passe par GitHub.

### Avant d'installer un skill
Un skill, ce sont des instructions que l'agent suivra, avec ses permissions.
Les lire avant installation : chercher les appels réseau sortants, `eval`/`exec`,
et les scripts fournis. Préférer l'installation dans le projet (versionnée) plutôt
qu'en global : le conteneur distant est éphémère, un `-g` disparaît avec lui.

## Dev
- Lancer le frontend : `npm run dev:client` → http://localhost:5000
- `npm run dev` ne fonctionne pas sur Windows (syntaxe NODE_ENV Unix)

---

## Règles absolues
- Ne JAMAIS inventer des expériences, compétences ou projets qui ne sont pas dans ce fichier
- Ne JAMAIS changer les couleurs ou polices sans accord explicite (la DA « Crimson »
  a fait l'objet d'un accord explicite le 07/12/2026)
- Ne JAMAIS remettre "Alexandre Durand", "AD.Systems", "IUT Ville d'Avray", "TECH-DEFENSE SOLUTIONS", "AERO-LAB INNOVATION", "VHDL", "FPGA", "ROS", "OpenCV"
- Toujours vérifier la cohérence avec le CV PDF avant d'ajouter du contenu
- Répartition du contenu, depuis le 15/09/2026 : l'export `experiences` de
  `profile.ts` contient QUATRE entrées (Collins, BDE GEII, Figurant, Hôte de caisse
  Log'in Solutions) et le réserviste vit à part dans l'export `engagement`, rendu par sa
  propre carte. Les cinq expériences réelles sont bien toutes à l'écran — elles
  ne sont simplement pas dans la même liste.
  (Cette note remplace une remarque devenue fausse, qui parlait d'un désaccord entre
  la liste du site et la section « Expériences réelles » ci-dessus. Celle-ci cite
  désormais les quatre, Log'in Solutions comprise : il n'y a plus rien à trancher.)
