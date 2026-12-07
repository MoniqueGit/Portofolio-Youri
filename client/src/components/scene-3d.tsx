import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { Box3, Group, PMREMGenerator, Vector3 } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { Modele } from "@/content/modeles";
import { useMedia } from "@/components/scene";

/*
 * Rendu d'un modèle. Ce fichier n'est importé que par `slot-3d.tsx`, à la
 * demande : c'est lui qui entraîne Three.js dans le téléchargement.
 */

/** Reflets calculés sur place : aucun fichier HDR à aller chercher ailleurs. */
function Reflets() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const gen = new PMREMGenerator(gl);
    const piece = new RoomEnvironment();
    const rendu = gen.fromScene(piece, 0.04);
    scene.environment = rendu.texture;
    scene.environmentIntensity = 0.35;
    return () => {
      scene.environment = null;
      rendu.dispose();
      gen.dispose();
      piece.dispose();
    };
  }, [gl, scene]);
  return null;
}

/* Écouteur retiré au démontage : React Three Fiber provoque lui-même une perte
   de contexte en se fermant, qu'il ne faut pas prendre pour une panne. */
function Garde({ surPerte }: { surPerte: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const toile = gl.domElement;
    toile.addEventListener("webglcontextlost", surPerte);
    return () => toile.removeEventListener("webglcontextlost", surPerte);
  }, [gl, surPerte]);
  return null;
}

function Objet({ modele, calme, surPret }: { modele: Modele; calme: boolean; surPret: () => void }) {
  const url = `${import.meta.env.BASE_URL}modeles/${modele.glb}`;
  // Draco coupé (il irait chercher son décodeur sur un CDN), Meshopt actif.
  const { scene, animations } = useGLTF(url, false, true);
  const { viewport, invalidate } = useThree();
  const groupe = useRef<Group>(null);

  // Copie : le même fichier peut servir dans plusieurs emplacements.
  const { copie, taille, centre } = useMemo(() => {
    const copie = clone(scene);
    const boite = new Box3().setFromObject(copie);
    return {
      copie,
      taille: boite.getSize(new Vector3()),
      centre: boite.getCenter(new Vector3()),
    };
  }, [scene]);

  const { actions } = useAnimations(animations, groupe);
  useEffect(() => {
    if (calme) return;
    Object.values(actions).forEach((a) => a?.play());
    return () => Object.values(actions).forEach((a) => a?.stop());
  }, [actions, calme]);

  useEffect(() => {
    invalidate();
    const f = requestAnimationFrame(surPret);
    return () => cancelAnimationFrame(f);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copie]);

  const [px, py, pz] = modele.position ?? [0, 0, 0];
  const [rx, ry, rz] = modele.rotation ?? [0, 0, 0];
  const k =
    Math.min(viewport.width / (taille.x || 1), viewport.height / (taille.y || 1)) *
    0.92 *
    (modele.echelle ?? 1);
  const mouvement = calme ? "fixe" : (modele.mouvement ?? "flotte");

  useFrame(({ clock }, dt) => {
    const g = groupe.current;
    if (!g || mouvement === "fixe") return;
    if (mouvement === "tourne") g.rotation.y += Math.min(dt, 0.05) * 0.5;
    else {
      const t = clock.elapsedTime;
      g.rotation.y = ry + Math.sin(t * 0.5) * 0.16;
      g.position.y = py * viewport.height + Math.sin(t * 0.8) * viewport.height * 0.015;
    }
  });

  return (
    <group
      ref={groupe}
      position={[px * viewport.width, py * viewport.height, pz]}
      rotation={[rx, ry, rz]}
      scale={k}
    >
      <primitive object={copie} position={[-centre.x, -centre.y, -centre.z]} />
    </group>
  );
}

export default function Scene3D({
  modele,
  surPret,
  surEchec,
}: {
  modele: Modele;
  surPret: () => void;
  surEchec: () => void;
}) {
  const calme = useMedia("(prefers-reduced-motion: reduce)");
  const immobile = calme || modele.mouvement === "fixe";
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={immobile ? "demand" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 6], fov: 30, near: 0.1, far: 100 }}
      style={{ pointerEvents: "none" }}
    >
      <Garde surPerte={surEchec} />
      <Reflets />
      {/* Le rouge de la carte éclaire par-derrière, l'ivoire par-devant. */}
      <directionalLight position={[2, 3, 5]} intensity={1.6} color="#f4ebe2" />
      <directionalLight position={[-4, 3, -3]} intensity={6} color="#ff2a1a" />
      <directionalLight position={[4, -2, -3]} intensity={3} color="#ff2a1a" />
      <Suspense fallback={null}>
        <Objet modele={modele} calme={calme} surPret={surPret} />
      </Suspense>
    </Canvas>
  );
}
