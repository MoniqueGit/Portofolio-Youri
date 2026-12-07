import { useSyncExternalStore } from "react";

/*
 * Mode blanc : `data-theme="clair"` sur <html>. Le choix est relu avant le
 * premier affichage par le script en tête de `client/index.html`.
 */
const racine = document.documentElement;
const abonnes = new Set<() => void>();
const estClair = () => racine.dataset.theme === "clair";

function appliquer(clair: boolean) {
  if (clair) racine.dataset.theme = "clair";
  else delete racine.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", clair ? "#ffffff" : "#000000");
  abonnes.forEach((f) => f());
}

function basculer() {
  const clair = !estClair();
  try {
    localStorage.setItem("theme", clair ? "clair" : "sombre");
  } catch {
    // Stockage refusé : le choix vaut pour cette visite.
  }
  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calme || !document.startViewTransition) appliquer(clair);
  else document.startViewTransition(() => appliquer(clair));
}

export function useTheme() {
  const clair = useSyncExternalStore(
    (f) => {
      abonnes.add(f);
      return () => abonnes.delete(f);
    },
    estClair,
  );
  return { clair, basculer };
}
