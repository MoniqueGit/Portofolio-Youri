import type { ReactNode } from "react";
import { Link } from "wouter";
import { useAimant } from "@/components/cursor";
import { Roule } from "@/components/scene";

/**
 * Bouton aimanté. L'aimantation porte sur une enveloppe : elle écrit un
 * `transform`, et le bouton en a déjà un à lui pour l'appui.
 */
export function Bouton({
  href,
  children,
  creux,
  interne,
  externe,
  download,
}: {
  href: string;
  children: ReactNode;
  creux?: boolean;
  interne?: boolean;
  externe?: boolean;
  download?: string;
}) {
  const aimant = useAimant<HTMLSpanElement>();
  const classe = `cr-btn ${creux ? "cr-btn-creux" : ""}`;
  return (
    <span ref={aimant} className="inline-flex">
      {interne ? (
        <Link href={href} className={classe}>
          <Roule>{children}</Roule>
        </Link>
      ) : (
        <a
          href={href}
          className={classe}
          download={download}
          target={externe ? "_blank" : undefined}
          rel={externe ? "noopener noreferrer" : undefined}
        >
          <Roule>{children}</Roule>
        </a>
      )}
    </span>
  );
}
