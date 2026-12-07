import { Bouton } from "@/components/bouton";
import { TitreItalique } from "@/components/scene";

const b = import.meta.env.BASE_URL;

export default function NotFound() {
  return (
    <main className="cr-ouverture">
      <div className="cr-ouverture-carte cr-ouverture-centre">
        <img src={`${b}crimson/dune.webp`} alt="" width={1536} height={1024} />
        <h1 className="type-title">
          <TitreItalique>Cette page n'existe pas.</TitreItalique>
        </h1>
        <p className="type-lead mb-8 mt-5">Le lien est peut-être erroné ou la page a été déplacée.</p>
        <Bouton href="/" interne>
          Retour à l'accueil
        </Bouton>
      </div>
    </main>
  );
}
