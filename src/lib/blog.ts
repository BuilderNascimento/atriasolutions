export type BlogSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  category: "Airbnb" | "Bureaux" | "Particuliers" | "Chantier";
  readingMinutes: number;
  intro: string;
  sections: BlogSection[];
  /** Page de service vers laquelle pointe le CTA de fin d'article */
  cta: { label: string; href: string };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "checklist-menage-airbnb",
    title: "Checklist du ménage Airbnb : les points à contrôler entre deux séjours",
    description:
      "La checklist complète d'un ménage Airbnb professionnel : vérification, chambre, salle de bain, cuisine, séjour et finitions. Pour des logements prêts à chaque arrivée.",
    date: "2026-12-14",
    category: "Airbnb",
    readingMinutes: 5,
    intro:
      "Entre un départ à 11 h et une arrivée à 15 h, le temps est compté. Une checklist évite d'oublier un détail qui finira dans un commentaire de voyageur. Voici celle que l'on utilise comme base pour préparer un logement en location courte durée.",
    sections: [
      {
        heading: "1. Avant de nettoyer : la vérification",
        paragraphs: [
          "Faites toujours un tour du logement avant de sortir le matériel. C'est à ce moment-là qu'on repère ce qui doit être signalé : un objet cassé, une tache, un équipement manquant.",
        ],
        list: [
          "Rechercher les objets oubliés par les voyageurs",
          "Contrôler l'état du mobilier, de la literie et de l'électroménager",
          "Repérer toute dégradation et la prendre en photo avant de nettoyer",
          "Vérifier que les équipements fonctionnent (lumières, plaques, chauffe-eau)",
        ],
      },
      {
        heading: "2. Chambre et literie",
        paragraphs: [
          "La chambre est le premier endroit où un voyageur s'allonge : la literie doit être irréprochable.",
        ],
        list: [
          "Changer les draps, housses de couette et taies d'oreiller",
          "Contrôler les matelas et protège-matelas (taches, odeurs)",
          "Dépoussiérer les tables de chevet, têtes de lit et dessus d'armoire",
          "Aspirer sous le lit et passer le sol",
          "Vérifier que les cintres et les rangements sont propres et vides",
        ],
      },
      {
        heading: "3. Salle de bain et toilettes",
        paragraphs: [
          "C'est la zone que les voyageurs inspectent le plus. Un joint noirci, une trace de calcaire ou un cheveu dans la douche se remarquent immédiatement.",
        ],
        list: [
          "Détartrer robinetterie, douche, paroi et lavabo",
          "Désinfecter les toilettes, la lunette et la brosse",
          "Nettoyer miroirs et surfaces jusqu'à ce qu'ils brillent sans trace",
          "Remplacer les serviettes et vérifier le papier toilette et le savon",
          "Vider la poubelle et nettoyer le sol, y compris autour des plinthes",
        ],
      },
      {
        heading: "4. Cuisine",
        paragraphs: [
          "Une cuisine propre se voit à l'intérieur des placards autant qu'en surface.",
        ],
        list: [
          "Dégraisser plaques de cuisson, hotte et plan de travail",
          "Nettoyer l'intérieur du micro-ondes, du four et du réfrigérateur",
          "Vérifier la vaisselle, les verres et les ustensiles (propres et complets)",
          "Nettoyer l'évier et la robinetterie",
          "Contrôler les consommables : éponge, liquide vaisselle, produits de base",
        ],
      },
      {
        heading: "5. Séjour, entrée et finitions",
        paragraphs: [
          "Les finitions donnent l'impression générale du logement dès l'ouverture de la porte.",
        ],
        list: [
          "Dépoussiérer surfaces, étagères, télécommandes et interrupteurs",
          "Nettoyer les vitres intérieures et les miroirs",
          "Aspirer canapé et tapis, passer les sols",
          "Aérer le logement et vérifier l'absence d'odeur",
          "Remettre les coussins, rideaux et décoration en place",
          "Vider les poubelles et poser un sac propre",
        ],
      },
      {
        heading: "6. Le contrôle final",
        paragraphs: [
          "Avant de refermer la porte, refaites un tour complet en vous mettant à la place du voyageur qui arrive. Ce contrôle final est ce qui distingue un ménage « correct » d'un ménage qui génère des avis cinq étoiles.",
        ],
      },
    ],
    cta: { label: "Voir notre service de ménage Airbnb", href: "/menage-airbnb-paris" },
  },
  {
    slug: "prix-menage-paris-facteurs",
    title: "Combien coûte un ménage à Paris ? Les facteurs qui font varier le devis",
    description:
      "Surface, état du logement, fréquence, accès, linge, urgence : les facteurs qui déterminent le prix d'un ménage à Paris et comment comparer des devis sereinement.",
    date: "2026-12-14",
    category: "Particuliers",
    readingMinutes: 5,
    intro:
      "« Combien coûte un ménage à Paris ? » La réponse honnête est : cela dépend. Deux appartements de même surface peuvent demander des durées très différentes. Voici les facteurs qui comptent vraiment, pour comprendre un devis et comparer des offres sur des bases identiques.",
    sections: [
      {
        heading: "La surface et le nombre de pièces",
        paragraphs: [
          "C'est le premier critère, mais pas le seul. Un studio de 25 m² avec une grande salle de bain peut prendre plus de temps qu'un séjour dégagé de 40 m². Le nombre de pièces d'eau (cuisine, salle de bain, toilettes) pèse beaucoup dans le temps de travail.",
        ],
      },
      {
        heading: "L'état du logement",
        paragraphs: [
          "Un logement entretenu régulièrement demande moins de temps qu'un logement qui n'a pas été nettoyé depuis longtemps. Calcaire incrusté, graisse ancienne, résidus de travaux : ces situations relèvent plutôt d'un nettoyage en profondeur que d'un ménage d'entretien.",
        ],
      },
      {
        heading: "La fréquence de passage",
        paragraphs: [
          "Un ménage récurrent (hebdomadaire ou bimensuel) est généralement plus efficace qu'un grand nettoyage occasionnel : l'équipe connaît le logement et le travail s'accumule moins. La fréquence influence donc le temps de passage prévu et la manière de construire le devis.",
        ],
      },
      {
        heading: "L'accès et la logistique",
        paragraphs: [
          "À Paris, l'accès fait partie du travail : étages sans ascenseur, stationnement difficile, code d'accès, gardien. Préciser ces points dès la demande permet d'obtenir un devis réaliste.",
        ],
      },
      {
        heading: "Les prestations incluses",
        paragraphs: ["Certaines tâches se chiffrent à part ou doivent être demandées explicitement :"],
        list: [
          "Vitres (intérieures, extérieures, accessibilité)",
          "Intérieur du four, du réfrigérateur ou des placards",
          "Repassage et gestion du linge",
          "Fourniture des produits et consommables",
        ],
      },
      {
        heading: "Le délai et l'urgence",
        paragraphs: [
          "Une demande pour le lendemain ou en dehors des horaires habituels peut modifier le devis. À l'inverse, prévenir à l'avance facilite la planification et le choix d'un créneau.",
        ],
      },
      {
        heading: "Comment comparer des devis",
        paragraphs: [
          "Pour comparer deux propositions, vérifiez qu'elles décrivent les mêmes pièces, la même durée ou le même périmètre, et précisent les produits et le matériel. Un prix très bas peut cacher un périmètre réduit. Un devis clair détaille ce qui est inclus et ce qui ne l'est pas.",
        ],
      },
    ],
    cta: { label: "Demander un devis gratuit", href: "/devis" },
  },
  {
    slug: "externaliser-menage-airbnb",
    title: "Faut-il confier le ménage de son Airbnb à une entreprise ?",
    description:
      "Faire le ménage soi-même, passer par un indépendant ou une entreprise : avantages, limites et critères pour choisir le bon prestataire pour votre location courte durée.",
    date: "2026-12-14",
    category: "Airbnb",
    readingMinutes: 5,
    intro:
      "Quand on loue un logement à Paris, la question arrive vite : continuer à faire le ménage soi-même, trouver une personne de confiance ou confier l'ensemble à une entreprise ? Voici les points à peser avant de décider.",
    sections: [
      {
        heading: "Option 1 : faire le ménage soi-même",
        paragraphs: [
          "C'est la solution la moins chère en apparence, et elle convient quand on habite à proximité et que le nombre de séjours reste faible. Mais il faut compter le temps de déplacement, le ménage, le linge, le contrôle, et rester disponible à des horaires imposés par les départs et les arrivées.",
        ],
      },
      {
        heading: "Option 2 : une personne indépendante",
        paragraphs: [
          "Un indépendant de confiance peut très bien fonctionner. La difficulté principale est la continuité : maladie, congés, indisponibilité en haute saison. Il faut alors une solution de remplacement, sinon le calendrier de réservations est en danger.",
        ],
      },
      {
        heading: "Option 3 : une entreprise de nettoyage",
        paragraphs: [
          "Une entreprise apporte une équipe, un planning et une continuité de service. Elle peut absorber les pics de saison, gérer plusieurs logements et assurer un contrôle qualité. En contrepartie, le tarif est plus élevé que pour une personne seule : on paie aussi l'organisation et la fiabilité.",
        ],
      },
      {
        heading: "Les critères pour choisir",
        paragraphs: ["Quelle que soit l'option, quelques questions permettent de trancher :"],
        list: [
          "Que se passe-t-il si la personne ou l'équipe habituelle est absente ?",
          "Le prestataire vérifie-t-il le logement avant le ménage et signale-t-il les anomalies ?",
          "Le linge et les consommables sont-ils inclus ou en option ?",
          "Existe-t-il un interlocuteur unique joignable rapidement ?",
          "Le prestataire est-il déclaré et assuré ?",
        ],
      },
      {
        heading: "Ce que l'externalisation change au quotidien",
        paragraphs: [
          "En confiant le ménage, vous retrouvez du temps pour ce qui rapporte davantage : optimiser votre annonce, ajuster vos prix, répondre aux voyageurs. Le niveau de propreté devient plus régulier, et c'est ce qui sécurise vos avis dans la durée.",
        ],
      },
    ],
    cta: { label: "Découvrir notre ménage Airbnb", href: "/menage-airbnb-paris" },
  },
  {
    slug: "frequence-nettoyage-bureaux",
    title: "À quelle fréquence nettoyer des bureaux ? Guide par zone",
    description:
      "Sanitaires, cuisine, postes de travail, salles de réunion, vitres : quelle fréquence de nettoyage prévoir pour chaque zone de vos bureaux.",
    date: "2026-12-14",
    category: "Bureaux",
    readingMinutes: 4,
    intro:
      "Il n'existe pas de fréquence unique pour tous les bureaux : tout dépend du nombre de personnes présentes, de l'usage des lieux et de l'image que vous voulez donner. Voici un repère zone par zone pour définir un rythme réaliste.",
    sections: [
      {
        heading: "Les zones qui demandent un passage fréquent",
        paragraphs: [
          "Les sanitaires et la cuisine ou l'espace de pause sont les zones les plus sensibles : hygiène, odeurs et confort au quotidien. Elles sont généralement traitées à chaque passage et, dans les locaux très fréquentés, tous les jours.",
        ],
      },
      {
        heading: "Les postes de travail et open spaces",
        paragraphs: [
          "Le dépoussiérage des surfaces, le vidage des corbeilles et l'aspiration des sols peuvent se faire une à plusieurs fois par semaine selon l'affluence. Les surfaces de contact (poignées, claviers partagés, interrupteurs) méritent une attention régulière.",
        ],
      },
      {
        heading: "Les salles de réunion et l'accueil",
        paragraphs: [
          "Ces espaces reçoivent vos clients et vos partenaires. Une remise en ordre et un nettoyage avant les rendez-vous importants, ou à chaque passage dans les locaux très utilisés, évitent une mauvaise première impression.",
        ],
      },
      {
        heading: "Les vitres et les prestations ponctuelles",
        paragraphs: [
          "Les vitres, les sols nécessitant un traitement particulier ou le dégraissage approfondi se planifient plutôt par cycles (mensuel, trimestriel) en complément de l'entretien régulier.",
        ],
        list: [
          "Quotidien ou plusieurs fois par semaine : sanitaires, cuisine, corbeilles",
          "Hebdomadaire : postes de travail, sols, salles de réunion",
          "Périodique : vitres, moquettes, dégraissage approfondi",
        ],
      },
      {
        heading: "Comment définir le bon rythme",
        paragraphs: [
          "Commencez par un rythme prudent, puis ajustez après quelques semaines selon vos retours. Un prestataire sérieux vous aide à calibrer la fréquence plutôt qu'à vous vendre un maximum de passages.",
        ],
      },
    ],
    cta: { label: "Voir notre nettoyage de bureaux", href: "/nettoyage-bureaux-paris" },
  },
  {
    slug: "nettoyage-fin-de-chantier-etapes",
    title: "Nettoyage de fin de chantier : les étapes pour livrer un logement propre",
    description:
      "Poussières, résidus de plâtre et de peinture, vitres, sols : les étapes d'un nettoyage de fin de chantier réussi avant remise des clés ou emménagement.",
    date: "2026-12-14",
    category: "Chantier",
    readingMinutes: 4,
    intro:
      "Après des travaux, le logement semble terminé mais reste couvert de poussière fine, de traces et de résidus. Le nettoyage de fin de chantier est l'étape qui transforme un chantier achevé en espace prêt à être habité ou présenté.",
    sections: [
      {
        heading: "Quand intervenir",
        paragraphs: [
          "Le nettoyage de fin de chantier se place après le départ de tous les corps de métier et avant l'emménagement, la remise des clés ou les visites. Intervenir trop tôt oblige à recommencer dès qu'un artisan repasse.",
        ],
      },
      {
        heading: "Étape 1 : retirer les gros résidus",
        paragraphs: [
          "On commence par enlever les débris, emballages, adhésifs de protection et résidus visibles, pour dégager les surfaces avant le nettoyage proprement dit.",
        ],
      },
      {
        heading: "Étape 2 : dépoussiérer de haut en bas",
        paragraphs: [
          "La poussière de chantier est très fine. On la traite du haut vers le bas : plafonds et luminaires, murs et plinthes, puis mobilier et menuiseries, avant de nettoyer les sols.",
        ],
      },
      {
        heading: "Étape 3 : traiter les traces et résidus",
        paragraphs: ["Chaque matériau demande un produit adapté pour ne pas l'abîmer :"],
        list: [
          "Éclaboussures de peinture et de colle sur vitres et sols",
          "Résidus de plâtre, joints et silicone",
          "Traces sur carrelage, parquet, faïence et sanitaires",
        ],
      },
      {
        heading: "Étape 4 : vitres, menuiseries et sanitaires",
        paragraphs: [
          "Les vitres, rebords, huisseries et appareils sanitaires sont nettoyés et contrôlés. C'est souvent à ce stade que le logement retrouve son éclat.",
        ],
      },
      {
        heading: "Étape 5 : sols et contrôle final",
        paragraphs: [
          "Aspiration puis lavage des sols selon leur nature, et contrôle final pièce par pièce. L'objectif est de livrer un espace propre, sans poussière résiduelle, prêt à l'usage.",
        ],
      },
    ],
    cta: { label: "Demander un devis fin de chantier", href: "/devis" },
  },
  {
    slug: "proprete-avis-airbnb",
    title: "Avis Airbnb : comment la propreté influence vos notes (et comment la sécuriser)",
    description:
      "La propreté pèse sur les avis des voyageurs. Comprenez ce que les voyageurs remarquent et comment garantir un niveau constant à chaque rotation.",
    date: "2026-12-14",
    category: "Airbnb",
    readingMinutes: 4,
    intro:
      "Parmi les notes détaillées laissées par les voyageurs, la propreté est l'un des critères les plus sensibles. Un seul séjour mal évalué sur ce point peut peser sur l'image de votre annonce. Voici comment l'anticiper.",
    sections: [
      {
        heading: "Ce que les voyageurs remarquent en premier",
        paragraphs: [
          "Les voyageurs arrivent souvent fatigués et jugent un logement en quelques minutes. Ce sont les détails visibles qui les marquent : salle de bain, cuisine, literie, odeur à l'entrée.",
        ],
        list: [
          "Cheveux, traces de calcaire ou joints noircis dans la douche",
          "Poussière sur les surfaces et sous les meubles",
          "Odeur de renfermé ou de produit trop présent",
          "Frigo, micro-ondes ou placards mal nettoyés",
        ],
      },
      {
        heading: "Pourquoi la constance compte plus que l'exception",
        paragraphs: [
          "Un logement parfaitement propre une fois sur deux ne suffit pas. Les avis s'additionnent : c'est la régularité du niveau de propreté qui construit une bonne note sur la durée.",
        ],
      },
      {
        heading: "Les habitudes qui sécurisent la propreté",
        paragraphs: ["Quelques pratiques simples font la différence :"],
        list: [
          "Utiliser une checklist identique à chaque rotation",
          "Contrôler le logement avant et après le ménage",
          "Prévoir un créneau tampon entre ménage et arrivée",
          "Garder une solution de remplacement en cas d'absence",
          "Lire les avis pour repérer et corriger les points récurrents",
        ],
      },
      {
        heading: "Réagir quand un avis évoque la propreté",
        paragraphs: [
          "Répondez avec calme et précision, sans polémique. Remerciez le voyageur, expliquez ce que vous avez ajusté et montrez que le point a été traité. Une réponse professionnelle rassure aussi les futurs voyageurs.",
        ],
      },
    ],
    cta: { label: "Confier le ménage de mon logement", href: "/menage-airbnb-paris" },
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
