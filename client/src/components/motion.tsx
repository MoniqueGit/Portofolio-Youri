import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Courbe unique du site : démarrage franc, décélération longue. C'est ce qui
 * donne la sensation d'une masse qui se pose, par opposition au `ease-in-out`
 * par défaut qui paraît mou.
 */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Relevé chiffré qui se stabilise en entrant à l'écran.
 *
 * Ce n'est pas une apparition décorative : le mouvement MONTRE la valeur qui
 * arrive, comme un afficheur qui se cale. Il ne joue qu'une fois.
 */
export function Readout({
  value,
  decimals = 0,
  className = "",
}: {
  value: number;
  decimals?: number;
  className?: string;
}) {
  const hote = useRef<HTMLSpanElement>(null);
  const chiffre = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(hote, { once: true, margin: "0px 0px -8% 0px" });

  const format = (n: number) =>
    n.toLocaleString("fr-FR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  useEffect(() => {
    const el = chiffre.current;
    if (!el) return;

    if (reduced) {
      el.textContent = format(value);
      return;
    }
    if (!inView) return;

    /*
     * On écrit directement dans le DOM plutôt que de passer par un state React.
     * Un `setState` par image, c'est un rendu React complet soixante fois par
     * seconde pour changer trois caractères — du travail sur le fil principal,
     * exactement ce qui fait tomber les images.
     */
    const duree = 1100;
    const debut = performance.now();
    let frame = 0;

    const pas = (now: number) => {
      const t = Math.min((now - debut) / duree, 1);
      const adouci = 1 - Math.pow(1 - t, 4);
      el.textContent = format(value * adouci);
      if (t < 1) frame = requestAnimationFrame(pas);
    };

    frame = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value, decimals]);

  /*
   * La valeur finale est portée par `aria-label` et le compteur masqué aux
   * technologies d'assistance : un lecteur d'écran doit entendre « 30,2 », pas
   * le défilement des valeurs intermédiaires.
   */
  return (
    <span ref={hote} className={className} aria-label={format(value)} role="text">
      <span ref={chiffre} aria-hidden="true">
        {reduced ? format(value) : format(0)}
      </span>
    </span>
  );
}
