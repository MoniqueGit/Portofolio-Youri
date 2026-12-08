import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  borne, ecartBoucle, melange, Roule, segment, sortie, useMedia, useScene,
} from "@/components/scene";
import { Circuit } from "@/components/module";
import { ProjectDossier, ProjectMedia } from "@/components/project-dossier";
import { academicProjects, personalProjects, type Project } from "@/content/profile";

/* Une année de BUT n'a son filtre que si elle a des projets. */
const FILTRES = [
  {
    nom: "Tous",
    lead: "Ce que j'ai conçu, soudé et débogué. Ouvrez un dossier pour le détail.",
    projets: [...academicProjects, ...personalProjects],
  },
  ...[1, 2, 3]
    .map((annee) => ({
      nom: `BUT ${annee}`,
      lead: "Les projets menés dans le cadre du BUT GEII, de la conception du circuit à la validation du prototype.",
      projets: academicProjects.filter((p) => (p.annee ?? 1) === annee),
    }))
    .filter((f) => f.projets.length > 0),
  {
    nom: "Projets personnels",
    lead: "Des projets lancés de ma propre initiative, parce que la curiosité ne s'arrête pas à la fin du TD.",
    projets: personalProjects,
  },
];

export function Projets() {
  const section = useRef<HTMLDivElement>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  const suite = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const depart = useRef<number | null>(null);
  const glisse = useRef(false);

  const [filtre, setFiltre] = useState(0);
  const [actif, setActif] = useState(0);
  const [annonce, setAnnonce] = useState("");
  const [ouvert, setOuvert] = useState<Project | null>(null);

  const large = useMedia("(min-width: 860px)");
  const epingle = useMedia(
    "(min-width: 860px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
  );

  const { projets, lead } = FILTRES[filtre];
  const n = projets.length;

  /* Le titre ouvre la scène en très grand, puis se range au-dessus des projets. */
  useScene(
    section,
    epingle,
    (boite, vh) => {
      const t = titre.current;
      const s = suite.current;
      if (!t || !s) return;
      const p = borne(-boite.top / (boite.height - vh));
      const range = sortie(segment(p, 0.05, 0.6));
      const milieu = vh / 2 - (t.offsetTop + t.offsetHeight / 2);
      t.style.transform = `translate3d(0, ${(milieu * (1 - range)).toFixed(1)}px, 0) scale(${melange(3.3, 1, range).toFixed(3)})`;
      const monte = sortie(segment(p, 0.25, 0.75));
      s.style.transform = `translate3d(0, ${(vh * 0.7 * (1 - monte)).toFixed(1)}px, 0)`;
      s.style.opacity = segment(p, 0.25, 0.5).toFixed(2);
    },
    () => {
      if (titre.current) titre.current.style.transform = "";
      if (suite.current) suite.current.style.transform = suite.current.style.opacity = "";
    },
  );

  const choisir = (i: number) => {
    const k = ((i % n) + n) % n;
    setActif(k);
    setAnnonce(`Projet ${k + 1} sur ${n} : ${projets[k].title}`);
  };

  const filtrer = (i: number) => {
    setFiltre(i);
    setActif(0);
    setAnnonce("");
    rail.current?.scrollTo({ left: 0 });
  };

  /* Au clavier, on peut atteindre une commande avant que la scène l'ait amenée
     à l'écran : on y défile. */
  const reveler = (e: React.FocusEvent) => {
    const el = section.current;
    if (!epingle || !el || !e.target.matches(":focus-visible")) return;
    const { top, height } = el.getBoundingClientRect();
    if (-top / (height - window.innerHeight) < 0.75) {
      window.scrollTo({ top: window.scrollY + top + height - window.innerHeight, behavior: "instant" });
    }
  };

  return (
    <section id="projets">
      <div ref={section} className="cr-projets">
        <div className="cr-projets-scene">
          <div className="cr-projets-tete">
            <h2 ref={titre} className="cr-projets-titre">
              <em>Projets</em>
            </h2>
          </div>

          <div ref={suite} className="cr-projets-suite" onFocusCapture={reveler}>
            <p className="mx-auto mt-3 max-w-[46rem] px-5 text-center text-muted-foreground min-[860px]:mt-2 min-[1100px]:max-w-none">
              {lead}
            </p>
            <div className="cr-filtres px-5" role="group" aria-label="Filtrer les projets">
              {FILTRES.map((f, i) => (
                <button
                  key={f.nom}
                  type="button"
                  className="cr-filtre"
                  aria-pressed={i === filtre}
                  onClick={() => filtrer(i)}
                >
                  {f.nom}
                </button>
              ))}
            </div>

            <div
              ref={rail}
              className="cr-rail"
              role="group"
              aria-roledescription="carrousel"
              aria-label="Projets"
              onKeyDown={(e) => {
                if (!large) return;
                if (e.key === "ArrowLeft") choisir(actif - 1);
                if (e.key === "ArrowRight") choisir(actif + 1);
              }}
              onPointerDown={(e) => {
                glisse.current = false;
                depart.current = large ? e.clientX : null;
              }}
              onPointerUp={(e) => {
                const dx = depart.current === null ? 0 : e.clientX - depart.current;
                depart.current = null;
                if (Math.abs(dx) < 45) return;
                glisse.current = true;
                choisir(actif + (dx < 0 ? 1 : -1));
              }}
              onPointerCancel={() => (depart.current = null)}
              onClickCapture={(e) => {
                // Un glissement ne doit pas ouvrir le dossier sous le pointeur.
                if (glisse.current) e.stopPropagation();
                glisse.current = false;
              }}
            >
              {projets.map((p, i) => {
                const d = ecartBoucle(i, actif, n);
                const place = d === 0 ? "centre" : Math.abs(d) === 1 ? "cote" : "loin";
                const cache = large && d !== 0;
                return (
                  <article
                    key={p.slug}
                    className="cr-projet"
                    data-place={large ? place : "centre"}
                    style={{ "--d": d } as React.CSSProperties}
                    aria-hidden={cache || undefined}
                    onClick={cache ? () => choisir(i) : undefined}
                  >
                    <div
                      className="cr-projet-visuel cursor-pointer"
                      onClick={cache ? undefined : () => setOuvert(p)}
                    >
                      <ProjectMedia project={p} />
                    </div>
                    <div className="cr-projet-corps">
                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h3 className="!mt-0 font-serif !text-[1.625rem] tracking-[-0.02em]">{p.title}</h3>
                        <span className="shrink-0 text-[0.9375rem] text-muted-foreground">
                          {p.status ? (
                            p.status === "En développement" ? <span className="cr-encours">{p.status}</span> : p.status
                          ) : (
                            p.origin
                          )}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                        <div>
                          <p>{p.summary}</p>
                          {p.equipe && (
                            <p className="text-[0.9375rem] text-muted-foreground">
                              {p.equipe.mention}{" "}
                              <a
                                href={p.equipe.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                draggable={false}
                                className="cr-lien-equipe"
                                tabIndex={cache ? -1 : undefined}
                                aria-label={`${p.equipe.nom}, le projet sur son site (nouvel onglet)`}
                              >
                                {p.equipe.nom}
                              </a>
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            id={`dossier-${p.slug}`}
                            className="cr-btn cr-btn-mini"
                            tabIndex={cache ? -1 : undefined}
                            aria-label={`Ouvrir le dossier du projet ${p.title}`}
                            onClick={() => setOuvert(p)}
                          >
                            <Roule>Ouvrir le dossier</Roule>
                          </button>
                          {p.liens?.[0] && (
                            <a
                              href={p.liens[0].url}
                              target="_blank"
                              rel="noopener noreferrer"
                              draggable={false}
                              className="cr-btn cr-btn-mini cr-btn-creux"
                              tabIndex={cache ? -1 : undefined}
                              aria-label={`${p.liens[0].label} : ${p.title} (nouvel onglet)`}
                            >
                              <Roule>{p.liens[0].label}</Roule>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              <button type="button" className="cr-fleche cr-fleche-g" aria-label="Projet précédent" onClick={() => choisir(actif - 1)}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" className="cr-fleche cr-fleche-d" aria-label="Projet suivant" onClick={() => choisir(actif + 1)}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <p className="sr-only" aria-live="polite">{annonce}</p>
          </div>
        </div>
      </div>

      <div className="cr-cadre pt-16">
        <p className="text-center text-muted-foreground">
          Les projets des années suivantes viendront s'ajouter ici, avec leurs pièces de dossier.
        </p>
        <Etapes />
      </div>

      <ProjectDossier project={ouvert} onClose={() => setOuvert(null)} />
    </section>
  );
}

/** Le déroulé de la carte STM32, repris tel quel de ses données. */
function Etapes() {
  const projet = academicProjects.find((p) => p.slug === "carte-stm32");
  if (!projet) return null;
  return (
    <div className="cr-module cr-module-etapes mt-20" data-ton="vif">
      <div className="cr-module-tete">
        <Circuit />
        <h3 className="cr-module-titre !mt-0">De la soudure à la validation</h3>
        <p className="mt-3 text-muted-foreground">Les trois étapes de la carte STM32, dans l'ordre où elles se font.</p>
      </div>
      <ol className="cr-module-corps cr-etapes">
        {projet.highlights.map((h, i) => (
          <li key={h}>
            <span className="type-chiffre !text-[2.5rem]">{i + 1}</span>
            <p className="mt-2 text-pretty">{h}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
