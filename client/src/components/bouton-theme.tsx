import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";

/** Bascule entre le mode d'origine et le mode blanc, dans la navigation. */
export function BoutonTheme() {
  const { clair, basculer } = useTheme();
  const Icone = clair ? Moon : Sun;
  const libelle = clair ? "Mode noir" : "Mode blanc";
  return (
    <button type="button" className="cr-theme" onClick={basculer} aria-label={libelle}>
      <Icone className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
      <span>{libelle}</span>
    </button>
  );
}

/** L'invitation en haut de page. Elle n'a plus rien à dire une fois le site en blanc. */
export function MentionTheme() {
  const { clair, basculer } = useTheme();
  if (clair) return null;
  // La mention disparaît au clic : le focus passe au bouton qui permet de revenir.
  const passerEnBlanc = () => {
    document.querySelector<HTMLElement>(".cr-theme")?.focus({ preventScroll: true });
    basculer();
  };
  return (
    <button type="button" className="cr-mention" onClick={passerEnBlanc}>
      Si vous avez du mal à lire, <span>mettez le site en blanc</span>.
    </button>
  );
}
