/**
 * Emplacements 3D du site.
 *
 * Pour poser un modèle : déposer le fichier `.glb` dans `client/public/modeles/`,
 * puis renseigner `glb` sur la ligne voulue. Tant que `glb` est absent, l'image
 * (ou l'icône) reste affichée et Three.js n'est pas téléchargé.
 * Réglages et limites de poids : `client/public/modeles/README.md`.
 */
export type Modele = {
  /** Image de repli, dans `client/public/crimson/`. */
  poster?: string;
  /** Fichier du modèle, dans `client/public/modeles/`. */
  glb?: string;
  /** 1 = le modèle remplit l'emplacement. */
  echelle?: number;
  /** Décalage en fraction de l'emplacement : droite, haut, avant. */
  position?: [number, number, number];
  /** Orientation en radians, autour de x, y, z. */
  rotation?: [number, number, number];
  mouvement?: "flotte" | "tourne" | "fixe";
  /** Vrai : le modèle se charge aussi sous 860 px de large. */
  mobile?: boolean;
  /** Vrai : l'image reste derrière le modèle au lieu de s'effacer. */
  gardeFond?: boolean;
};

export const modeles: Record<string, Modele> = {
  "hero-gauche": { poster: "hand-top.webp", mouvement: "fixe" },
  "hero-droite": { poster: "hand-bottom.webp", mouvement: "fixe" },

  "competence-programmation": {},
  "competence-electronique": {},
  "competence-outils": {},
  "competence-logiciels": {},

  "projet-de-electronique": {},
  "projet-carte-stm32": {},
  "projet-robot-suiveur-de-ligne": {},
  "projet-shield-moteur": {},
  "projet-transmission-infrarouge": {},
  "projet-capteur-pt100": {},
  "projet-testeur-de-batterie": {},
  "projet-commande-de-malaxeur": {},
  "projet-tracker-de-lumiere": {},
  "projet-locker-room-rfid": {},
  "projet-recoover": {},
  "projet-atlas-stay": {},
  "projet-nlmb-collection": {},

  cloture: { poster: "fin.webp", gardeFond: true },
};
