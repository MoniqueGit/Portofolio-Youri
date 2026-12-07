import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { modeles } from "@/content/modeles";
import { useMedia } from "@/components/scene";

const b = import.meta.env.BASE_URL;
const Scene3D = lazy(() => import("./scene-3d"));

/** Un modèle absent ou corrompu ne doit jamais casser la page : on garde l'image. */
class Filet extends Component<{ children: ReactNode; surEchec: () => void }, { echec: boolean }> {
  state = { echec: false };
  static getDerivedStateFromError() {
    return { echec: true };
  }
  componentDidCatch() {
    this.props.surEchec();
  }
  render() {
    return this.state.echec ? null : this.props.children;
  }
}

let webgl: boolean | undefined;
function webglDisponible() {
  if (webgl === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

const economieDeDonnees = () =>
  !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

/**
 * Emplacement 3D : l'image d'abord, le modèle ensuite, s'il y en a un.
 *
 * Le canvas n'est monté qu'à l'approche de l'écran et démonté ensuite : mesuré
 * le 15/09/2026, des canvas simplement présents hors écran coûtaient 18 images/s.
 */
export function Slot3D({
  nom,
  repli,
  cadrage = "cover",
  image,
}: {
  nom: string;
  /** Affiché quand l'emplacement n'a pas d'image (une icône, en général). */
  repli?: ReactNode;
  cadrage?: "cover" | "contain";
  /** Remplace l'image simple, par exemple pour l'animer. */
  image?: (src: string) => ReactNode;
}) {
  const modele = modeles[nom] ?? {};
  const hote = useRef<HTMLDivElement>(null);
  const large = useMedia("(min-width: 860px)");
  const [proche, setProche] = useState(false);
  const [pret, setPret] = useState(false);
  const [echec, setEchec] = useState(false);

  const candidat = !!modele.glb && !echec && (large || !!modele.mobile);

  useEffect(() => {
    const el = hote.current;
    if (!el || !candidat || economieDeDonnees() || !webglDisponible()) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        setProche(e.isIntersecting);
        if (!e.isIntersecting) setPret(false);
      },
      { rootMargin: "400px 0px" },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      setProche(false);
      setPret(false);
    };
  }, [candidat]);

  const abandonner = () => {
    setPret(false);
    setEchec(true);
  };

  return (
    <div
      ref={hote}
      className="cr-slot"
      data-pret={pret || undefined}
      data-garde-fond={modele.gardeFond || undefined}
      aria-hidden="true"
    >
      <div className="cr-slot-image">
        {modele.poster && image ? (
          image(`${b}crimson/${modele.poster}`)
        ) : modele.poster ? (
          <img
            src={`${b}crimson/${modele.poster}`}
            alt=""
            draggable={false}
            decoding="async"
            loading="lazy"
            style={{ objectFit: cadrage }}
          />
        ) : (
          <div className="cr-repli">{repli}</div>
        )}
      </div>
      {candidat && proche && (
        <div className="cr-slot-scene">
          <Filet surEchec={abandonner}>
            <Suspense fallback={null}>
              <Scene3D modele={modele} surPret={() => setPret(true)} surEchec={abandonner} />
            </Suspense>
          </Filet>
        </div>
      )}
    </div>
  );
}
