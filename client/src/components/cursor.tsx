import { useEffect, useRef } from "react";

/**
 * Aimantation : la commande vient au-devant du pointeur quand il l'approche.
 *
 * Le rectangle de l'élément est mesuré UNE FOIS à l'entrée du pointeur, pas à
 * chaque mouvement : un `getBoundingClientRect()` par image force le navigateur
 * à recalculer la mise en page, ce qui est exactement ce qu'on cherche à éviter.
 */
export function useAimant<T extends HTMLElement>(force = 0.25, course = 14) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let boite: DOMRect | null = null;
    let tx = 0, ty = 0, cx = 0, cy = 0, frame = 0;

    const boucle = () => {
      const dx = tx - cx;
      const dy = ty - cy;
      cx += dx * 0.2;
      cy += dy * 0.2;
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      frame = Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1 ? requestAnimationFrame(boucle) : 0;
    };
    const relancer = () => {
      if (!frame) frame = requestAnimationFrame(boucle);
    };

    const onEnter = () => { boite = el.getBoundingClientRect(); };
    /* La course est BORNÉE. Sans butée, un bouton large se décale de 40 px au
       survol de son bord : il fuit le pointeur au lieu de venir à lui. */
    const borne = (v: number) => Math.max(-course, Math.min(course, v));

    const onMove = (e: PointerEvent) => {
      if (!boite) boite = el.getBoundingClientRect();
      tx = borne((e.clientX - (boite.left + boite.width / 2)) * force);
      ty = borne((e.clientY - (boite.top + boite.height / 2)) * force);
      relancer();
    };
    const onLeave = () => {
      boite = null;
      tx = 0;
      ty = 0;
      relancer();
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [force, course]);

  return ref;
}
