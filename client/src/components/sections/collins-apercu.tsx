import { Bouton } from "@/components/bouton";
import { Readout } from "@/components/motion";
import { Tete } from "@/components/scene";
import { collins } from "@/content/collins";

export function CollinsApercu() {
  return (
    <section id="collins" className="cr-section">
      <div className="cr-cadre">
        <Tete titre="Mon alternance chez Collins Aerospace." lead={collins.intro} />

        <dl className="mt-16 grid gap-px border-y bg-border sm:grid-cols-3">
          {collins.figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse bg-background px-2 py-9 text-center">
              <dt className="mt-3">
                {f.label}
                <span className="block text-[0.9375rem] text-muted-foreground">{f.note}</span>
              </dt>
              <dd className="type-chiffre">
                <Readout value={f.value} decimals={f.decimals} />
                {f.unit && <span className="ml-1.5 text-[0.55em]">{f.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex justify-center">
          <Bouton href="/collins" interne>
            L'entreprise, ses chiffres et ce que j'y fais
          </Bouton>
        </div>
      </div>
    </section>
  );
}
