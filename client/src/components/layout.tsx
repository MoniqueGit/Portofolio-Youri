import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/content/profile";
import { EASE } from "@/components/motion";
import { BoutonTheme } from "@/components/bouton-theme";
import { Roule } from "@/components/scene";
import { Slot3D } from "@/components/slot-3d";

const b = import.meta.env.BASE_URL;

export function Layout({ children }: { children: React.ReactNode }) {
  const [pastille, setPastille] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => {
    setPastille(v > 80);
    // Tant qu'on est en haut de page, aucun onglet ne doit être allumé.
    if (v < 120) setActiveSection("");
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, c) => a.boundingClientRect.top - c.boundingClientRect.top)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    navItems.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Le menu mobile verrouille le défilement, et Échap le ferme.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.body.style.overflow = "";
    const el = document.querySelector(href);
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    window.history.replaceState(null, "", href);
    if (href !== "#top") setActiveSection(href);
  };

  return (
    <div className="min-h-screen">
      <a
        href="#contenu"
        className="cr-btn sr-only focus:not-sr-only focus:!fixed focus:left-3 focus:top-3 focus:z-[60] focus:!px-4"
      >
        Aller au contenu
      </a>

      <header className="cr-nav" data-pastille={pastille || menuOpen || undefined}>
        <a href="#top" onClick={(e) => goTo(e, "#top")} className="cr-marque">
          {profile.firstName} {profile.lastName}
        </a>

        <nav className="cr-liens" aria-label="Navigation principale">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => goTo(e, item.href)}
              aria-current={activeSection === item.href ? "true" : undefined}
            >
              <Roule>{item.label}</Roule>
            </a>
          ))}
        </nav>

        <div className="cr-nav-fin">
          <BoutonTheme />
          <a href={`${b}${profile.cvFile}`} download="CV_Youri_Figuie.pdf" className="cr-btn cr-btn-mini">
            <Roule>Mon CV</Roule>
          </a>
          <button
            type="button"
            className="cr-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-40 overflow-y-auto bg-background min-[60rem]:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <nav className="flex min-h-full flex-col justify-center px-7 pb-10 pt-24" aria-label="Menu">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => goTo(e, item.href)}
                  className="border-b py-4 font-serif text-[2rem] leading-tight tracking-[-0.03em]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="contenu">{children}</main>
      <Fin />
    </div>
  );
}

/** Carte de fin : dernière invitation, puis pied de page. */
export function Fin() {
  const [chemin] = useLocation();
  return (
    <footer className="cr-fin">
      <div className="cr-fin-carte">
        <div className="cr-fin-visuel">
          <Slot3D nom="cloture" />
        </div>
        <div className="cr-fin-teinte" />

        <div className="cr-fin-texte">
          <p className="type-title">
            Vous savez l'essentiel.
            <br />
            Le reste est dans <em>mon CV</em>.
          </p>
          <div className="cr-hero-actions">
            <a href={`${b}${profile.cvFile}`} download="CV_Youri_Figuie.pdf" className="cr-btn">
              <Roule>Télécharger mon CV</Roule>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="cr-btn cr-btn-creux">
              <Roule>Me trouver sur LinkedIn</Roule>
            </a>
          </div>
        </div>

        <div className="cr-pied">
          <span>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}, {profile.location}
          </span>
          <nav aria-label="Pied de page">
            <a href={`mailto:${profile.email}`}>
              <Roule>E-mail</Roule>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Roule>LinkedIn</Roule>
            </a>
            {chemin === "/collins" ? (
              <Link href="/">
                <Roule>Accueil</Roule>
              </Link>
            ) : (
              <Link href="/collins">
                <Roule>Collins Aerospace</Roule>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </footer>
  );
}
