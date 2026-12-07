# DA « Crimson »

Quatrième direction du site, adoptée le 07/12/2026 à la demande de Youri. Adaptée de
[Crimson Reach Template](https://github.com/Kedhareswer/21stdev-my-components/tree/main/components/crimson-reach-template),
par @kedhareswer (« Free to view, copy, and adapt », attribution appréciée).

## Trois matières, une fonction chacune

| Matière | Valeur | Fonction |
|---|---|---|
| Noir | `#000`, tuiles `#121212` | le fond, où on **parcourt** |
| Rouge | `#e3241a`, profond `#a3110b` | la **lumière** : surfaces et voyants « en cours » |
| Argent | `.fiche`, `#f1f1f1` → `#d0d0d0` | le papier : tout ce qui se **lit** longtemps |

L'ivoire `#eae7e0` porte le texte et les boutons.

- **Jamais de texte rouge sur noir** : `#e3241a` n'y fait que 4,5:1.
- **Texte courant à 7:1 minimum, rien sous 13 px** : le site est vidéoprojeté devant un jury.
- Le référentiel du BUT et les dossiers de projet sont **toujours** sur fiche argentée.
- `.fiche` redéfinit les jetons dans sa portée : un composant n'a pas à savoir sur quelle
  matière il est posé.

## Mode blanc

Un bouton de la navigation passe le site en blanc, et une mention en haut de page l'annonce.
Le choix est gardé dans le navigateur ; le noir reste le mode par défaut.

- Jetons sous `[data-theme="clair"]` dans `index.css` ; scènes reprises dans `clair.css`.
  **Le mode noir n'en dépend pas** : une règle de `clair.css` ne peut pas l'abîmer.
- Noir sur blanc pour lire. Les images rouges restent, mais **à côté du texte**, plus dessous.
- Le rouge profond `#a3110b` prend la place de l'ivoire sur les boutons.
- Le script en tête de `index.html` pose le mode avant l'affichage, pour éviter un éclair noir.

## Typographie

- **STIX Two Text** (400, romain et italique) : titres, chiffres, nom de marque.
- **Geist** : tout le reste. Corps 17 px, interligne 1,6. Formation et Compétences (`.cr-ample`) : 18 à 21 px.
- Le premier mot d'un titre de section passe en italique : c'est la signature de la template.
- Polices auto-hébergées par Fontsource. Celles de la template ne contiennent **aucun accent**.

## Mouvement

- Courbe unique : `--ease-crimson`, `cubic-bezier(.22, 1, .36, 1)`.
- Trois scènes épinglées : manifeste, triptyque, projets. Elles passent par `useScene`
  (`components/scene.tsx`), qui ne travaille que lorsque la scène est à l'écran.
- **Au défilement, on n'écrit que `transform` et `opacity`.** Ni flou, ni masque, ni largeur.
- Mouvement réduit, écran bas ou téléphone : les scènes se déplient, tout est visible d'emblée.
- Pas de défilement automatique. Les boutons principaux sont aimantés (`useAimant`).

- **Survol des trois engagements** : une fois séparés, le panneau sous la souris se soulève,
  s'incline et accroche la lumière. L'effet porte sur `.cr-panneau-corps` ; `.cr-panneau`
  est réservé au défilement. Ne jamais écrire les deux sur le même élément.

## Modules

Tout texte qui n'est ni sur fiche ni à côté d'une image est posé dans un module (`.cr-module`,
`components/module.tsx`) : une tête, où se dessine un circuit, et un corps.

- **Rouge (`data-ton="vif"`) : en cours.** Noir (gris en mode blanc) : passé. Hors du parcours, le
  rouge sert d'accent.
- Le **Bus** relie les modules d'une chronologie. Le signal descend avec le défilement et met sous
  tension chaque module atteint (`data-eteint` retiré). Mouvement réduit : tout est allumé.
- Le circuit ne passe jamais sous le texte. Les impulsions ne courent qu'à l'allumage et au survol.

## Emplacements 3D

`content/modeles.ts` déclare les emplacements, `components/slot-3d.tsx` les affiche.
Mode d'emploi pour ajouter un modèle : `client/public/modeles/README.md`.

Three.js n'est téléchargé que si un modèle est déclaré **et** que son emplacement approche
de l'écran. Tout échec laisse l'image en place.
