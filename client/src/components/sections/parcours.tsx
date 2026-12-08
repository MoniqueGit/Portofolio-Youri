import { Link } from "wouter";
import { Bus, Circuit } from "@/components/module";
import { enCours, Periode, Roule, Tete } from "@/components/scene";
import { education, engagement, experiences } from "@/content/profile";

type Ligne = {
  periode: string;
  titre: string;
  lieu: string;
  points: readonly string[];
  tags: readonly string[];
  href?: string;
  lien?: string;
  logo?: string;
};

/** Les deux-points ne passent pas seuls à la ligne. */
const insecable = (s: string) => s.replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

function Etiquettes({ tags }: { tags: readonly string[] }) {
  if (!tags.length) return null;
  return (
    <ul className="cr-module-tags">
      {tags.map((t) => (
        <li key={t} className="cr-etiquette">{t}</li>
      ))}
    </ul>
  );
}

/** Rouge : en cours. Noir : passé. Sans détail à lister, le module est d'un seul tenant. */
function Modules({ lignes }: { lignes: Ligne[] }) {
  return (
    <Bus>
      {lignes.map((l) => {
        const plein = l.points.length === 0 && !l.logo;
        return (
          <article
            key={l.titre + l.lieu}
            className={`cr-module ${plein ? "cr-module-plein" : ""}`}
            data-ton={enCours(l.periode) ? "vif" : undefined}
          >
            <div className="cr-module-tete">
              <Circuit />
              <Periode>{l.periode}</Periode>
              <h3 className="cr-module-titre">{l.titre}</h3>
              <p className="mt-2.5 text-muted-foreground">{insecable(l.lieu)}</p>
              {l.href && (
                <Link href={l.href} className="cr-btn mt-7">
                  <Roule>{l.lien}</Roule>
                </Link>
              )}
              {plein && <Etiquettes tags={l.tags} />}
            </div>

            {!plein && (
              <div className="cr-module-corps">
                {l.logo && (
                  <img
                    src={`${import.meta.env.BASE_URL}parcours/${l.logo}`}
                    alt=""
                    width={214}
                    height={247}
                    loading="lazy"
                    decoding="async"
                    className="cr-module-logo"
                  />
                )}
                {l.points.length > 0 && (
                  <ul className={l.points.length > 1 ? "cr-module-points" : "cr-module-phrase"}>
                    {l.points.map((p) => (
                      <li key={p}>{insecable(p)}</li>
                    ))}
                  </ul>
                )}
                <Etiquettes tags={l.tags} />
              </div>
            )}
          </article>
        );
      })}
    </Bus>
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
    logo: e.logo,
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
        <Modules lignes={[poste, reserve, ...autres]} />

        <div className="cr-ample mt-[clamp(5rem,9vw,8rem)]">
          <Tete titre="Formation" />
          <Modules lignes={formation} />
        </div>
      </div>
    </section>
  );
}
