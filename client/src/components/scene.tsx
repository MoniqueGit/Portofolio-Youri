import { useEffect, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";

/* Fonctions de calcul reprises de Crimson Reach Template (@kedhareswer). */
export const borne = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
/** 0 → 1 quand p va de a à b. */
export const segment = (p: number, a: number, b: number) => borne((p - a) / (b - a));
export const sortie = (t: number) => 1 - Math.pow(1 - t, 3);
export const entreeSortie = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const melange = (a: number, b: number, t: number) => a + (b - a) * t;

/** Écart signé le plus court entre l'élément i et l'élément actif, sur une boucle de n. */
export const ecartBoucle = (i: number, actif: number, n: number) => {
  let d = (((i - actif) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
};

export function useMedia(requete: string) {
  return useSyncExternalStore(
    (rappel) => {
      const m = window.matchMedia(requete);
      m.addEventListener("change", rappel);
      return () => m.removeEventListener("change", rappel);
    },
    () => window.matchMedia(requete).matches,
    () => false,
  );
}

/**
 * Mouvement piloté par le défilement.
 *
 * `dessiner` reçoit le rectangle de l'élément et la hauteur de la fenêtre, et
 * écrit directement dans le DOM : un rendu React par image coûterait trop cher.
 * Rien ne tourne tant que l'élément n'est pas à l'écran.
 *
 * Quand `actif` passe à faux, `effacer` retire ce qui a été écrit : sans cela,
 * une fenêtre rétrécie garderait les transformations de la version large.
 */
export function useScene<T extends HTMLElement>(
  ref: RefObject<T | null>,
  actif: boolean,
  dessiner: (boite: DOMRect, vh: number) => void,
  effacer?: () => void,
) {
  const rappels = useRef({ dessiner, effacer });
  rappels.current = { dessiner, effacer };

  useEffect(() => {
    const el = ref.current;
    if (!el || !actif) return;

    let frame = 0;
    const image = () => {
      frame = 0;
      rappels.current.dessiner(el.getBoundingClientRect(), window.innerHeight);
    };
    const demander = () => {
      if (!frame) frame = requestAnimationFrame(image);
    };

    let ecoute = false;
    const ecouter = (oui: boolean) => {
      if (oui === ecoute) return;
      ecoute = oui;
      const f = oui ? window.addEventListener : window.removeEventListener;
      f("scroll", demander, { passive: true } as AddEventListenerOptions);
      f("resize", demander);
    };

    const obs = new IntersectionObserver(
      ([e]) => {
        ecouter(e.isIntersecting);
        demander();
      },
      { rootMargin: "15% 0px" },
    );
    obs.observe(el);
    image();

    return () => {
      obs.disconnect();
      ecouter(false);
      cancelAnimationFrame(frame);
      rappels.current.effacer?.();
    };
  }, [ref, actif]);
}

/** Libellé qui roule au survol de son lien ou de son bouton. */
export function Roule({ children }: { children: ReactNode }) {
  return (
    <span className="cr-roule">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/** Titre de section : le premier mot en italique, signature de la DA. */
export function TitreItalique({ children }: { children: string }) {
  const [premier, ...reste] = children.split(" ");
  return (
    <>
      <em>{premier}</em>
      {reste.length > 0 && ` ${reste.join(" ")}`}
    </>
  );
}

export function Tete({ titre, lead }: { titre: string; lead?: string }) {
  return (
    <div className="cr-tete">
      <h2 className="type-title">
        <TitreItalique>{titre}</TitreItalique>
      </h2>
      {lead && <p className="type-lead">{lead}</p>}
    </div>
  );
}

/** « Depuis 2026 » est la seule chose à lire pour savoir si c'est en cours. */
export const enCours = (periode: string) => periode.trimStart().startsWith("Depuis");

export function Periode({ children, ton }: { children: string; ton?: boolean }) {
  return (
    <span className={`type-data text-[0.9375rem] ${enCours(children) ? "cr-encours" : ton ? "" : "text-muted-foreground"} ${ton ? "!text-current" : ""}`}>
      {children}
    </span>
  );
}
