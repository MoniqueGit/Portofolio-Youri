# Portfolio BUT2 : ce que demande l'IUT, ce qu'il reste à faire

Source : « BUT23 FA - 26-27 - CdC Projets et PF - V2 » (IUT GEII Montpellier), pages 2 et 8.
Youri est en **BUT2, en alternance (FA)** : les parties FI et BUT3 du document ne le concernent pas.

## Dates

| Date | Rendu |
|---|---|
| **11/12/2026** | Fiche technique du projet professionnel (annexe 1) |
| **18/01/2027** | **Lien du portfolio (S3)**, puis oral de 3 min, noté sur 20 en ECom3 |
| 8 au 19/02/2027 | Sujet du projet pro à finaliser avec le maître d'apprentissage |
| 19/02 et 25/02/2027 | Diaporama, puis soutenance (10 min + 5 min de questions) |
| 05/03/2027 | Cahier des charges du projet pro (annexe 1) |
| 11/06/2027 | Rapport du projet pro |
| **21/06/2027** | **Lien du portfolio (S4)** et soutenance, dont 5 min sur le portfolio (6 % du S4) |

## Ce que le portfolio doit contenir

« Seulement 2 rubriques » en BUT2 :

1. **Présentation personnelle** : qui suis-je ? pourquoi ces études et ce parcours ? quel projet
   professionnel ? Avec CV et LinkedIn. Parcours attendu : bac, BUT, après-BUT.
2. **Une seule compétence de BUT2 et ses apprentissages critiques**, développée par l'alternance, les SAE,
   les projets tutorés ou personnels. Avec **preuves** et **autocritique**.

Oral S3 (3 min) : un onglet « Qui je suis ? » et un onglet qui présente **un projet** mettant en
perspective les compétences. Oral S4 (5 min) : le site, et une compétence **en lien avec le projet pro**.

Grille du S4 : navigation logique ; ergonomie (police, couleur, taille, illustrations) ; orthographe ;
mise en valeur du parcours ; projets avec preuves ; présentation personnelle ; projet personnel et
professionnel ; temps ; récit ; conviction ; **autoévaluation**.

## Écarts avec le site actuel

| Demandé | Aujourd'hui | Écart |
|---|---|---|
| 2 rubriques | 6 entrées de menu, plus `/collins` | Structure à revoir |
| Qui suis-je ? | `Profil`, sans réponse à « pourquoi » | Texte de Youri à ajouter |
| Projet pro, après-BUT | Absent | Texte de Youri à ajouter |
| CV | PDF d'avant l'alternance : « BUT1 », « Recherche Alternance 2026-2028 » | **À remplacer par Youri** |
| Une compétence de BUT2 | Les 4 compétences, 3 années, au même niveau | En choisir une et la développer |
| Apprentissages critiques de BUT2 | Les `acs` des projets sont **tous de niveau BUT1** (AC11, AC12) | Aucun AC2x relié |
| Preuves | Photos ; toutes les pièces de dossier sont « à déposer » | Mesures et documents manquants |
| Autocritique | Absente | Champ et textes à créer |

## Choix à confirmer par Youri avant de coder

1. **La compétence. Proposition : « Assurer le MCO »** (AC23.01 à AC23.04). C'est celle de son poste
   en maintenance électronique, donc réutilisable au S4, et la transmission infrarouge (BUT2) l'illustre déjà.
2. **La structure. Proposition :** un menu à deux entrées, « Qui suis-je ? » et « Ma compétence ».
   Rien n'est supprimé : les contenus sont répartis, les autres projets restent accessibles plus bas.

## Tâches

### 1. Structure
- [ ] `content/profile.ts` (`navItems`) et `components/layout.tsx` : deux entrées de menu. Le bouton de
      thème et le contact restent. Vérifier `goTo` et la section active, qui supposent des ancres.
- [ ] Créer les routes `/qui-suis-je` et `/competence` dans `App.tsx` : un onglet par oral, lien direct
      possible. Liens par `<Link>` de wouter ; le repli `404.html` fonctionne déjà.
- [ ] L'accueil garde le hero et oriente vers les deux rubriques. Garder valables les anciennes ancres.

### 2. « Qui suis-je ? »
- [ ] Y réunir profil, parcours, formation, Collins, CV, LinkedIn et contact.
- [ ] Ajouter dans `profile.ts` un export `presentation` : `pourquoi`, `projetPro`, `apresBut`.
      Vides au départ, non affichés tant qu'ils le sont.
- [ ] Frise bac, BUT GEII, après-BUT (cette dernière étape seulement si `apresBut` est rempli).

### 3. « Ma compétence »
- [ ] Créer `content/competence-but2.ts` : clé de la compétence, puis par apprentissage critique :
      `code`, `demarche`, `preuves` (image ou fichier, légende), `autocritique` (`reussi`, `difficile`, `aRefaire`).
      Lire les libellés dans `competences.ts` (`acParCode`), sans les recopier.
- [ ] Mise en page sur fiche argentée (`.fiche`) : l'AC, le projet, les preuves, l'autocritique.
- [ ] Mettre en avant **un** projet complet pour l'oral du S3 (proposition : transmission infrarouge).
- [ ] Les quatre compétences et les BUT1 et BUT3 passent en repli : ils resserviront en BUT3.
- [ ] Garder « rapprochement proposé, à valider avec l'enseignant » : le site ne valide pas une compétence.

Correspondances **proposées**, tirées des textes déjà en ligne :

| AC | Preuve disponible | Manque |
|---|---|---|
| AC23.01 Entretien et contrôle selon une procédure | Aucune | Exemple chez Collins, **si le tuteur l'autorise** |
| AC23.02 Opération de maintenance | Infrarouge : remplacement de la LED ; dé : réparation (BUT1) | Photos avant/après |
| AC23.03 Diagnostiquer un dysfonctionnement | Infrarouge : comparaison de chaque signal avec celui attendu | Relevés d'oscilloscope |
| AC23.04 Identifier la cause racine | Infrarouge : la panne est **localisée** sur la LED | Pourquoi la LED a lâché : à dire par Youri |

### 4. Finitions
- [ ] Remplacer `client/public/cv-youri-figuie.pdf` quand Youri fournit le nouveau CV.
- [ ] Mettre à jour `docs/arborescence-portfolio.*`, livrable du cours.
- [ ] `npm run check`, build, rendu à 375 et 1440 px, noir et blanc, clavier, liens directs.
- [ ] Faire valider par Youri, puis seulement fusionner dans `main`.

## Ce que seul Youri peut fournir

- [ ] Pourquoi le GEII, et pourquoi le parcours ESE.
- [ ] Son projet professionnel et l'après-BUT (BUT3, école d'ingénieur, emploi…).
      Piste publiée sur LinkedIn, qu'il a validée : se spécialiser en systèmes embarqués, avec un intérêt
      pour l'aéronautique, la défense et la robotique.
- [ ] Un CV à jour.
- [ ] Les preuves : captures d'oscilloscope, photos, rapports, dates des projets.
- [ ] L'autocritique de chaque apprentissage critique, avec ses mots.
- [ ] Les missions Collins que son maître d'apprentissage l'autorise à publier.
