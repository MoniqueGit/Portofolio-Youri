import { Bouton } from "@/components/bouton";
import { Chiffres } from "@/components/module";
import { Tete } from "@/components/scene";
import { collins } from "@/content/collins";

export function CollinsApercu() {
  return (
    <section id="collins" className="cr-section">
      <div className="cr-cadre">
        <Tete titre="Mon alternance chez Collins Aerospace." lead={collins.intro} />

        <div className="mt-16">
          <Chiffres />
        </div>

        <div className="mt-10 flex justify-center">
          <Bouton href="/collins" interne>
            L'entreprise, ses chiffres et ce que j'y fais
          </Bouton>
        </div>
      </div>
    </section>
  );
}
