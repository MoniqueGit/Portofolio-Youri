import { useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight, ArrowUpRight, Building2, CalendarClock, Check, Cpu, Download,
  Dumbbell, GraduationCap, Linkedin, Loader2, Shield, Tent,
} from "lucide-react";

import { Layout } from "@/components/layout";
import { Hero } from "@/components/sections/hero";
import { Profil } from "@/components/sections/profil";
import { CollinsApercu } from "@/components/sections/collins-apercu";
import { useAimant } from "@/components/cursor";
import { Parallax, Readout, EASE } from "@/components/motion";
import { ProjectCard, ProjectDossier, ProjectStack } from "@/components/project-card";
import { ChaineTest } from "@/components/chaine-test";
import { Reveal } from "@/components/reveal";
import { VitrinePerso } from "@/components/vitrine-perso";
import { CarteExperience } from "@/components/carte-experience";
import { EngagementCard } from "@/components/engagement-card";
import { Board3D } from "@/components/board-3d";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  about, academicProjects, contactLinks, education, experiences, passions,
  highlights, personalProjects, profile, skillGroups, softSkills,
  type Project,
} from "@/content/profile";
import { collins } from "@/content/collins";
import { referentiel, parcours, diplome } from "@/content/competences";

const b = import.meta.env.BASE_URL;
const FORMSPREE_ENDPOINT = "https://formspree.io/f/meelwjkk";

const contactSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom."),
  email: z.string().email("Adresse e-mail invalide."),
  message: z.string().min(10, "Message un peu court (10 caractères minimum)."),
});

/* ── Briques ──────────────────────────────────────────────────────────────── */

/**
 * Section. Le filet supérieur porte une graduation cyan à gauche : un repère
 * de position, comme les cotes en marge d'un plan. C'est une information de
 * structure, pas une décoration.
 */
/**
 * `decor` pose une carte 3D dans la section, cantonnée aux zones sans texte :
 * à DROITE, elle tient dans la gouttière libre à côté de l'en-tête (celui-ci
 * est limité à `max-w-3xl`) ; à GAUCHE, elle est repoussée dans la marge de
 * page et sous le contenu — une première version débordait derrière le
 * libellé « Savoir-être », ce que la règle de vidéoprojection interdit. Elle déborde du cadre — d'où `overflow-x-clip`, choisi
 * plutôt que `overflow-hidden` : `clip` ne crée PAS de conteneur de
 * défilement, donc la pile de projets en `position: sticky` continue de coller.
 */
function Section({
  id,
  children,
  className = "",
  decor,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  decor?: "droite" | "gauche";
}) {
  return (
    <section id={id} className={`relative scroll-mt-20 overflow-x-clip px-5 sm:px-8 ${className}`}>
      {decor === "droite" && (
        <Board3D className="pointer-events-none absolute -right-52 -top-12 hidden h-[32rem] w-[32rem] opacity-[0.55] lg:block" />
      )}
      {decor === "gauche" && (
        <Board3D className="pointer-events-none absolute -bottom-72 -left-[23rem] hidden h-[34rem] w-[34rem] opacity-[0.55] lg:block" />
      )}
      <div className="mx-auto max-w-6xl">
        <div className="relative border-t border-border py-20 sm:py-28">
          <span className="absolute left-0 top-0 h-[3px] w-10 bg-[hsl(var(--efis))]" aria-hidden="true" />
          {children}
        </div>
      </div>
    </section>
  );
}

/**
 * En-tête de section. Le titre MONTE derrière un cache à l'arrivée à l'écran —
 * le même geste que le nom dans le hero, pas un fondu-glissé générique. Une
 * seule fois, et seulement sur le titre : le texte courant, lui, est là tout
 * de suite, parce qu'il doit pouvoir être lu et projeté sans attendre.
 */
function SectionHeader({ title, lead }: { title: string; lead?: string }) {
  const hote = useRef<HTMLDivElement>(null);
  const vu = useInView(hote, { once: true, margin: "0px 0px -14% 0px" });

  return (
    <div ref={hote} className="max-w-3xl">
      <h2 className="type-title text-balance">
        <span className="po-ligne">
          <span
            style={{
              animation: vu ? "po-monte .95s var(--ease-out-expo) both" : "none",
              transform: vu ? undefined : "translateY(110%)",
            }}
          >
            {title}
          </span>
        </span>
      </h2>
      {lead && <p className="type-lead mt-5 text-muted-foreground text-pretty">{lead}</p>}
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="type-data rounded-[3px] border border-border bg-background px-2.5 py-1 text-[0.8125rem] text-muted-foreground">
      {children}
    </span>
  );
}

/**
 * Bouton pilule. `internal` passe par wouter plutôt que par une ancre brute :
 * sur GitHub Pages le site est servi sous /Portofolio-Youri/, et un href="/collins"
 * écrit en dur pointerait à la racine du domaine.
 */
function PillLink({
  href,
  children,
  variant = "primary",
  icon: Icon,
  download,
  external,
  internal,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  icon?: typeof Download;
  download?: string;
  external?: boolean;
  internal?: boolean;
}) {
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:bg-[hsl(var(--efis))] hover:text-[hsl(var(--panel))]"
      : "border border-border bg-surface text-foreground hover:border-primary/50";

  const cls = `radius-control inline-flex items-center justify-center gap-2 px-5 py-3 text-[1rem] font-semibold transition-colors duration-300 sm:px-6 sm:py-3.5 sm:text-[1.0625rem] ${styles}`;
  /* Le bouton vient au-devant du pointeur quand il l'approche. L'aimantation
     porte sur une enveloppe, pas sur le lien : wouter ne transmet pas de ref. */
  const aimant = useAimant<HTMLSpanElement>();
  const inner = (
    <>
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </>
  );

  if (internal) {
    return (
      <span ref={aimant} className="inline-flex">
        <Link href={href} className={cls}>
          {inner}
        </Link>
      </span>
    );
  }

  return (
    <span ref={aimant} className="inline-flex">
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={cls}
      >
        {inner}
      </a>
    </span>
  );
}

/* ── Parcours ─────────────────────────────────────────────────────────────── */

/**
 * « Depuis » est la seule chose à lire pour savoir si c'est en cours : la
 * donnée porte déjà l'information, la couleur ne fait que la rendre visible
 * d'un coup d'œil, y compris au fond d'une salle.
 */
const enCours = (periode: string) => periode.trimStart().startsWith("Depuis");

function Journey() {
  return (
    <Section id="parcours" className="section-fondue" decor="droite">
      <SectionHeader
        title="Expériences"
        lead="Des environnements très différents, un même fil conducteur : faire ce qui est demandé, correctement, avec l'équipe."
      />

      <div className="mt-14 grid gap-5">
        {experiences.map((exp) => (
          <CarteExperience key={exp.role + exp.company} exp={exp} />
        ))}
      </div>

      <EngagementCard />

      <h2 className="type-title mt-24 text-balance sm:mt-28">Formation</h2>

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        {education.map((edu) => (
          <div key={edu.degree} className="bloc relief relief-verre p-8">
            <p
              className={`type-data text-[0.9375rem] ${
                enCours(edu.period)
                  ? "font-semibold text-[hsl(var(--actif))]"
                  : "text-muted-foreground"
              }`}
            >
              {edu.period}
            </p>
            <h3 className="type-heading mt-2 text-balance">{edu.degree}</h3>
            <p className="type-data mt-2 text-[1.0625rem] text-primary">{edu.school}</p>
            <p className="mt-4 text-muted-foreground">{edu.detail}</p>
            {edu.modules.length > 0 && (
              <>
                <div className="my-6 h-px w-full bg-border" />
                <p className="type-label text-muted-foreground">Matières clés</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {edu.modules.map((m) => (
                    <li
                      key={m}
                      className="flex items-start gap-2 text-[0.9375rem] text-muted-foreground"
                    >
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[hsl(var(--efis))]" />
                      {m}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── Compétences ──────────────────────────────────────────────────────────── */

function Skills() {
  return (
    <Section id="competences" decor="gauche">
      <SectionHeader
        title="Ce que je sais faire aujourd'hui."
        lead="Des acquis de BUT, complétés par ce que j'explore de mon côté et par ce que j'apprends en entreprise. Ni plus, ni moins."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.label} className="bloc relief teinte-cyan group p-7">
            <group.icon className="h-5 w-5 text-[hsl(var(--efis))]" strokeWidth={1.75} />
            <h3 className="mt-5 text-[1.0625rem] font-bold tracking-[-0.02em]">{group.label}</h3>
            <ul className="mt-5 space-y-4">
              {group.skills.map((s) => (
                <li key={s.name}>
                  <p className="font-semibold leading-snug">{s.name}</p>
                  <p className="mt-0.5 text-[0.9375rem] leading-snug text-muted-foreground">{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="type-label mr-2 text-muted-foreground">Savoir-être</span>
        {softSkills.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>

      <Referentiel />
    </Section>
  );
}

/**
 * Le référentiel officiel du BUT, avec ce qui a déjà été travaillé en projet.
 *
 * Un apprentissage critique n'est PAS marqué « validé » : c'est l'enseignant
 * qui valide, pas le site. Il est marqué « travaillé en projet », ce qui est
 * une affirmation que les dossiers étayent.
 *
 * Boîtes alignées sur la refonte du 16/09/2026 : les quatre compétences
 * étaient des bandes séparées par un filet d'un pixel, le vocabulaire d'avant.
 * Ce sont maintenant quatre blocs en relief. `teinte-cyan` plutôt qu'un fond
 * blanc : le référentiel est un document de référence, pas une fiche de plus,
 * et la teinte le dit sans ajouter d'étiquette.
 *
 * ⚠ PAS de `Reveal` ici, et c'est délibéré — essayé le 28/09/2026, retiré
 * après vérification au navigateur. Ces quatre blocs font 29 apprentissages
 * critiques de texte dense : les faire apparaître en fondu, c'est exactement
 * le tic n°7 de l'audit, et surtout ça viole la règle de vidéoprojection —
 * un enseignant qui projette la page doit pouvoir LIRE le référentiel tout de
 * suite, pas attendre qu'il arrive. La révélation reste pour les cartes de
 * projet, qui sont des vignettes, pas un document.
 */
function Referentiel() {
  const travailles = new Set(academicProjects.flatMap((p) => p.acs ?? []));

  return (
    <div className="relative mt-24 border-t border-border pt-12 sm:mt-28">
      {/* Même graduation cyan qu'en tête de section : c'est le repère de
          position du site, et ce bloc en est une sous-section à part entière. */}
      <span className="absolute left-0 top-0 h-[3px] w-10 bg-[hsl(var(--efis))]" aria-hidden="true" />

      <h3 className="type-title text-balance">Le référentiel du diplôme.</h3>
      <p className="type-lead mt-5 max-w-3xl text-muted-foreground text-pretty">
        {diplome}, parcours {parcours}. Quatre compétences, déclinées en apprentissages
        critiques sur les trois années. En cyan, ceux que mes projets ont déjà fait travailler.
      </p>

      <div className="mt-12 grid gap-4">
        {referentiel.map((c) => (
          <section key={c.cle} className="bloc relief teinte-cyan p-7 sm:p-8">
            <div className="flex items-baseline gap-3">
              {/* Pas de `group-hover:-translate-y-*` sur cette icône : son
                  `translate-y-1` est un CALAGE optique sur la ligne de base du
                  titre, pas un état de repos. Les deux écrivent la même
                  variable Tailwind, et l'icône sautait de 6 px au survol. Le
                  soulèvement du bloc entier suffit largement. */}
              <c.icone className="h-5 w-5 shrink-0 translate-y-1 text-[hsl(var(--efis))]" strokeWidth={1.75} />
              <h4 className="type-heading">{c.nom}</h4>
              <p className="type-data text-[0.9375rem] text-muted-foreground">{c.intitule}</p>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {c.annees.map((a) => (
                <div key={a.annee} className="border-t border-border pt-4">
                  <p className="type-data text-[0.9375rem] font-bold">BUT {a.annee}</p>
                  <ul className="mt-3 space-y-2">
                    {a.acs.map((ac, i) => {
                      const fait = travailles.has(ac.code);
                      return (
                        <li key={ac.code + i} className="flex gap-2.5 text-[0.9375rem] leading-snug">
                          <span
                            className={`type-data shrink-0 font-bold ${
                              fait ? "text-primary" : "text-muted-foreground/60"
                            }`}
                          >
                            {ac.code}
                          </span>
                          <span className={fait ? "text-foreground" : "text-muted-foreground"}>
                            {ac.libelle}
                          </span>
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

      <p className="type-data mt-6 text-[0.9375rem] text-muted-foreground">
        Source : référentiel de compétences du BUT GEII, parcours {parcours}.
      </p>
    </div>
  );
}

/* ── Projets ──────────────────────────────────────────────────────────────── */

function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  /* Regroupement par année, dans l'ordre du parcours. Un projet sans année
     reste visible : il tombe dans un groupe « 1 » par défaut plutôt que de
     disparaître silencieusement de la page. */
  const annees = [1, 2, 3]
    .map((annee) => ({ annee, projets: academicProjects.filter((p) => (p.annee ?? 1) === annee) }))
    .filter((g) => g.projets.length > 0);

  return (
    <Section id="projets" className="section-fondue" decor="droite">
      <SectionHeader
        title="Ce que j'ai conçu, soudé et débogué."
        lead="Les projets menés dans le cadre du BUT GEII, de la conception du circuit à la validation du prototype. Ouvrez un dossier pour le détail."
      />

      {/*
        Regroupement par année de BUT (demande de Youri du 28/09/2026). Seules
        les années qui ont des projets s'affichent : trois en-têtes dont deux
        vides donneraient l'impression d'un site inachevé. La ligne finale dit
        la suite du parcours sans faire de promesse datée.
      */}
      {annees.map(({ annee, projets }) => (
        <div key={annee} className="mt-16 first:mt-14">
          {/* Même filet + graduation cyan qu'en tête de section : l'année de
              BUT est un repère de position dans le parcours, exactement ce que
              cette marque signifie ailleurs sur le site. Pas de pastille
              numérotée — le tic n°2 de l'audit — la date suffit à ordonner. */}
          <div className="relative flex items-baseline gap-4 border-t border-border pt-6">
            <span className="absolute left-0 top-0 h-[3px] w-10 bg-[hsl(var(--efis))]" aria-hidden="true" />
            <span className="type-data text-[1.0625rem] font-bold text-primary">BUT {annee}</span>
            <span className="type-data text-[0.9375rem] text-muted-foreground">
              {projets.length} projet{projets.length > 1 ? "s" : ""}
            </span>
          </div>

          <ProjectStack projects={projets} onOpen={setOpenProject} />

          {/* Sous `lg`, la pile redevient une grille. La révélation courte
              vient de la refonte du 16/09 : on la garde ici aussi, sinon les
              cartes de cette section seraient les seules à ne pas l'avoir. */}
          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3 lg:hidden">
            {projets.map((p, i) => (
              <Reveal key={p.slug} delai={i * 0.08} className="h-full">
                <ProjectCard project={p} onOpen={() => setOpenProject(p)} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}

      <p className="type-data mt-12 text-[0.9375rem] text-muted-foreground">
        Les projets des années suivantes viendront s'ajouter ici, avec leurs pièces de dossier.
      </p>

      {/*
        Schéma de la chaîne de test, placé juste après les projets académiques :
        il DÉTAILLE l'un d'eux (la carte STM32) et n'a de sens qu'à côté d'eux.
        Une colonne libre à droite sous `lg` évite d'étirer le schéma sur toute
        la largeur, où il se lirait comme une frise décorative.
      */}
      <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <ChaineTest />
        <div className="hidden lg:block" aria-hidden="true" />
      </div>

      <h2 className="type-title mt-24 text-balance sm:mt-28">Et ce que je fais en dehors des cours.</h2>
      <p className="type-lead mt-5 max-w-3xl text-muted-foreground text-pretty">
        Des projets lancés de ma propre initiative, parce que la curiosité ne s'arrête pas à la fin du TD.
      </p>

      {/*
        Vitrine des projets personnels, refaite le 16/09/2026 avec le skill
        `ui-ux-pro-max` (pattern « Portfolio Grid » : visuels d'abord, filtre
        par categorie). Elle remplace la grille bento : le bento hierarchisait
        UN projet au-dessus des deux autres, alors que les trois sont de
        natures differentes et qu'aucun ne merite d'ecraser les autres.

        La nature se deduit des tags deja presents dans `profile.ts`.
      */}
      <VitrinePerso projects={personalProjects} onOpen={setOpenProject} />

      <ProjectDossier project={openProject} onClose={() => setOpenProject(null)} />
    </Section>
  );
}

/* ── Contact ──────────────────────────────────────────────────────────────── */

function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  async function onSubmit(values: z.infer<typeof contactSchema>) {
    setIsSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Envoi refusé");
      setSubmitted(true);
      form.reset();
      toast({ title: "Message envoyé", description: "Je reviens vers vous sous 48 h." });
    } catch {
      toast({
        title: "L'envoi a échoué",
        description: `Écrivez-moi directement à ${profile.email}.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClass =
    "radius-field h-12 border-border bg-surface text-[1.0625rem] placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-[hsl(var(--efis))]/40";

  return (
    <Section id="contact" decor="gauche">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <SectionHeader
            title="Me contacter."
            lead="Une question sur mon parcours, un projet, une opportunité pour la suite ? Je réponds sous 48 h."
          />

          <div className="mt-10">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              const content = (
                <>
                  <Icon className="h-4 w-4 shrink-0 text-[hsl(var(--efis))]" />
                  <span>{link.label}</span>
                  {link.external && <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground" />}
                </>
              );
              return link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 border-t border-border px-1 py-4 transition-colors duration-300 hover:text-primary"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={link.label}
                  className="flex items-center gap-3 border-t border-border px-1 py-4 text-muted-foreground"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bloc relief-fort relief-verre p-7 sm:p-9">
          {submitted ? (
            <motion.div
              className="flex flex-col items-center justify-center gap-4 py-16 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="radius-control flex h-12 w-12 items-center justify-center bg-[hsl(var(--efis))]/12 text-primary">
                <Check className="h-5 w-5" />
              </span>
              <p className="type-heading">Message envoyé</p>
              <p className="max-w-xs text-muted-foreground">Merci, je reviens vers vous sous 48 h.</p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 text-[0.9375rem] font-semibold text-primary underline-offset-4 hover:underline"
              >
                Écrire un autre message
              </button>
            </motion.div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="type-label">Nom</FormLabel>
                        <FormControl>
                          <Input placeholder="Votre nom" autoComplete="name" className={fieldClass} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="type-label">Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="vous@entreprise.fr"
                            autoComplete="email"
                            className={fieldClass}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="type-label">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Votre message…"
                          className="radius-field min-h-40 resize-none border-border bg-surface text-[1.0625rem] placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-[hsl(var(--efis))]/40"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="radius-control inline-flex h-12 w-full items-center justify-center gap-2 bg-primary text-[1.0625rem] font-semibold text-primary-foreground transition-colors duration-300 hover:bg-[hsl(var(--efis))] hover:text-[hsl(var(--panel))] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours…
                    </>
                  ) : (
                    "Envoyer le message"
                  )}
                </button>
              </form>
            </Form>
          )}
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Profil />
      <CollinsApercu />
      <Journey />
      <Skills />
      <Projects />
      <Contact />
    </Layout>
  );
}
