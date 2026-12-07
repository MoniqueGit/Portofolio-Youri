# Ajouter un modèle 3D

1. Déposer le fichier `.glb` dans ce dossier.
2. Dans `client/src/content/modeles.ts`, renseigner `glb` sur l'emplacement voulu :

```ts
"hero-gauche": { poster: "hand-top.webp", glb: "mon-modele.glb", echelle: 1, rotation: [0, 0.4, 0] },
```

C'est tout : le modèle est centré et mis à l'échelle automatiquement.

## Limites à respecter

| | Maximum |
|---|---|
| Format | `.glb` (pas `.gltf` + fichiers séparés) |
| Poids | 2 Mo |
| Triangles | 100 000 |
| Textures | 1024 × 1024 px |

Pour alléger un fichier (compression Meshopt ; **pas Draco**, non pris en charge ici) :

```bash
npx @gltf-transform/cli optimize entree.glb sortie.glb --compress meshopt --texture-compress webp --texture-size 1024
```

## Réglages

| Clé | Effet |
|---|---|
| `echelle` | 1 = remplit l'emplacement |
| `position` | décalage droite / haut / avant, en fraction de l'emplacement |
| `rotation` | radians autour de x, y, z |
| `mouvement` | `"flotte"` (défaut), `"tourne"` ou `"fixe"` |
| `mobile` | `true` pour l'afficher aussi sur téléphone |
| `gardeFond` | `true` pour laisser l'image derrière le modèle |

L'image reste affichée si le fichier manque, si l'appareil ne sait pas faire de 3D, ou si le
visiteur économise ses données.
