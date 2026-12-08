/**
 * Source unique de vérité pour le contenu du portfolio.
 * Les composants ne font que la mise en forme : pour corriger un texte,
 * c'est ici et nulle part ailleurs.
 */
import {
  Cpu, Wrench, Code2, MonitorCog, Zap, CircuitBoard, Bot,
  Cog, RadioReceiver, Thermometer, BatteryMedium, SlidersHorizontal, Sun,
  Nfc, ReceiptText, ConciergeBell, Shirt, Mail, Phone, Linkedin, MapPin,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  firstName: "Youri",
  lastName: "Figuié",
  title: "Technicien de maintenance électronique en alternance chez Collins Aerospace",
  tagline:
    "Technicien de maintenance électronique en alternance chez Collins Aerospace, sur le site de Blagnac. Le reste du temps, étudiant en BUT GEII à Montpellier.",
  email: "youri.figuie@etu.umontpellier.fr",
  phone: "06 47 20 91 58",
  phoneHref: "tel:+33647209158",
  linkedin: "https://linkedin.com/in/youri-fg/",
  linkedinLabel: "linkedin.com/in/youri-fg",
  location: "Prades-Le-Lez (34730)",
  cvFile: "cv-youri-figuie.pdf",
  photo: "photo-profil.webp",
} as const;

/** Bandeau de caractéristiques sous le hero — lecture en 3 secondes. */
export const highlights: { value: string; label: string }[] = [
  { value: "Collins Aerospace", label: "Maintenance électronique, Blagnac" },
  { value: "BUT GEII", label: "IUT de Montpellier" },
  { value: "Depuis 2026", label: "En alternance" },
  { value: "Réserviste", label: "Armée de Terre, 3ᵉ RPIMa" },
];

export const about = {
  intro:
    "Technicien supérieur en formation en Génie Électrique et Informatique Industrielle à l'IUT de Montpellier, je me spécialise dans les systèmes embarqués. Depuis 2026, je partage mon temps entre l'IUT et le site Collins Aerospace de Blagnac, comme technicien de maintenance électronique.",
  facts: [
    { label: "Qualités", items: ["Rigoureux et curieux", "En quête d'apprentissage constant"] },
    { label: "Langues", items: ["Français, langue maternelle", "Anglais, niveau B2 technique"] },
    { label: "Centres d'intérêt", items: ["Bivouac et randonnée", "Musculation", "Nouvelles technologies"] },
    { label: "Informations", items: ["Prades-Le-Lez (34)", "19 ans, permis B", "Alternant chez Collins Aerospace"] },
  ],
};

/**
 * Ancien argumentaire de candidature. PLUS AFFICHÉ depuis que Youri est en
 * poste chez Collins (choix du 14/09/2026) : le site est devenu une vitrine,
 * pas une candidature. Conservé ici pour pouvoir être remis facilement.
 */
export const alternanceArchive = {
  intro:
    "L'alternance est pour moi la meilleure façon d'apprendre : confronter la théorie à la réalité professionnelle, prendre de vraies responsabilités et progresser dans un cadre structuré.",
  arguments: [
    {
      title: "Goût du travail concret",
      text: "J'aime produire quelque chose de tangible. Contribuer à de vrais projets techniques, avec de vrais enjeux, me motive davantage que n'importe quel cours magistral.",
    },
    {
      title: "Indépendance",
      text: "L'alternance me fait avancer vers l'autonomie financière et professionnelle. C'est une démarche active, pas subie — je veux construire ma place.",
    },
  ],
  missions: [
    "R&D systèmes embarqués",
    "Conception et test électronique",
    "Développement firmware C / C++",
    "Intégration capteurs et signaux",
    "Robotique et automatisation",
    "Validation et prototypage",
  ],
};

/**
 * Ce que Youri fait en dehors de la technique.
 *
 * Les trois centres d'intérêt viennent de ses propres données (ils étaient
 * déjà dans `about.facts`). Le champ `texte` est VIDE : c'est à lui d'écrire
 * ce qu'il a envie de dire, avec ses mots. Ne rien inventer ici — une
 * personnalité inventée s'entend immédiatement à l'oral d'un entretien.
 */
export const passions = {
  /** ⚠ À ÉCRIRE PAR YOURI. Vide ⇒ seule la liste s'affiche. */
  texte: "",
  centres: [
    {
      nom: "Bivouac et randonnée",
      /** ⚠ À COMPLÉTER : une phrase, la tienne. */
      detail: "",
    },
    { nom: "Musculation", detail: "" },
    { nom: "Nouvelles technologies", detail: "" },
  ],
} as const;

export type Experience = {
  role: string;
  company: string;
  period: string;
  /** Peut être vide quand le détail vit sur une page dédiée. */
  bullets: string[];
  tags: string[];
  /** Lien vers la page dédiée, le cas échéant. */
  href?: string;
  hrefLabel?: string;
  /** Logo sur fond blanc, dans `client/public/parcours/`. */
  logo?: string;
};

export const experiences: Experience[] = [
  {
    role: "Technicien de maintenance électronique",
    company: "Collins Aerospace, Blagnac",
    period: "Depuis 2026",
    tags: ["Alternance", "Aéronautique", "Maintenance électronique"],
    // Missions volontairement non listées ici : elles vivent sur la page dédiée,
    // et restent à renseigner par Youri dans content/collins.ts.
    bullets: [],
    href: "/collins",
    hrefLabel: "Voir la page Collins Aerospace",
  },
  /* Le réserviste n'est plus listé ici : il a sa propre carte, plus bas dans
     cette même section. Voir `engagement` ci-dessous. Le sortir de la liste
     évite de dire deux fois la même chose sur la page. */
  {
    role: "Secrétaire du BDE GEII",
    company: "Bureau des étudiants, IUT de Montpellier, mandat 2026-2027",
    period: "Depuis 2026",
    tags: [],
    bullets: [],
    logo: "bde-geii.webp",
  },
  {
    role: "Figurant",
    company: "France Télévisions, « Karma, trop jeunes pour se taire »",
    period: "2025 à 2026",
    tags: ["Travail en équipe", "Adaptabilité", "Cadre professionnel"],
    bullets: [
      "Participation à un tournage professionnel long format, aux côtés d'équipes techniques et artistiques structurées.",
      "Adaptation immédiate aux directives de production dans un environnement à contraintes multiples.",
      "Collaboration avec des équipes pluridisciplinaires : réalisateurs, techniciens de plateau et comédiens.",
    ],
  },
  {
    role: "Hôte de caisse polyvalent",
    company: "Log'in Solutions, Prades-Le-Lez",
    period: "2024",
    tags: ["Service client", "Rigueur", "Polyvalence"],
    bullets: [
      "Gestion autonome des opérations de caisse : précision comptable et respect des procédures internes.",
      "Accueil et orientation des clients, avec aisance relationnelle et sens du service.",
      "Polyvalence opérationnelle : adaptation aux différents postes selon les flux d'activité.",
    ],
  },
];

/**
 * Engagement dans la réserve opérationnelle.
 *
 * ⚠ RIEN N'EST À DEVINER ICI. Un brief externe du 15/09/2026 proposait
 * « Grade : Sergent », « Sapeur de Combat », « Depuis 2026 » et « Blagnac » :
 * les deux premiers sont inventés, les deux derniers appartiennent à
 * l'alternance Collins. Un grade militaire ne se suppose pas — il s'affiche
 * seulement si Youri le renseigne lui-même.
 */
export const engagement = {
  role: "Réserviste opérationnel",
  branch: "Armée de Terre",
  unit: "3ᵉ RPIMa",
  location: "Carcassonne",
  since: "Depuis 2025",
  statut: "Réserve opérationnelle",
  /** ⚠ À COMPLÉTER PAR YOURI — laissé vide, la ligne ne s'affiche pas. */
  grade: "",
  /** ⚠ À COMPLÉTER PAR YOURI — idem. */
  specialite: "",
  tags: ["Défense", "Discipline", "Engagement"],
  apports: [
    "Engagement opérationnel au sein du 3ᵉ RPIMa, avec application stricte des procédures et protocoles militaires.",
    "Réactivité et prise de décision rapide sous contrainte physique et temporelle.",
    "Travail en cohésion d'équipe sur des missions à hautes exigences : fiabilité, rigueur, engagement collectif.",
    "Réflexes directement transposables en milieu industriel : sang-froid et respect des consignes de sécurité.",
  ],
} as const;

export type Education = {
  degree: string;
  school: string;
  period: string;
  detail: string;
  modules: string[];
};

export const education: Education[] = [
  {
    degree: "BUT Génie Électrique et Informatique Industrielle",
    school: "IUT de Montpellier",
    period: "Depuis 2025",
    detail: "Spécialisation systèmes embarqués et électronique industrielle.",
    modules: [
      "Programmation systèmes (C / Python)",
      "Électronique analogique et numérique",
      "Automatisme industriel",
      "Traitement du signal",
    ],
  },
  {
    degree: "Baccalauréat général, spécialités mathématiques et NSI",
    school: "Lycée Jean Jaurès",
    period: "2022 à 2025",
    detail: "Mention Assez Bien.",
    modules: [],
  },
];

export type SkillGroup = {
  icon: LucideIcon;
  label: string;
  skills: { name: string; desc: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    icon: Code2,
    label: "Programmation",
    skills: [
      { name: "Python", desc: "Scripts, automatisation, traitement de données." },
      { name: "C / C++", desc: "Bases orientées systèmes embarqués." },
      { name: "HTML", desc: "Bases web techniques." },
    ],
  },
  {
    icon: Cpu,
    label: "Électronique",
    skills: [
      { name: "Analogique et numérique", desc: "Bases théoriques et pratiques." },
      { name: "Lecture de schémas", desc: "Schémas électriques et PCB." },
      { name: "Capteurs et signaux", desc: "Acquisition et traitement." },
      { name: "Logique embarquée", desc: "STM32, ESP32, soudure." },
    ],
  },
  {
    icon: Wrench,
    label: "Outils",
    skills: [
      { name: "n8n", desc: "Automatisation de workflows." },
      { name: "Git", desc: "Versionnement et environnement de développement." },
      { name: "Windows / Linux", desc: "Environnements de travail." },
    ],
  },
  {
    icon: MonitorCog,
    label: "Logiciels",
    skills: [
      { name: "QElectrotech", desc: "Schémas électriques." },
      { name: "Control Expert", desc: "Automatisme Schneider (PLC)." },
      { name: "Quartus", desc: "Conception logique numérique." },
    ],
  },
];

export const softSkills = [
  "Rigueur",
  "Travail en équipe",
  "Curiosité et autonomie",
  "Adaptabilité",
  "Permis B",
];

/**
 * Pièce du dossier technique d'un projet.
 *
 * Le document est DÉCLARÉ même quand le fichier n'existe pas encore : la page
 * montre alors la pièce attendue et l'annonce « à déposer ». C'est ce qui rend
 * un dossier lisible comme un dossier — on voit ce qu'il contient ET ce qu'il
 * lui manque, au lieu d'une liste vide.
 *
 * Les fichiers se déposent dans `client/public/dossiers/`.
 */
export type PieceDossier = {
  type: "Cahier des charges" | "Fiche de mesures" | "Rapport" | "Schéma" | "Code source";
  titre: string;
  /** Nom du fichier dans `client/public/dossiers/`. Vide ⇒ pièce en attente. */
  fichier: string;
};

export type Project = {
  /** Identifiant stable, utilisé pour l'ancre du dossier. */
  slug: string;
  title: string;
  /** Icône de repli tant qu'aucune photo n'est fournie. */
  icon: LucideIcon;
  /** Badge affiché en haut de la vignette (cadre du projet). */
  origin: string;
  status?: string;
  /** Une ligne, affichée en accent sur la carte. */
  summary: string;
  /** Paragraphe : tronqué sur la carte, complet dans le dossier. */
  desc: string;
  tags: string[];
  context: string;
  /** Ce qui a été fait, point par point. Vide ⇒ la rubrique du dossier ne s'affiche pas. */
  highlights: string[];
  /** Ce que fait le produit, quand c'est distinct de ce que Youri a fait. */
  fonctions?: { titre: string; points: string[] };
  /** Où en est le projet : encart en tête du dossier. */
  note?: { titre: string; texte: string };
  /** Adresses en ligne. La première est aussi proposée sur la carte. */
  liens?: { label: string; url: string }[];
  /** Avec qui le projet a été mené, et où cette personne le présente. */
  equipe?: { mention: string; nom: string; url: string };
  /**
   * Photo de couverture — nom de fichier déposé dans `client/public/projets/`.
   * Tant que la clé est absente, la carte affiche proprement l'icône de repli.
   */
  cover?: string;
  /** Photos supplémentaires du dossier, même dossier que `cover`. */
  gallery?: string[];
  /**
   * Année du BUT pendant laquelle le projet a été mené. Sert à regrouper les
   * projets dans la section Projets.
   * Années confirmées par Youri les 07 et 08/12/2026.
   */
  annee?: 1 | 2 | 3;
  /**
   * Apprentissages critiques du référentiel ESE couverts par le projet
   * (codes de `content/competences.ts`).
   * ⚠ PROPOSITION déduite des descriptions de Youri lui-même, pas une
   * validation officielle. À faire confirmer par son enseignant avant de
   * s'en servir comme preuve de compétence.
   */
  acs?: string[];
  /** Pièces du dossier technique, déposées ou attendues. */
  documents?: PieceDossier[];
};

/**
 * Eddie Fisher, binôme de Youri : il a pris part à tous ses projets d'école.
 * Son site n'a pas de page par projet. `titre` est le nom de la fiche chez lui :
 * le navigateur y défile tout seul. À omettre pour les fiches cachées derrière
 * son bouton « Voir plus », que le navigateur ne peut pas atteindre.
 */
const avecEddie = (titre?: string, mention = "En binôme avec"): Project["equipe"] => ({
  mention,
  nom: "Eddie Fisher",
  url: `https://eddiefisher3107.github.io/projets.html${titre ? `#:~:text=${encodeURIComponent(titre).replace(/-/g, "%2D")}` : ""}`,
});

/*
 * Textes complétés le 08/12/2026 d'après le site d'Eddie Fisher et le LinkedIn de Youri.
 * `highlights` : ce que Youri dit avoir fait. `fonctions` : le travail mené à plusieurs.
 */
export const academicProjects: Project[] = [
  {
    slug: "de-electronique",
    title: "Dé électronique",
    icon: Zap,
    origin: "BUT GEII",
    summary: "Comprendre une carte, en réparer une autre.",
    desc: "Étude du fonctionnement d'une carte de dé électronique, puis réparation d'une carte du même type, en panne.",
    tags: ["Électronique", "Diagnostic", "Réparation", "Multimètre", "Oscilloscope"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier, d'octobre à novembre 2025.",
    equipe: avecEddie("Dé électronique"),
    cover: "de-electronique.webp",
    annee: 1,
    /* Identification et description des dysfonctionnements. À faire valider. */
    acs: ["AC12.02", "AC12.03"],
    documents: [
      { type: "Cahier des charges", titre: "Cahier des charges du projet", fichier: "" },
      { type: "Fiche de mesures", titre: "Relevés et mesures", fichier: "" },
      { type: "Rapport", titre: "Rapport de projet", fichier: "" },
    ],
    highlights: [],
    fonctions: {
      titre: "Ce que nous avons fait à deux",
      points: [
        "Analyse du fonctionnement de la carte.",
        "Mesures au multimètre et à l'oscilloscope.",
        "Réparation d'une carte défectueuse similaire.",
      ],
    },
  },
  {
    slug: "carte-stm32",
    title: "Carte STM32",
    icon: CircuitBoard,
    origin: "BUT GEII",
    summary: "Soudure fine et validation logicielle.",
    desc: "Assemblage et soudure d'une carte STM32, contrôle des connexions et validation du fonctionnement en langage C (STMicroelectronics). Cette carte, nommée Jipada, relie le microcontrôleur à des cartes filles. Ses LED affichent des informations, ses interrupteurs et ses potentiomètres servent aux réglages.",
    tags: ["STM32", "C", "Embarqué", "Soudure", "Multimètre"],
    context: "Premier projet du BUT GEII, à l'IUT de Montpellier, de septembre à octobre 2025, sur matériel STMicroelectronics.",
    equipe: avecEddie("Soudage carte Jipada"),
    cover: "carte-stm32.webp",
    annee: 1,
    /* Réalisation d'un prototype matériel, puis application d'une procédure
       d'essais (contrôle des connexions, validation en C). À faire valider. */
    acs: ["AC11.02", "AC12.01"],
    documents: [
      { type: "Cahier des charges", titre: "Cahier des charges du projet", fichier: "" },
      { type: "Fiche de mesures", titre: "Relevés et mesures", fichier: "" },
      { type: "Rapport", titre: "Rapport de projet", fichier: "" },
    ],
    highlights: [
      "Assemblage et soudure des composants de la carte.",
      "Contrôle des connexions avant mise sous tension.",
      "Validation du fonctionnement en langage C.",
    ],
    fonctions: {
      titre: "Ce que nous avons fait à deux",
      points: [
        "Contrôle de la continuité des pistes au multimètre, avant de souder.",
        "Essai des LED et des potentiomètres, une fois la carte montée.",
        "Réemploi de la carte dans d'autres projets, dont le capteur de température PT100.",
      ],
    },
  },
  {
    slug: "robot-suiveur-de-ligne",
    title: "Robot suiveur de ligne",
    icon: Bot,
    origin: "BUT GEII",
    summary: "Une version analogique, une version numérique.",
    desc: "Robot qui suit une ligne au sol : deux capteurs de lumière commandent deux moteurs. La première version est entièrement analogique, des réglages électroniques fins jusqu'à la validation du prototype. La seconde confie la commande à un programme, sur une carte Nucleo.",
    tags: ["Robotique", "Capteurs", "Analogique", "STM32", "KiCad", "CubeIDE", "Oscilloscope"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier, à partir de janvier 2026.",
    equipe: avecEddie("Robot suiveur de ligne"),
    cover: "robot-suiveur-de-ligne.webp",
    annee: 1,
    /* Analyse fonctionnelle puis prototype, avec une campagne d'essais menée
       jusqu'à la validation finale. À faire valider. */
    acs: ["AC11.01", "AC11.02", "AC12.01"],
    documents: [
      { type: "Cahier des charges", titre: "Cahier des charges du projet", fichier: "" },
      { type: "Fiche de mesures", titre: "Relevés et mesures", fichier: "" },
      { type: "Rapport", titre: "Rapport de projet", fichier: "" },
    ],
    highlights: [
      "Conception d'une version entièrement analogique du robot.",
      "Intégration et câblage des capteurs de ligne.",
      "Réglages électroniques fins du suivi de trajectoire.",
      "Tests sur prototype jusqu'à la validation finale.",
    ],
    fonctions: {
      titre: "Ce que nous avons fait à deux",
      points: [
        "Version analogique : essai de chaque partie séparément, puis passage sur une carte aux dimensions et aux règles de routage imposées.",
        "Version numérique : programme sur carte Nucleo qui traite le signal des capteurs et commande les deux moteurs, avec ADC et DAC.",
      ],
    },
  },
  {
    slug: "shield-moteur",
    title: "Shield moteur",
    icon: Cog,
    origin: "BUT GEII",
    status: "En développement",
    summary: "Piloter un moteur depuis une carte Nucleo.",
    desc: "Conception d'une carte d'extension qui permet à une carte Nucleo F303RE de piloter un moteur.",
    tags: ["KiCad", "PCB", "Nucleo F303RE", "Draw.io"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier.",
    note: {
      titre: "Projet en cours",
      texte: "Le tracé des connexions de puissance est en cours de correction, pour supporter le courant du moteur. Viendront ensuite la fabrication, la soudure et les essais. L'image est une vue 3D de la carte.",
    },
    equipe: avecEddie("Shield Moteur"),
    cover: "shield-moteur.webp",
    annee: 2,
    highlights: [],
    fonctions: {
      titre: "Ce que nous avons fait à deux",
      points: [
        "Choix des composants et schéma électrique.",
        "Routage du circuit imprimé.",
        "Rédaction de la procédure de test.",
      ],
    },
  },
  {
    slug: "transmission-infrarouge",
    title: "Transmission infrarouge",
    icon: RadioReceiver,
    origin: "BUT GEII",
    summary: "Une panne cherchée signal par signal.",
    desc: "Analyse et réparation d'un système de transmission infrarouge en panne, composé d'une carte émettrice et d'une carte réceptrice.",
    tags: ["Électronique", "Diagnostic", "Réparation", "Oscilloscope", "Multimètre"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier.",
    equipe: avecEddie("Transmission infra-rouge"),
    cover: "infrarouge-emetteur.webp",
    gallery: ["infrarouge-recepteur.webp"],
    annee: 2,
    highlights: [],
    fonctions: {
      titre: "Ce que nous avons fait à deux",
      points: [
        "Comparaison de chaque signal avec celui attendu.",
        "Localisation de la panne : la LED infrarouge.",
        "Remplacement du composant défectueux.",
      ],
    },
  },
  {
    slug: "capteur-pt100",
    title: "Capteur PT100",
    icon: Thermometer,
    origin: "BUT GEII",
    summary: "De la sonde de température aux LED.",
    desc: "Conception d'une carte fille qui adapte la tension issue d'un capteur de température PT100, pour qu'un microcontrôleur puisse la lire.",
    tags: ["KiCad", "CubeIDE", "Capteurs", "Soudure", "Oscilloscope", "Multimètre"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier.",
    equipe: avecEddie(),
    annee: 1,
    highlights: [],
    fonctions: {
      titre: "Ce que nous avons fait à deux",
      points: [
        "Conception de la carte fille sous KiCad.",
        "Affichage de la température sur les LED de la carte Jipada.",
      ],
    },
  },
  {
    slug: "testeur-de-batterie",
    title: "Testeur de batterie",
    icon: BatteryMedium,
    origin: "BUT GEII",
    summary: "Le niveau de charge en trois LED.",
    desc: "Réalisation d'une carte qui, branchée sur une batterie, indique si sa charge est pleine, intermédiaire ou basse. Trois LED de couleurs différentes donnent le résultat, et un potentiomètre règle le seuil intermédiaire.",
    tags: ["KiCad", "Électronique", "Soudure", "Multimètre"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier.",
    equipe: avecEddie(),
    annee: 1,
    highlights: [],
  },
  {
    slug: "commande-de-malaxeur",
    title: "Commande de malaxeur",
    icon: SlidersHorizontal,
    origin: "BUT GEII",
    summary: "L'interface de pilotage d'une machine.",
    desc: "Réalisation, sous Control Expert, de l'interface de commande d'un malaxeur. Elle devait régler sa vitesse, son sens de rotation et sa position d'arrêt, et afficher la température.",
    tags: ["Control Expert", "Automatisme"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier.",
    equipe: avecEddie(),
    annee: 1,
    highlights: [],
  },
  {
    slug: "tracker-de-lumiere",
    title: "Tracker de lumière",
    icon: Sun,
    origin: "BUT GEII",
    summary: "Une carte qui suit la lumière.",
    desc: "Étude d'un système qui suit une source lumineuse grâce à un moteur pas à pas.",
    tags: ["CubeIDE", "Moteur pas à pas", "Draw.io", "Multimètre", "Présentation orale"],
    context: "Projet mené en BUT GEII, à l'IUT de Montpellier, dans un groupe de cinq étudiants.",
    equipe: avecEddie(undefined, "En groupe de cinq, avec"),
    annee: 1,
    highlights: [],
    fonctions: {
      titre: "Ce que nous avons fait en groupe",
      points: [
        "Analyse électronique du système.",
        "Écriture du programme qui le pilote.",
        "Présentation orale de son fonctionnement.",
      ],
    },
  },
];

export const personalProjects: Project[] = [
  {
    slug: "locker-room-rfid",
    title: "Locker Room RFID",
    icon: Nfc,
    origin: "Projet perso",
    status: "Réalisé",
    summary: "Casier électronique sécurisé par badge.",
    desc: "Système de casier électronique sécurisé par badge RFID, conçu autour d'une ESP32 programmée en C++ : gestion des accès, lecture des tags et retour d'état par LED.",
    tags: ["ESP32", "C++", "RFID", "Électronique"],
    context: "Projet personnel, hors cursus.",
    highlights: [
      "Conception du système autour d'une ESP32.",
      "Programmation du firmware en C++.",
      "Lecture des tags RFID et gestion des accès.",
      "Retour d'état visuel par LED.",
    ],
  },
  /*
   * Recoover et Atlas Stay : textes tirés de leurs sites (08/12/2026). Le rôle de
   * Youri et les technologies n'y figurent pas : ne rien ajouter sans lui.
   */
  {
    slug: "recoover",
    title: "Recoover",
    icon: ReceiptText,
    origin: "Projet perso",
    status: "Démo en ligne",
    summary: "Aide aux contestations pour restaurateurs sur Uber Eats.",
    desc: "Outil destiné aux restaurateurs présents sur Uber Eats. Le remboursement d'un client peut être imputé au restaurant, et vérifier chaque dossier prend du temps. Recoover part du rapport de commandes erronées pour repérer les dossiers à examiner et préparer les contestations, sans accéder au compte Uber Eats.",
    tags: ["Web", "Import CSV", "Suivi de dossiers"],
    context: "Projet personnel. Produit indépendant, sans lien avec Uber.",
    note: {
      titre: "Démonstration en ligne",
      texte: "Elle se parcourt sans inscription, sur un restaurant fictif. La compatibilité avec les exports Uber Eats réels est en cours de validation.",
    },
    highlights: [],
    fonctions: {
      titre: "Ce que fait Recoover",
      points: [
        "Importe le rapport de commandes erronées et écarte les doublons.",
        "Fait passer en premier les dossiers encore dans le délai estimé.",
        "Prépare un brouillon de contestation à partir des faits confirmés, que le restaurateur relit et dépose lui-même.",
        "Suit les remboursements confirmés.",
      ],
    },
    liens: [
      { label: "Voir le site", url: "https://recoover.site/" },
      { label: "Essayer la démonstration guidée", url: "https://recoover.site/demo/recoover.html?demo=guide#vue" },
    ],
  },
  {
    slug: "atlas-stay",
    title: "Atlas Stay",
    icon: ConciergeBell,
    origin: "Projet perso",
    status: "Annulé",
    summary: "Conciergerie IA pour locations courte durée.",
    desc: "Solution tout-en-un pour gérants de locations courte durée : automatisation des tâches récurrentes (messages, check-in, calendrier) et tableau de bord centralisé des réservations. Léa, une assistante IA, y répond aux voyageurs à toute heure.",
    tags: ["Automatisation", "Dashboard", "n8n", "Web", "IA"],
    context: "Projet personnel, aujourd'hui annulé.",
    note: {
      titre: "Projet annulé",
      texte: "Le service est arrêté, mais le travail reste visible : le site est conservé comme vitrine, et le tableau de bord comme le portail invité se consultent en démonstration, avec des données fictives.",
    },
    highlights: [
      "Automatisation des messages aux voyageurs.",
      "Automatisation du check-in et du calendrier.",
      "Tableau de bord centralisé de suivi des réservations.",
    ],
    fonctions: {
      titre: "Ce que l'on trouve dans Atlas Stay",
      points: [
        "Léa, l'assistante IA : elle répond dans la langue du voyageur et alerte le gérant en cas d'urgence.",
        "Un portail invité, ouvert par QR code et protégé par un code PIN : infos du séjour, règlement, guide du quartier, consignes de départ.",
        "Un tableau de bord : revenus, taux d'occupation, arrivées et départs.",
        "Un calendrier qui réunit les réservations de tous les logements.",
      ],
    },
    liens: [
      { label: "Voir le site", url: "https://atlas-stay.com/" },
      { label: "Démonstration du tableau de bord", url: "https://app.atlas-stay.com/" },
      { label: "Démonstration du portail invité", url: "https://guest.atlas-stay.com/" },
    ],
  },
  {
    slug: "nlmb-collection",
    title: "Collection NLMB",
    icon: Shirt,
    origin: "Projet perso",
    status: "Réalisé",
    summary: "Collection de t-shirts, du design à la livraison.",
    desc: "Création d'une collection de t-shirts pour mon équipe sous le nom NLMB : conception du design, choix des supports, coordination de la production et distribution.",
    tags: ["Design", "Entrepreneuriat", "Équipe"],
    context: "Projet personnel mené pour mon équipe.",
    highlights: [
      "Conception du design de la collection.",
      "Choix des supports et des matières.",
      "Coordination de la production.",
      "Distribution auprès de l'équipe.",
    ],
  },
];

/**
 * Ancienne section « Pourquoi me choisir ». PLUS AFFICHÉE pour la même raison
 * que `alternanceArchive`. Conservée pour pouvoir être remise.
 */
export const whyMeArchive = [
  {
    title: "Des bases concrètes, dès la première année",
    desc: "En BUT GEII, j'ai déjà conçu des circuits, soudé des cartes STM32 et fabriqué un robot suiveur de ligne. J'arrive avec de la pratique réelle, pas uniquement de la théorie.",
  },
  {
    title: "De l'engagement et de la rigueur acquis sur le terrain",
    desc: "Réserviste au 3ᵉ RPIMa, j'ai appris à respecter les procédures, rester calme sous pression et être fiable dans un cadre exigeant. Des réflexes qui s'appliquent partout.",
  },
  {
    title: "Une curiosité qui ne s'arrête pas au cours",
    desc: "Système RFID en C++, automatisation n8n, tableau de bord Atlas : j'explore en dehors des cours, parce que ça m'intéresse vraiment. L'apprentissage est un moteur, pas une contrainte.",
  },
  {
    title: "Un cap défini, une motivation sincère",
    desc: "Je sais dans quelle direction je veux aller : les systèmes embarqués, l'électronique, la défense. C'est une orientation claire que j'assume et que je construis chaque jour.",
  },
];

export const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: Phone, label: profile.phone, href: profile.phoneHref, external: false },
  { icon: Linkedin, label: profile.linkedinLabel, href: profile.linkedin, external: true },
  { icon: MapPin, label: profile.location, href: undefined, external: false },
];

export const navItems = [
  { href: "#profil", label: "Profil" },
  { href: "#collins", label: "Collins" },
  { href: "#parcours", label: "Parcours" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#contact", label: "Contact" },
];
