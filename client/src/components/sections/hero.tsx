import { useRef } from "react";
import { Bouton } from "@/components/bouton";
import { MentionTheme } from "@/components/bouton-theme";
import { MainVivante } from "@/components/main-vivante";
import { borne, useMedia, useScene } from "@/components/scene";
import { Slot3D } from "@/components/slot-3d";
import { profile } from "@/content/profile";

const b = import.meta.env.BASE_URL;

/**
 * Les deux mains robotiques entrent par les bords à l'ouverture, se tendent
 * l'une vers l'autre et se balancent au vent, puis s'écartent quand on quitte
 * l'écran.
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const gauche = useRef<HTMLDivElement>(null);
  const droite = useRef<HTMLDivElement>(null);
  const anime = useMedia("(prefers-reduced-motion: no-preference)");

  useScene(
    section,
    anime,
    (boite) => {
      const s = borne(-boite.top / boite.height);
      if (gauche.current) gauche.current.style.transform = `translate3d(${-50 * s}px, ${-70 * s}px, 0)`;
      if (droite.current) droite.current.style.transform = `translate3d(${50 * s}px, ${70 * s}px, 0)`;
    },
    () => {
      for (const m of [gauche.current, droite.current]) if (m) m.style.transform = "";
    },
  );

  return (
    <section id="top" ref={section} className="cr-hero">
      <MentionTheme />
      <div className="cr-hero-carte">
        <img className="cr-hero-fond" src={`${b}crimson/hero.webp`} alt="" width={1583} height={993} />

        <div ref={gauche} className="cr-main cr-main-gauche">
          <div className="cr-derive">
            <Slot3D nom="hero-gauche" image={(src) => <MainVivante src={src} cote="gauche" />} />
          </div>
        </div>
        <div ref={droite} className="cr-main cr-main-droite">
          <div className="cr-derive">
            <Slot3D nom="hero-droite" image={(src) => <MainVivante src={src} cote="droite" />} />
          </div>
        </div>

        <div className="cr-hero-texte">
          <h1>
            <span className="cr-mot" style={{ animationDelay: "0.35s" }}>
              <em>{profile.firstName}</em>{" "}
            </span>
            <span className="cr-mot" style={{ animationDelay: "0.5s" }}>
              {profile.lastName}
            </span>
          </h1>
          <p className="cr-pose" style={{ animationDelay: "0.75s" }}>
            {profile.tagline}
          </p>
          <div className="cr-hero-actions cr-pose" style={{ animationDelay: "0.9s" }}>
            <Bouton href="/collins" interne>
              La page Collins Aerospace
            </Bouton>
            <Bouton href={`${b}${profile.cvFile}`} download="CV_Youri_Figuie.pdf" creux>
              Télécharger le CV
            </Bouton>
            <Bouton href={profile.linkedin} externe creux>
              LinkedIn
            </Bouton>
          </div>
        </div>

        <div className="cr-hero-pied" aria-hidden="true">
          <span>Montpellier, Blagnac</span>
          <span className="cr-defile">
            <span>Faites défiler</span>
            <span>Faites défiler</span>
          </span>
          <span>En alternance depuis 2026</span>
        </div>
      </div>
    </section>
  );
}
