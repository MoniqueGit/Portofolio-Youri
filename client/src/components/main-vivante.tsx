import { useEffect, useRef, useState } from "react";
import { useMedia } from "@/components/scene";

/**
 * Les mains de l'accueil, bercées comme un feuillage.
 *
 * L'image n'est pas modifiée : elle est tendue sur un maillage WebGL, et chaque
 * articulation tourne un peu. Le vent prend l'avant-bras, puis le poignet, puis
 * chaque doigt avec un temps de retard. Sans WebGL, l'image oscille d'un bloc
 * (`[data-etat="repli"]`) ; en mouvement réduit, elle reste immobile.
 */

type Point = [number, number];
type Doigt = {
  /** De l'articulation au bout du doigt. */
  os: Point[];
  /** Demi-épaisseur entraînée, puis distance où l'effet s'éteint. */
  rayon: [number, number];
  /** Angle de repos et amplitude, en degrés. */
  repos: number;
  jeu: number;
};
/** Positions sur une image de 900 de large ; angles positifs dans le sens horaire. */
type Main = {
  hauteur: number;
  /** Bord de la carte d'où sort l'avant-bras. */
  bord: 0 | 900;
  bras: { pivot: Point; repos: number; jeu: number };
  /** Recul de repos vers le bord, qui dégage le texte. */
  recul: Point;
  poignet: { pivot: Point; axe: Point; repos: number; jeu: number };
  doigts: [Doigt, Doigt, Doigt, Doigt];
  /** Retard de la rafale, qui traverse l'écran de gauche à droite (s). */
  retard: number;
};

/* Les angles de repos écartent les mains du texte : elles s'en éloignent sous
   la rafale et ne font que revenir vers leur place d'origine. */
const MAINS: Record<"gauche" | "droite", Main> = {
  gauche: {
    hauteur: 576,
    bord: 0,
    bras: { pivot: [0, 112], repos: -2.4, jeu: 2.3 },
    recul: [0, 0],
    poignet: { pivot: [222, 175], axe: [0.96, 0.28], repos: -2.6, jeu: 3.4 },
    doigts: [
      { os: [[548, 165], [690, 205], [795, 265], [872, 338]], rayon: [42, 110], repos: -2, jeu: 5 },
      { os: [[600, 235], [622, 322], [590, 435], [530, 552]], rayon: [38, 75], repos: 0, jeu: 5.5 },
      { os: [[378, 300], [445, 370], [525, 442]], rayon: [42, 80], repos: 0, jeu: 3.5 },
      { os: [[440, 400], [365, 455]], rayon: [26, 60], repos: 0, jeu: 3 },
    ],
    retard: 0,
  },
  droite: {
    hauteur: 555,
    bord: 900,
    bras: { pivot: [900, 440], repos: 0.5, jeu: 2 },
    recul: [54, 0],
    poignet: { pivot: [674, 383], axe: [-0.95, -0.3], repos: -0.3, jeu: 3.2 },
    doigts: [
      { os: [[385, 125], [257, 68], [150, 38]], rayon: [42, 100], repos: 3.5, jeu: 4.5 },
      { os: [[357, 232], [232, 216], [124, 232], [22, 270]], rayon: [34, 62], repos: -2.5, jeu: 5 },
      { os: [[335, 305], [242, 308], [172, 336], [104, 388]], rayon: [30, 56], repos: -1, jeu: 5 },
      { os: [[370, 385], [230, 400], [180, 450]], rayon: [40, 64], repos: 0, jeu: 3.5 },
    ],
    retard: 0.7,
  },
};

const lisse = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Part du mouvement du doigt que suit le point : nulle à l'articulation, plus forte au bout. */
function poidsDoigt({ os, rayon }: Doigt, x: number, y: number) {
  let ecart = Infinity;
  let abscisse = 0;
  let parcouru = 0;
  for (let i = 1; i < os.length; i++) {
    const [ax, ay] = os[i - 1];
    const dx = os[i][0] - ax;
    const dy = os[i][1] - ay;
    const l = Math.hypot(dx, dy);
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (l * l)));
    const d = Math.hypot(x - ax - t * dx, y - ay - t * dy);
    if (d < ecart) {
      ecart = d;
      abscisse = parcouru + t * l;
    }
    parcouru += l;
  }
  const u = abscisse / parcouru;
  return (1 - lisse(rayon[0], rayon[1], ecart)) * lisse(0, 0.3, u) * (0.75 + 0.45 * u);
}

/** Le vent, entre -1 et 1 environ : des périodes sans rapport simple, donc jamais deux fois pareil. */
const vent = (t: number) =>
  0.66 * Math.sin((t * 2 * Math.PI) / 4.3) +
  0.24 * Math.sin((t * 2 * Math.PI) / 2.7 + 1.3) +
  0.2 * Math.sin((t * 2 * Math.PI) / 7.9 + 0.5);

const NX = 72;
const NY = 48;
/** Débord du canvas autour de l'image : la main y balance sans être coupée. */
const DEBORD_X = 0.2;
const DEBORD_Y = 0.3;

const SOMMETS = `#version 300 es
in vec2 p;
in float poignet;
in vec4 doigts;
uniform float hauteur;
uniform vec2 pBras, pPoignet, pDoigts[4];
uniform float aBras, aPoignet;
uniform vec2 recul;
uniform vec4 aDoigts;
out vec2 uv;
vec2 tourne(vec2 q, vec2 c, float a) {
  float s = sin(a), k = cos(a);
  q -= c;
  return c + vec2(q.x * k - q.y * s, q.x * s + q.y * k);
}
void main() {
  uv = p / vec2(900., hauteur);
  vec2 q = p;
  for (int i = 0; i < 4; i++) q = tourne(q, pDoigts[i], aDoigts[i] * doigts[i]);
  q = tourne(q, pPoignet, aPoignet * poignet);
  q = tourne(q, pBras, aBras) + recul;
  q /= vec2(900., hauteur);
  q = (q + vec2(${DEBORD_X}, ${DEBORD_Y})) / vec2(${1 + 2 * DEBORD_X}, ${1 + 2 * DEBORD_Y});
  gl_Position = vec4(q.x * 2. - 1., 1. - q.y * 2., 0., 1.);
}`;

const COULEUR = `#version 300 es
precision mediump float;
in vec2 uv;
uniform sampler2D image;
out vec4 c;
void main() { c = texture(image, uv); }`;

/** Prépare le dessin ; rend la fonction qui peint la main à l'instant t. */
function preparer(canvas: HTMLCanvasElement, img: HTMLImageElement, main: Main) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false });
  if (!gl) return null;

  const prog = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, SOMMETS], [gl.FRAGMENT_SHADER, COULEUR]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const { hauteur, bord, bras, poignet, doigts } = main;
  const sommets: number[] = [];
  for (let j = 0; j <= NY; j++) {
    for (let i = 0; i <= NX; i++) {
      // L'avant-bras se prolonge hors de la carte : sa coupe ne se voit jamais.
      let x = (i / NX) * 900;
      if (bord === 0 && i === 0) x = -90;
      if (bord === 900 && i === NX) x = 990;
      const y = (j / NY) * hauteur;
      const le_long = (x - poignet.pivot[0]) * poignet.axe[0] + (y - poignet.pivot[1]) * poignet.axe[1];
      sommets.push(x, y, lisse(-60, 70, le_long), ...doigts.map((d) => poidsDoigt(d, x, y)));
    }
  }
  const triangles: number[] = [];
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i;
      const b = a + NX + 1;
      triangles.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sommets), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
  let decalage = 0;
  for (const [nom, taille] of [["p", 2], ["poignet", 1], ["doigts", 4]] as const) {
    const lieu = gl.getAttribLocation(prog, nom);
    gl.enableVertexAttribArray(lieu);
    gl.vertexAttribPointer(lieu, taille, gl.FLOAT, false, 28, decalage);
    decalage += taille * 4;
  }

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const u = (nom: string) => gl.getUniformLocation(prog, nom);
  gl.uniform1f(u("hauteur"), hauteur);
  gl.uniform2f(u("pBras"), ...bras.pivot);
  gl.uniform2f(u("pPoignet"), ...poignet.pivot);
  gl.uniform2fv(u("pDoigts"), doigts.flatMap((d) => d.os[0]));
  const [aBras, aPoignet, aDoigts, uRecul] = [u("aBras"), u("aPoignet"), u("aDoigts"), u("recul")];
  const rad = Math.PI / 180;

  return (secondes: number) => {
    const t = secondes - main.retard;
    // Le vent se lève : la main part de sa pose d'origine.
    const leve = lisse(0, 2, secondes);
    const force = rad * leve;
    const angles = doigts.map(
      (d, i) =>
        force *
        (d.repos + d.jeu * (0.8 * vent(t - 0.65 - 0.17 * i) + 0.3 * Math.sin((t * 2 * Math.PI) / (1.7 + 0.23 * i) + 1.9 * i))),
    );
    gl.uniform1f(aBras, force * (bras.repos + bras.jeu * vent(t)));
    gl.uniform1f(aPoignet, force * (poignet.repos + poignet.jeu * vent(t - 0.35)));
    gl.uniform4fv(aDoigts, angles);
    gl.uniform2f(uRecul, leve * main.recul[0], leve * main.recul[1]);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);
  };
}

export function MainVivante({ src, cote }: { src: string; cote: "gauche" | "droite" }) {
  const hote = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const anime = useMedia("(prefers-reduced-motion: no-preference)");
  const [etat, setEtat] = useState<"image" | "vivante" | "repli">("image");

  useEffect(() => {
    const boite = hote.current;
    const img = image.current;
    if (!anime || !boite || !img) return;

    const canvas = document.createElement("canvas");
    let peindre: ReturnType<typeof preparer> = null;
    let fini = false;
    let frame = 0;
    let debut = 0;

    const boucle = (t: number) => {
      debut ||= t;
      peindre?.((t - debut) / 1000);
      frame = requestAnimationFrame(boucle);
    };
    const abandonner = () => {
      cancelAnimationFrame(frame);
      observateur.disconnect();
      taille.disconnect();
      canvas.remove();
    };
    // Hors écran, le canvas quitte la page : présent, il coûterait même sans dessiner.
    const observateur = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(frame);
        canvas.hidden = !e.isIntersecting;
        if (e.isIntersecting) frame = requestAnimationFrame(boucle);
      },
      { rootMargin: "200px 0px" },
    );
    const taille = new ResizeObserver(() => {
      const d = Math.min(window.devicePixelRatio, 2);
      const l = Math.round(boite.clientWidth * (1 + 2 * DEBORD_X) * d);
      const h = Math.round(boite.clientHeight * (1 + 2 * DEBORD_Y) * d);
      if (!l || !h || (l === canvas.width && h === canvas.height)) return;
      canvas.width = l;
      canvas.height = h;
    });

    img
      .decode()
      .then(() => {
        if (fini) return;
        peindre = preparer(canvas, img, MAINS[cote]);
        if (!peindre) return setEtat("repli");
        canvas.addEventListener("webglcontextlost", () => {
          if (fini) return;
          abandonner();
          setEtat("repli");
        });
        boite.append(canvas);
        taille.observe(boite);
        observateur.observe(boite);
        setEtat("vivante");
      })
      .catch(() => !fini && setEtat("repli"));

    return () => {
      fini = true;
      abandonner();
      canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
      setEtat("image");
    };
  }, [anime, cote, src]);

  return (
    <div ref={hote} className="cr-souffle" data-cote={cote} data-etat={etat}>
      <img ref={image} src={src} alt="" draggable={false} decoding="async" loading="eager" />
    </div>
  );
}
