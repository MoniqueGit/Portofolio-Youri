import { Circuit } from "@/components/module";
import { Tete } from "@/components/scene";
import { Slot3D } from "@/components/slot-3d";
import { academicProjects, skillGroups, softSkills } from "@/content/profile";
import { diplome, parcours, referentiel } from "@/content/competences";

/** « Électronique » → « electronique », pour retrouver l'emplacement 3D. */
const cle = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function Competences() {
  return (
    <section id="competences" className="cr-section cr-ample">
      <div className="cr-cadre">
        <Tete
          titre="Ce que je sais faire aujourd'hui."
          lead="Des acquis de BUT, complétés par ce que j'explore de mon côté et par ce que j'apprends en entreprise. Ni plus, ni moins."
        />

        <div className="cr-modules">
          {skillGroups.map((g) => (
            <article key={g.label} className="cr-module cr-module-image">
              <div className="cr-module-corps">
                <h3 className="cr-module-titre">{g.label}</h3>
                <dl className="cr-module-acquis" data-n={g.skills.length}>
                  {g.skills.map((s) => (
                    <div key={s.name}>
                      <dt className="font-medium">{s.name}</dt>
                      <dd className="text-muted-foreground">{s.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="cr-module-visuel">
                <Slot3D nom={`competence-${cle(g.label)}`} repli={<g.icon strokeWidth={1} />} />
              </div>
            </article>
          ))}

          <div className="cr-module cr-module-bref" data-ton="vif">
            <div className="cr-module-tete justify-center">
              <Circuit />
              <h3 className="cr-module-titre !mt-0">Savoir-être</h3>
            </div>
            <div className="cr-module-corps">
              <ul className="cr-module-tags !mt-0">
                {softSkills.map((s) => (
                  <li key={s} className="cr-etiquette">{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Referentiel />
      </div>
    </section>
  );
}

/**
 * Le référentiel officiel, sur fiche argentée : il doit pouvoir être projeté et
 * lu d'emblée. Un apprentissage critique est « travaillé en projet », jamais
 * « validé » : c'est l'enseignant qui valide.
 */
function Referentiel() {
  const travailles = new Set(academicProjects.flatMap((p) => p.acs ?? []));

  return (
    <div className="mt-[clamp(5rem,9vw,8rem)]">
      <Tete
        titre="Le référentiel du diplôme."
        lead={`${diplome}, parcours ${parcours}. Quatre compétences, déclinées en apprentissages critiques sur les trois années. Sur fond rouge, ceux que mes projets ont déjà fait travailler.`}
      />

      <div className="mt-12 grid gap-4">
        {referentiel.map((c) => (
          <section key={c.cle} className="fiche rounded-[10px] p-6 sm:p-9">
            <h3 className="type-title !text-[clamp(2rem,3vw,2.75rem)]">{c.nom}</h3>
            <p className="mt-2 text-muted-foreground">{c.intitule}</p>

            <div className={`mt-7 grid gap-7 lg:gap-9 ${c.annees.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
              {c.annees.map((a) => (
                <div key={a.annee} className="border-t pt-4">
                  <h4 className="text-[1.25rem] font-semibold">BUT {a.annee}</h4>
                  <ul className="mt-3.5 space-y-3.5">
                    {a.acs.map((ac, i) => {
                      const fait = travailles.has(ac.code);
                      return (
                        <li key={ac.code + i} className="text-[1.1875rem] leading-snug">
                          <span
                            className={`type-data mr-2 inline-block text-[1rem] font-semibold ${
                              fait ? "rounded bg-rouge-profond px-1.5 py-0.5 text-white" : "text-muted-foreground"
                            }`}
                          >
                            {ac.code}
                            {fait && <span className="sr-only"> (travaillé en projet)</span>}
                          </span>
                          {ac.libelle}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-6 text-[1.0625rem] text-muted-foreground">
        Source : référentiel de compétences du BUT GEII, parcours {parcours}.
      </p>
    </div>
  );
}
