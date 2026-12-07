import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Copy, Loader2 } from "lucide-react";
import { Tete } from "@/components/scene";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { contactLinks, profile } from "@/content/profile";

const b = import.meta.env.BASE_URL;
const FORMSPREE_ENDPOINT = "https://formspree.io/f/meelwjkk";

const contactSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom."),
  email: z.string().email("Adresse e-mail invalide."),
  message: z.string().min(10, "Message un peu court (10 caractères minimum)."),
});

const CHAMP = "cr-champ border-input px-4 text-[1.0625rem] md:text-[1.0625rem] focus-visible:ring-2";
const LIBELLE = "type-label text-foreground";
const ERREUR = "text-[0.9375rem] text-[hsl(var(--erreur))]";

function Identite() {
  const [copie, setCopie] = useState(false);
  const { toast } = useToast();

  async function copier() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch {
      toast({ title: "La copie a échoué", description: profile.email });
    }
  }

  return (
    <div className="cr-carte !w-full max-w-[25rem]">
      <div className="cr-avatar !w-32">
        <img
          src={`${b}${profile.photo}`}
          alt={`Portrait de ${profile.firstName} ${profile.lastName}`}
          width={520}
          height={578}
          loading="lazy"
          decoding="async"
          className="h-full w-full scale-[1.35] object-cover object-[50%_32%] grayscale"
        />
      </div>
      <h3>
        {profile.firstName} {profile.lastName}
      </h3>
      <ul className="mt-5 w-full text-left text-[0.9375rem] sm:text-[1rem]">
        {contactLinks.map(({ icon: Icone, label, href, external }) => (
          <li key={label} className="flex min-h-12 items-center gap-3 border-t border-foreground/10">
            <Icone className="h-4 w-4 shrink-0" aria-hidden="true" />
            {href ? (
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="min-w-0 flex-1 py-3 underline-offset-4 [overflow-wrap:anywhere] hover:underline"
              >
                {label}
              </a>
            ) : (
              <span className="py-3">{label}</span>
            )}
            {label === profile.email && (
              <button
                type="button"
                onClick={copier}
                aria-label={copie ? "Adresse copiée" : "Copier l'adresse e-mail"}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-foreground/10"
              >
                {copie ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            )}
          </li>
        ))}
      </ul>
      <span className="sr-only" aria-live="polite">{copie ? "Adresse copiée" : ""}</span>
    </div>
  );
}

export function Contact() {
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

  return (
    <section id="contact" className="cr-section overflow-x-clip">
      <div className="cr-cadre">
        <Tete
          titre="Me contacter."
          lead="Une question sur mon parcours, un projet, une opportunité pour la suite ? Je réponds sous 48 h."
        />

        <div className="mx-auto mt-16 grid max-w-[68rem] items-center gap-16 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-20">
          <div className="cr-cartes">
            <Identite />
          </div>

          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center" role="status">
              <Check className="h-8 w-8" aria-hidden="true" />
              <p className="type-heading">Message envoyé</p>
              <p className="max-w-xs text-muted-foreground">Merci, je reviens vers vous sous 48 h.</p>
              <button type="button" onClick={() => setSubmitted(false)} className="cr-btn cr-btn-creux mt-2">
                Écrire un autre message
              </button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={LIBELLE}>Nom</FormLabel>
                        <FormControl>
                          <Input placeholder="Votre nom" autoComplete="name" className={`${CHAMP} h-12`} {...field} />
                        </FormControl>
                        <FormMessage className={ERREUR} />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={LIBELLE}>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="vous@entreprise.fr"
                            autoComplete="email"
                            className={`${CHAMP} h-12`}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className={ERREUR} />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={LIBELLE}>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Votre message…" className={`${CHAMP} min-h-44 resize-y py-3`} {...field} />
                      </FormControl>
                      <FormMessage className={ERREUR} />
                    </FormItem>
                  )}
                />
                <button type="submit" disabled={isSubmitting} className="cr-btn !min-h-12 w-full">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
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
    </section>
  );
}
