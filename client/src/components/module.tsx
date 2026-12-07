import { useRef, type ReactNode } from "react";
import { Readout } from "@/components/motion";
import { borne, useMedia, useScene } from "@/components/scene";
import { collins } from "@/content/collins";

/* ── Le dessin : une puce et ses pistes, coudées à 45° comme sur une carte ── */

const L = 460;
const H = 320;
const [CX, CY, DEMI] = [262, 160, 62];
const PAS = [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5];

type Piste = { d: string; via?: [number, number] };

const PISTES: Piste[] = PAS.flatMap((k, i) => {
  const ecart = k * 15;
  const coude = Math.round(Math.abs(k) * 15);
  const droit = 22 + (3.5 - Math.abs(k)) * 13;
  const s = Math.sign(k);
  const fin = i % 3 === 1;
  // Côté texte, toutes les pistes s'arrêtent sur un via : aucune ne passe dessous.
  const gauche = 12 + ((i * 5) % 8) * 9;
  const x0 = CX - DEMI;
  const x1 = CX + DEMI;
  const y = CY + ecart;
  const x = CX + ecart;
  const yFin = y + s * coude;
  const xFin = x + s * coude;
  return [
    { d: `M${x0} ${y}H${x0 - droit}l${-coude} ${s * coude}H${gauche}`, via: [gauche, yFin] },
    { d: `M${x1} ${y}H${x1 + droit * 0.6}l${coude} ${s * coude}H${L}` },
    { d: `M${x} ${CY - DEMI}V${CY - DEMI - droit * 0.5}l${s * coude} ${-coude}V${fin ? 24 : 0}`, via: fin ? [xFin, 24] : undefined },
    { d: `M${x} ${CY + DEMI}V${CY + DEMI + droit * 0.5}l${s * coude} ${coude}V${fin ? H - 24 : H}`, via: fin ? [xFin, H - 24] : undefined },
  ];
});

/** Décor d'un module. Les impulsions partent de la puce quand le module s'allume. */
export function Circuit() {
  return (
    <svg className="cr-circuit" viewBox={`0 0 ${L} ${H}`} preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
      {PISTES.map((p) => (
        <path key={p.d} d={p.d} />
      ))}
      {PISTES.map((p) => p.via && <circle key={p.d} cx={p.via[0]} cy={p.via[1]} r={4.5} />)}
      {PISTES.filter((_, i) => i % 3 === 0).map((p) => (
        <path key={p.d} d={p.d} pathLength={100} className="cr-impulsion" />
      ))}
      <radialGradient id="cr-coeur" cx="0.5" cy="0.4" r="0.75">
        <stop offset="0" stopColor="#ffb9a8" />
        <stop offset="0.38" stopColor="#f0392c" />
        <stop offset="1" stopColor="#8f0d07" />
      </radialGradient>
      <g className="cr-puce">
        {PAS.flatMap((k) => [
          <path key={`h${k}`} d={`M${CX - DEMI - 9} ${CY + k * 15}h${DEMI * 2 + 18}`} />,
          <path key={`v${k}`} d={`M${CX + k * 15} ${CY - DEMI - 9}v${DEMI * 2 + 18}`} />,
        ])}
        <rect className="cr-puce-corps" x={CX - DEMI} y={CY - DEMI} width={DEMI * 2} height={DEMI * 2} rx={6} />
        <rect className="cr-puce-coeur" fill="url(#cr-coeur)" x={CX - 34} y={CY - 34} width={68} height={68} rx={4} />
        <rect x={CX - 34} y={CY - 34} width={68} height={68} rx={4} />
        <circle cx={CX - DEMI + 13} cy={CY + DEMI - 13} r={4} />
      </g>
    </svg>
  );
}

/**
 * La piste qui relie des modules. Le signal descend avec le défilement et met
 * sous tension chaque module qu'il atteint. Sans mouvement, tout est allumé.
 */
export function Bus({ children, className = "" }: { children: ReactNode; className?: string }) {
  const bus = useRef<HTMLDivElement>(null);
  const fil = useRef<HTMLDivElement>(null);
  const signal = useRef<HTMLSpanElement>(null);
  const pointe = useRef<HTMLSpanElement>(null);
  const anime = useMedia("(prefers-reduced-motion: no-preference)");

  const modules = () => bus.current?.querySelectorAll<HTMLElement>(".cr-module") ?? [];

  useScene(
    bus,
    anime,
    (boite, vh) => {
      if (!fil.current || !signal.current || !pointe.current) return;
      const depart = fil.current.offsetTop;
      const long = fil.current.offsetHeight;
      const y = borne(vh * 0.66 - boite.top - depart, 0, long);
      const etats = Array.from(modules(), (m) => [m, y <= 0 || m.offsetTop > y] as const);
      signal.current.style.transform = `scaleY(${(y / long).toFixed(4)})`;
      pointe.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      pointe.current.style.opacity = y > 0 && y < long ? "1" : "0";
      etats.forEach(([m, eteint]) => m.toggleAttribute("data-eteint", eteint));
    },
    () => {
      if (signal.current) signal.current.style.transform = "";
      if (pointe.current) pointe.current.style.transform = pointe.current.style.opacity = "";
      modules().forEach((m) => m.removeAttribute("data-eteint"));
    },
  );

  return (
    <div ref={bus} className={`cr-bus ${className}`}>
      <div ref={fil} className="cr-bus-fil" aria-hidden="true">
        <span ref={signal} className="cr-bus-signal" />
        <span ref={pointe} className="cr-bus-pointe" />
      </div>
      {children}
    </div>
  );
}

/** Les chiffres sourcés de Collins, sur l'accueil et sur la page dédiée. */
export function Chiffres() {
  return (
    <dl className="cr-module cr-chiffres" data-ton="vif">
      {collins.figures.map((f) => (
        <div key={f.label}>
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
  );
}
