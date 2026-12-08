import { useRef, useState } from "react";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Slot3D } from "@/components/slot-3d";
import type { Project } from "@/content/profile";
import { acParCode } from "@/content/competences";

const b = import.meta.env.BASE_URL;
/** Les photos de projet se déposent dans client/public/projets/. */
const photo = (f: string) => `${b}projets/${f}`;
/** Les pièces de dossier se déposent dans client/public/dossiers/. */
const piece = (f: string) => `${b}dossiers/${f}`;

/** La photo du projet si elle existe, sinon son emplacement 3D. */
export function ProjectMedia({ project }: { project: Project }) {
  const [absente, setAbsente] = useState(false);
  const Icone = project.icon;
  if (project.cover && !absente) {
    return (
      <div className="cr-photo">
        <img
          src={photo(project.cover)}
          alt={`Projet ${project.title}`}
          onError={() => setAbsente(true)}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
    );
  }
  return <Slot3D nom={`projet-${project.slug}`} repli={<Icone strokeWidth={1} />} />;
}

function Titre({ children }: { children: string }) {
  return <h3 className="mt-9 border-t pt-5 font-semibold">{children}</h3>;
}

function Lien({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-12 items-center gap-3 rounded-lg border bg-surface px-4 py-2.5 transition-colors hover:bg-white"
    >
      <span className="flex-1">
        {label}
        <span className="sr-only"> (nouvel onglet)</span>
      </span>
      <span className="hidden text-[0.9375rem] text-muted-foreground sm:inline">{new URL(url).host}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

function Points({ titre, points }: { titre: string; points: string[] }) {
  return (
    <>
      <Titre>{titre}</Titre>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        {points.map((p) => (
          <li key={p} className="text-pretty">{p}</li>
        ))}
      </ul>
    </>
  );
}

/** Le dossier d'un projet : on s'y arrête pour lire, donc sur fiche argentée. */
export function ProjectDossier({ project: ouvert, onClose }: { project: Project | null; onClose: () => void }) {
  // Gardé pendant la fermeture : sinon la fenêtre se vide avant d'avoir disparu.
  const dernier = useRef(ouvert);
  if (ouvert) dernier.current = ouvert;
  const project = dernier.current;

  return (
    <Dialog open={ouvert !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        // Sans déclencheur déclaré, Radix perdrait le focus : on le rend au bouton du projet.
        onCloseAutoFocus={() => document.getElementById(`dossier-${project?.slug}`)?.focus({ preventScroll: true })}
        className="fiche max-h-[88dvh] w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-[14px] border-0 p-0"
      >
        {project && (
          <article>
            <div className={`w-full overflow-hidden ${project.cover ? "aspect-[16/9]" : "h-36 sm:h-44"}`}>
              <ProjectMedia project={project} />
            </div>

            <div className="p-6 sm:p-10">
              <DialogTitle className="type-title !text-[clamp(2rem,4vw,3rem)] !font-normal">{project.title}</DialogTitle>
              <DialogDescription className="mt-2.5 !text-[1.0625rem]">{project.context}</DialogDescription>
              <p className="mt-6 max-w-[65ch] text-pretty">{project.desc}</p>

              {project.note && (
                <div className="mt-6 rounded-lg border bg-surface px-5 py-4">
                  <p className="font-semibold">{project.note.titre}</p>
                  <p className="mt-1 text-pretty">{project.note.texte}</p>
                </div>
              )}

              {!!project.liens?.length && (
                <>
                  <Titre>En ligne</Titre>
                  <ul className="mt-4 grid gap-2">
                    {project.liens.map((l) => (
                      <li key={l.url}>
                        <Lien {...l} />
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {project.equipe && (
                <>
                  <Titre>{`${project.equipe.mention} ${project.equipe.nom}`}</Titre>
                  <div className="mt-4">
                    <Lien label="Voir ce projet sur son site" url={project.equipe.url} />
                  </div>
                </>
              )}

              {project.highlights.length > 0 && <Points titre="Ce que j'ai fait" points={project.highlights} />}
              {project.fonctions && <Points {...project.fonctions} />}

              {!!project.acs?.length && (
                <>
                  <Titre>Compétences du BUT travaillées</Titre>
                  <ul className="mt-3 space-y-3">
                    {project.acs.map((code) => {
                      const ac = acParCode.get(code);
                      return (
                        ac && (
                          <li key={code} className="leading-snug">
                            <span className="type-data mr-2 inline-block rounded bg-rouge-profond px-1.5 py-0.5 text-[0.875rem] font-semibold text-white">
                              {ac.code}
                            </span>
                            {ac.libelle} <span className="text-muted-foreground">({ac.competence.nom})</span>
                          </li>
                        )
                      );
                    })}
                  </ul>
                  {/* Une compétence ne s'auto-déclare pas : ne jamais retirer cette mention. */}
                  <p className="mt-4 text-[0.9375rem] text-muted-foreground">
                    Rapprochement proposé à partir du travail réalisé, à valider avec l'enseignant.
                  </p>
                </>
              )}

              {!!project.documents?.length && (
                <>
                  <Titre>Pièces du dossier</Titre>
                  <ul className="mt-4 grid gap-2">
                    {project.documents.map((d) => (
                      <li key={d.type + d.titre}>
                        {d.fichier ? (
                          <a
                            href={piece(d.fichier)}
                            download
                            className="flex min-h-12 items-center gap-3 rounded-lg bg-surface px-4 py-2.5 transition-colors hover:bg-white"
                          >
                            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span className="flex-1">{d.titre}</span>
                            <span className="hidden text-[0.9375rem] text-muted-foreground sm:inline">{d.type}</span>
                            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          /* Emplacement vide : le pointillé le dit avant le texte. */
                          <div className="flex min-h-12 items-center gap-3 rounded-lg border border-dashed border-input px-4 py-2.5 text-muted-foreground">
                            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span className="flex-1">{d.titre}</span>
                            <span className="hidden text-[0.9375rem] sm:inline">{d.type}</span>
                            <span className="whitespace-nowrap text-[0.9375rem] font-medium">à déposer</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <Titre>Technologies et méthodes</Titre>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="cr-etiquette">{t}</li>
                ))}
                {/* Avec un encart, l'état du projet est déjà dit plus haut. */}
                {project.status && !project.note && <li className="cr-etiquette font-semibold">{project.status}</li>}
              </ul>

              {!!project.gallery?.length && (
                <>
                  <Titre>Photos</Titre>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.gallery.map((g, i) => (
                      <img
                        key={g}
                        src={photo(g)}
                        alt={`${project.title}, photo ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full rounded-md object-cover"
                      />
                    ))}
                  </div>
                </>
              )}

              {!project.cover && <p className="mt-8 text-[0.9375rem] text-muted-foreground">Photos du projet à venir.</p>}
            </div>
          </article>
        )}
      </DialogContent>
    </Dialog>
  );
}
