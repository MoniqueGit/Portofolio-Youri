import { Link } from "wouter";
import { Periode, Roule, Tete } from "@/components/scene";
import { education, engagement, experiences } from "@/content/profile";

type Ligne = {
  periode: string;
  titre: string;
  lieu: string;
  points: readonly string[];
  tags: readonly string[];
  href?: string;
  lien?: string;
};

function Lignes({ lignes }: { lignes: Ligne[] }) {
  return (
    <div className="cr-lignes">
      {lignes.map((l) => (
        <article key={l.titre + l.lieu} className="cr-ligne">
          <div>
            <Periode>{l.periode}</Periode>
            <h3 className="type-heading mt-3">{l.titre}</h3>
            <p className="mt-2 text-muted-foreground">{l.lieu}</p>
          </div>

          <div>
            {l.points.length > 0 && (
              <ul className="max-w-[62ch] space-y-2.5">
                {l.points.map((p) => (
                  <li key={p} className="text-pretty">{p}</li>
                ))}
              </ul>
            )}
            {l.href && (
              <Link href={l.href} className="inline-flex min-h-11 items-center border-b border-foreground/50 font-medium">
                <Roule>{l.lien}</Roule>
              </Link>
            )}
          </div>

          <ul className="flex flex-wrap content-start gap-2">
            {l.tags.map((t) => (
              <li key={t} className="cr-etiquette">{t}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

const [poste, ...autres] = experiences.map(
  (e): Ligne => ({
    periode: e.period,
    titre: e.role,
    lieu: e.company,
    points: e.bullets,
    tags: e.tags,
    href: e.href,
    lien: e.hrefLabel,
  }),
);

/* Grade et spécialité n'apparaissent que si Youri les a renseignés. */
const reserve: Ligne = {
  periode: engagement.since,
  titre: engagement.role,
  lieu: `${engagement.branch}, ${engagement.unit}, ${engagement.location}`,
  points: engagement.apports,
  tags: [engagement.grade, engagement.specialite, engagement.statut, ...engagement.tags].filter(Boolean),
};

const formation = education.map(
  (e): Ligne => ({ periode: e.period, titre: e.degree, lieu: e.school, points: [e.detail], tags: e.modules }),
);

export function Parcours() {
  return (
    <section id="parcours" className="cr-section">
      <div className="cr-cadre">
        <Tete
          titre="Expériences"
          lead="Des environnements très différents, un même fil conducteur : faire ce qui est demandé, correctement, avec l'équipe."
        />
        <Lignes lignes={[poste, reserve, ...autres]} />

        <div className="cr-ample mt-[clamp(5rem,9vw,8rem)]">
          <Tete titre="Formation" />
          <Lignes lignes={formation} />
        </div>
      </div>
    </section>
  );
}
