import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { BoutonTheme, MentionTheme } from "@/components/bouton-theme";
import { Bouton } from "@/components/bouton";
import { Fin } from "@/components/layout";
import { Bus, Chiffres, Circuit } from "@/components/module";
import { Periode, Roule, Tete, TitreItalique } from "@/components/scene";
import { alternance, collins } from "@/content/collins";
import { profile } from "@/content/profile";

const b = import.meta.env.BASE_URL;

/** Logo de l'entreprise, ou repli typographique tant qu'il n'est pas fourni. */
function Wordmark() {
  const [failed, setFailed] = useState(false);

  if (collins.logo && !failed) {
    return (
      <img
        src={`${b}collins/${collins.logo}`}
        alt={collins.name}
        onError={() => setFailed(true)}
        className="h-10 w-auto sm:h-12"
      />
    );
  }
  return <p className="text-[clamp(1.375rem,2.2vw,1.75rem)] font-medium tracking-[-0.03em]">{collins.name}</p>;
}

/** Page dédiée à Collins Aerospace. */
export default function Collins() {
  const situation = [alternance.team, alternance.location && `site de ${alternance.location}`]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="min-h-screen">
      <header className="cr-nav" data-pastille>
        <Link href="/" className="cr-marque inline-flex min-h-11 items-center gap-2.5">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {profile.firstName} {profile.lastName}
        </Link>
        <div className="cr-nav-fin">
          <BoutonTheme />
          <a
            href={collins.site}
            target="_blank"
            rel="noopener noreferrer"
            className="cr-btn cr-btn-mini cr-btn-creux"
          >
            <span className="sr-only sm:not-sr-only">
              <Roule>collinsaerospace.com</Roule>
            </span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section className="cr-ouverture">
          <MentionTheme />
          <div className="cr-ouverture-carte">
            <img src={`${b}crimson/dune.webp`} alt="" width={1536} height={1024} />
            <div className="cr-pose">
              <Wordmark />
            </div>
            <div className="max-w-[56rem]">
              <h1 className="cr-pose type-title !text-[clamp(2.5rem,6vw,5rem)]" style={{ animationDelay: "0.2s" }}>
                <TitreItalique>Là où je passe la moitié de mon année.</TitreItalique>
              </h1>
              <p className="type-lead cr-pose mt-6 max-w-[44rem]" style={{ animationDelay: "0.45s" }}>
                {collins.intro}
              </p>
            </div>
          </div>
        </section>

        <section className="cr-cadre pb-[clamp(3rem,6vw,5rem)] pt-[clamp(3rem,6vw,5rem)]">
          <Chiffres />
          <p className="mt-6 text-center text-[0.9375rem] text-muted-foreground">
            Source :{" "}
            <a
              href={collins.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-foreground/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
            >
              {collins.source.label}
            </a>
          </p>
        </section>

        <section className="cr-section py-[clamp(3.5rem,6vw,5.5rem)]">
          <div className="cr-cadre">
            <Tete titre="Comment l'entreprise s'est formée" />
            <Bus className="mx-auto max-w-[60rem]">
              <ol className="contents">
                {collins.timeline.map((t) => (
                  <li key={t.year} className="cr-module cr-module-date" data-ton="vif">
                    <div className="cr-module-tete">
                      <span className="type-chiffre">{t.year}</span>
                    </div>
                    <div className="cr-module-corps">
                      <p className="type-lead">{t.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Bus>
          </div>
        </section>

        <section className="cr-section py-[clamp(3.5rem,6vw,5.5rem)]">
          <div className="cr-cadre">
            <Tete titre="Ce qu'ils fabriquent" />
            <dl className="fiche mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] grid max-w-[60rem] gap-x-12 rounded-[10px] px-6 py-4 sm:grid-cols-2 sm:px-10 sm:py-6">
              {collins.domains.map((d, i) => (
                <div key={d.title} className={`py-6 ${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""}`}>
                  <dt className="font-serif text-[1.5rem] leading-tight tracking-[-0.02em]">{d.title}</dt>
                  <dd className="mt-2 text-pretty text-muted-foreground">{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="cr-section py-[clamp(3.5rem,6vw,5.5rem)]">
          <div className="cr-cadre">
            <Tete titre="L'échelle du groupe" />
            <div className="cr-modules mx-auto max-w-[60rem]">
              <div className="cr-module cr-module-plein" data-ton="vif">
                <div className="cr-module-tete">
                  <Circuit />
                  <p className="cr-module-enonce">
                    {`${collins.parentFacts.text} Le groupe compte ${collins.parentFacts.employees} et a réalisé ${collins.parentFacts.sales}.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cr-section py-[clamp(3.5rem,6vw,5.5rem)]">
          <div className="cr-cadre">
            <Tete titre="Ce que j'y fais" />
            <div className="cr-modules mx-auto max-w-[60rem]">
              <div className="cr-module" data-ton="vif">
                <div className="cr-module-tete">
                  <Circuit />
                  <Periode>{`Depuis ${alternance.start}`}</Periode>
                  <p className="cr-module-titre">{alternance.role}</p>
                  {situation && <p className="mt-2.5 text-muted-foreground first-letter:uppercase">{situation}</p>}
                </div>

                <div className="cr-module-corps">
                  {alternance.missions.length > 0 ? (
                    <ul className="cr-module-points">
                      {alternance.missions.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  ) : (
                    /* Pas de missions fabriquées : un tuteur d'alternance lit cette page. */
                    <p className="cr-module-phrase">Le détail de mes missions arrive prochainement.</p>
                  )}

                  {alternance.missions.length > 0 && alternance.takeaways.length > 0 && (
                    <>
                      <h3 className="type-label mt-6">Ce que ça m'apporte</h3>
                      <ul className="mt-3 list-disc space-y-2 pl-5">
                        {alternance.takeaways.map((t) => (
                          <li key={t} className="text-pretty">{t}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="mt-10 flex justify-center">
              <Bouton href="/" interne>
                Retour au portfolio
              </Bouton>
            </div>
          </div>
        </section>
      </main>

      <Fin />
    </div>
  );
}
