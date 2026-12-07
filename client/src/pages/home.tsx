import { Layout } from "@/components/layout";
import { Hero } from "@/components/sections/hero";
import { Profil } from "@/components/sections/profil";
import { CollinsApercu } from "@/components/sections/collins-apercu";
import { Parcours } from "@/components/sections/parcours";
import { Competences } from "@/components/sections/competences";
import { Projets } from "@/components/sections/projets";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Profil />
      <CollinsApercu />
      <Parcours />
      <Competences />
      <Projets />
      <Contact />
    </Layout>
  );
}
