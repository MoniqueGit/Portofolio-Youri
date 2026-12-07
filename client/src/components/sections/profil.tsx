import { Fragment, useRef } from "react";
import { Link } from "wouter";
import { Cpu, Dumbbell, Tent } from "lucide-react";
import {
  borne, entreeSortie, Periode, Roule, segment, sortie, TitreItalique, useMedia, useScene,
} from "@/components/scene";
import { about, education, engagement, experiences, passions, skillGroups } from "@/content/profile";

const b = import.meta.env.BASE_URL;

const competences = (label: string) =>
  skillGroups.find((g) => g.label === label)?.skills.map((s) => s.name) ?? [];
/** Ce que Youri utilise vraiment, tiré de ses groupes de compétences. */
const OUTILS = [
  ...competences("Programmation"), "STM32", "ESP32", ...competences("Outils"), ...competences("Logiciels"),
];

function Manifeste() {
  const section = useRef<HTMLDivElement>(null);
  const texte = useRef<HTMLParagraphElement>(null);
  const anime = useMedia("(prefers-reduced-motion: no-preference)");
  const mots = about.intro.split(" ");

  useScene(
    section,
    anime,
    (boite, vh) => {
      const encres = texte.current?.querySelectorAll<HTMLElement>(".cr-encre");
      if (!encres) return;
      const r = borne((vh * 0.45 - boite.top) / (boite.height - vh * 0.75));
      // En mode blanc, le texte à venir doit déjà pouvoir se lire.
      const pale = document.documentElement.dataset.theme === "clair" ? 0.62 : 0.3;
      encres.forEach((m, i) => {
        m.style.opacity = (pale + (1 - pale) * borne(r * (encres.length + 5) - i)).toFixed(2);
      });
    },
    () => texte.current?.querySelectorAll<HTMLElement>(".cr-encre").forEach((m) => (m.style.opacity = "")),
  );

  return (
    <div ref={section} className="cr-manifeste">
      <div className="cr-manifeste-scene cr-points">
        <div className="cr-manifeste-texte">
          <p className="sr-only">{about.intro}</p>
          <p ref={texte} aria-hidden="true">
            {mots.map((m, i) => (
              <Fragment key={i}>
                <span className="cr-encre">{m}</span>{" "}
              </Fragment>
            ))}
          </p>
        </div>
        {/* Les outils sont listés en toutes lettres dans Compétences. */}
        <div className="cr-bande" aria-hidden="true">
          <div className="cr-piste">
            {[0, 1].map((lot) => (
              <div key={lot} className="cr-lot">
                {OUTILS.map((o) => (
                  <span key={o} className="cr-outil">{o}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const ICONES_PASSION = [Tent, Dumbbell, Cpu];

function Mur() {
  const faits = about.facts.filter((f) => f.label !== "Centres d'intérêt");
  return (
    <div className="cr-cadre py-[clamp(4rem,8vw,7rem)]">
      <h2 className="type-title mx-auto max-w-[26ch] text-center">
        <TitreItalique>Apprendre en faisant, pas seulement en écoutant.</TitreItalique>
      </h2>

      <div className="mt-14 grid gap-2.5 md:grid-cols-3">
        {faits.map((f) => (
          <div key={f.label} className="cr-tuile">
            <h3 className="type-label text-muted-foreground">{f.label}</h3>
            <ul className="mt-4 space-y-1.5 text-[1.125rem] leading-snug">
              {f.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        <div id="passions" className="cr-tuile scroll-mt-28 md:col-span-3">
          <div className="grid gap-6 md:grid-cols-3 md:items-start">
            <div className="md:col-span-3">
              <h3 className="type-heading">En dehors de l'électronique</h3>
              {passions.texte && <p className="type-lead mt-3 text-muted-foreground">{passions.texte}</p>}
            </div>
            {passions.centres.map((c, i) => {
              const Icone = ICONES_PASSION[i] ?? Cpu;
              return (
                <div key={c.nom} className="flex items-start gap-3.5">
                  <Icone className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-[1.125rem] leading-snug">{c.nom}</p>
                    {c.detail && <p className="mt-1 text-muted-foreground">{c.detail}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const [but] = education;
const [poste] = experiences;

const ENGAGEMENTS = [
  { ton: "argent", titre: "BUT GEII", lieu: but.school, periode: but.period, texte: but.detail, points: but.modules },
  {
    ton: "rouge",
    titre: "Collins Aerospace",
    lieu: "Site de Blagnac",
    periode: poste.period,
    texte: poste.role,
    points: poste.tags,
    href: poste.href,
    lien: poste.hrefLabel,
  },
  {
    ton: "noir",
    titre: engagement.unit,
    lieu: `${engagement.branch}, ${engagement.location}`,
    periode: engagement.since,
    texte: engagement.role,
    points: engagement.tags,
  },
];

const EVENTAIL = [-7, 0, 6];

/**
 * Le panneau survolé s'incline vers la souris et accroche la lumière. L'effet porte
 * sur `.cr-panneau-corps`, jamais sur `.cr-panneau`, dont le défilement écrit le
 * `transform` : les deux mouvements s'additionnent sans se disputer.
 */
function incliner(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const { left, top, width, height } = el.getBoundingClientRect();
  const x = borne((e.clientX - left) / width) - 0.5;
  const y = borne((e.clientY - top) / height) - 0.5;
  // Une fois le panneau retourné, son axe horizontal l'est aussi.
  const sens = new DOMMatrix(getComputedStyle(el).transform).m11 < 0 ? -1 : 1;
  el.style.setProperty("--rx", `${(-y * 13 * sens).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 15).toFixed(2)}deg`);
  el.style.setProperty("--ex", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--ey", `${(y * 100).toFixed(1)}%`);
}

/**
 * Une seule image, coupée en trois, dont chaque morceau se retourne.
 * Uniquement des `transform` : les panneaux gardent leur taille.
 */
function Triptyque() {
  const section = useRef<HTMLDivElement>(null);
  const cartes = useRef<HTMLDivElement>(null);
  const epingle = useMedia(
    "(min-width: 860px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
  );

  const panneaux = () => cartes.current?.querySelectorAll<HTMLElement>(".cr-panneau");

  useScene(
    section,
    epingle,
    (boite, vh) => {
      const p = borne(-boite.top / (boite.height - vh));
      const coupe = sortie(segment(p, 0.16, 0.32));
      const ouvert = sortie(segment(p, 0.56, 0.76));
      const ps = panneaux();
      if (!ps?.length) return;
      const l = ps[0].offsetWidth;
      cartes.current!.toggleAttribute("data-coupe", coupe > 0.02);
      ps.forEach((el, i) => {
        const k = i - 1;
        const tour = 180 * entreeSortie(segment(p, 0.34 + i * 0.04, 0.56 + i * 0.04));
        const x = k * l * (1 + 0.07 * coupe + 0.06 * ouvert);
        const y = Math.abs(k) * l * 0.05 * ouvert;
        el.style.transform =
          `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateZ(${(EVENTAIL[i] * ouvert).toFixed(2)}deg) rotateY(${tour.toFixed(2)}deg)`;
      });
    },
    () => {
      panneaux()?.forEach((el) => (el.style.transform = ""));
    },
  );

  /* Le lien est au dos d'un panneau : au clavier, on va là où il est retourné. */
  const reveler = () => {
    const el = section.current;
    if (!epingle || !el) return;
    const { top, height } = el.getBoundingClientRect();
    if (-top / (height - window.innerHeight) < 0.6) {
      window.scrollTo({ top: window.scrollY + top + (height - window.innerHeight) * 0.9, behavior: "instant" });
    }
  };

  return (
    <div ref={section} className="cr-triptyque">
      <div className="cr-trip-scene">
        <h2 className="type-title text-center">
          <TitreItalique>Trois engagements, menés en même temps</TitreItalique>
        </h2>
        <div ref={cartes} className="cr-trip-cartes" data-coupe={epingle ? undefined : ""} onFocusCapture={reveler}>
          {ENGAGEMENTS.map((e, i) => (
            <div key={e.titre} className="cr-panneau" onPointerMove={incliner}>
              <div className="cr-panneau-corps">
                <div
                  className="cr-face-avant"
                  aria-hidden="true"
                  style={{ backgroundImage: `url(${b}crimson/engagements.webp)`, backgroundPosition: `${i * 50}% 50%` }}
                >
                  <span className="cr-eclat" />
                </div>
                <article className={`cr-face-dos cr-ton-${e.ton}`}>
                  <span className="cr-eclat" aria-hidden="true" />
                  <Periode ton>{e.periode}</Periode>
                  <h3 className="font-serif">{e.titre}</h3>
                  <p className="mt-2">{e.lieu}</p>
                  <div className="mt-auto pt-6">
                    <p className="!text-[1.0625rem] font-medium">{e.texte}</p>
                    <p className="mt-1.5">{e.points.join(", ")}</p>
                    {e.href && (
                      <Link href={e.href} className="mt-3 inline-flex min-h-11 items-center border-b border-current text-[0.9375rem] font-medium">
                        <Roule>{e.lien}</Roule>
                      </Link>
                    )}
                  </div>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Profil() {
  return (
    <section id="profil">
      <Manifeste />
      <Mur />
      <Triptyque />
    </section>
  );
}
