import {
  SERVICE_BUREAUX_IMAGE,
  TURNOVER_MENAGE_IMAGE,
} from "@/lib/images";
import type { PriceGroup } from "@/lib/pricing";

export type Landing = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  defaultService: string;
  serviceName: string;
  priceGroup: PriceGroup["id"];
  image: string;
  imageAlt: string;
  problem: { title: string; text: string[] };
  included: { title: string; items: string[] };
  stepsTitle: string;
  steps: { title: string; text: string }[];
  audiences: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
};

export const airbnbLanding: Landing = {
  path: "/menage-airbnb-paris",
  metaTitle: "Ménage Airbnb à Paris : rotations entre séjours",
  metaDescription:
    "Ménage Airbnb et Booking à Paris et proche couronne : vérification après départ, ménage complet, linge et suivi des dégradations. Devis gratuit sous 24 h ouvrées.",
  eyebrow: "Location courte durée",
  h1: "Ménage Airbnb à Paris : votre logement prêt avant chaque arrivée",
  lead:
    "Hôte, propriétaire ou conciergerie : nous préparons vos logements entre chaque séjour, avec vérification, ménage complet et suivi, pour que chaque voyageur trouve un intérieur impeccable.",
  defaultService: "Airbnb / Rotation",
  serviceName: "Ménage Airbnb et rotations en location courte durée",
  priceGroup: "airbnb",
  image: TURNOVER_MENAGE_IMAGE,
  imageAlt: "Ménage entre deux séjours dans un appartement Airbnb à Paris",
  problem: {
    title: "Un avis « propreté » décevant coûte cher",
    text: [
      "Sur Airbnb et Booking, la propreté fait partie des notes détaillées que les voyageurs attribuent à chaque séjour. Un cheveu dans la douche, une odeur de renfermé ou une cuisine mal dégraissée suffisent à faire baisser une note, et donc la visibilité de l'annonce.",
      "À Paris, le créneau entre un départ le matin et une arrivée l'après-midi est court. Déléguer le ménage à une équipe organisée, qui connaît les standards des plateformes, permet de garder un niveau constant sans bloquer vos journées.",
    ],
  },
  included: {
    title: "Ce que comprend une rotation Atria",
    items: [
      "Vérification du logement après le départ des voyageurs",
      "Ménage complet : cuisine, sanitaires, sols, surfaces et vitres intérieures",
      "Changement de linge et lits refaits (linge et consommables en option)",
      "Signalement rapide des anomalies, objets oubliés ou dégradations",
      "Dossier et démarches auprès des plateformes en cas de dégradation",
      "Logement contrôlé et prêt pour l'arrivée suivante",
    ],
  },
  stepsTitle: "Comment se passe une rotation",
  steps: [
    {
      title: "Départ des voyageurs",
      text: "Nous convenons avec vous des horaires de check-out et d'accès au logement (boîte à clés, digicode ou remise en main propre).",
    },
    {
      title: "Vérification",
      text: "Avant le ménage, nous contrôlons l'état du logement et le matériel, et nous vous signalons toute anomalie.",
    },
    {
      title: "Ménage et linge",
      text: "Nettoyage complet selon une liste de contrôle, remplacement du linge et mise en place des consommables convenus.",
    },
    {
      title: "Contrôle final",
      text: "Chaque pièce est revue avant de quitter le logement, pour qu'il soit prêt à accueillir les prochains voyageurs.",
    },
  ],
  audiences: [
    {
      title: "Hôtes et propriétaires",
      text: "Vous louez un ou plusieurs logements et vous voulez un ménage régulier, sans devoir vous déplacer à chaque départ.",
    },
    {
      title: "Conciergeries",
      text: "Vous gérez des logements pour le compte de propriétaires : une équipe fiable, un interlocuteur unique et un planning coordonné.",
    },
    {
      title: "Agences immobilières",
      text: "Vous proposez des biens meublés ou des locations de moyenne durée et vous cherchez un prestataire pour les états de propreté entre deux locataires.",
    },
  ],
  faq: [
    {
      question: "Faites-vous le ménage entre chaque séjour Airbnb à Paris ?",
      answer:
        "Oui. Nous intervenons à chaque rotation : vérification après départ, ménage complet, linge selon votre option et contrôle final avant l'arrivée suivante.",
    },
    {
      question: "Pouvez-vous gérer le linge et les consommables ?",
      answer:
        "Oui, en option. Nous pouvons changer le linge de lit et de bain et réapprovisionner les consommables convenus. Précisez-le dans votre demande pour qu'il soit intégré au devis.",
    },
    {
      question: "Que se passe-t-il en cas de dégradation constatée ?",
      answer:
        "Nous vous le signalons rapidement après notre passage et nous vous aidons à constituer le dossier à adresser à la plateforme concernée.",
    },
    {
      question: "Dans quels quartiers intervenez-vous ?",
      answer:
        "Dans tous les arrondissements de Paris et dans les communes proches des Hauts-de-Seine, de la Seine-Saint-Denis et du Val-de-Marne. Consultez la liste de nos zones d'intervention ou appelez-nous pour vérifier votre adresse.",
    },
    {
      question: "Comment obtenir un devis pour mon logement ?",
      answer:
        "Remplissez le formulaire en précisant le type de logement, l'adresse et la fréquence de vos locations. Nous vous répondons sous 24 h ouvrées avec un devis clair et sans engagement.",
    },
  ],
};

export const bureauxLanding: Landing = {
  path: "/nettoyage-bureaux-paris",
  metaTitle: "Nettoyage de bureaux à Paris : entretien régulier",
  metaDescription:
    "Nettoyage de bureaux à Paris et proche couronne : open spaces, salles de réunion, sanitaires et cuisines. Horaires flexibles, équipe dédiée, devis gratuit sous 24 h ouvrées.",
  eyebrow: "Bureaux et professionnels",
  h1: "Nettoyage de bureaux à Paris : des locaux propres, sans y penser",
  lead:
    "Entretien régulier de bureaux, cabinets et plateaux professionnels : une équipe stable, des horaires adaptés à votre activité et un interlocuteur dédié.",
  defaultService: "Nettoyage de bureaux",
  serviceName: "Nettoyage et entretien de bureaux",
  priceGroup: "bureaux",
  image: SERVICE_BUREAUX_IMAGE,
  imageAlt: "Nettoyage de bureaux à Paris par une équipe Atria Solutions",
  problem: {
    title: "Des locaux propres, c'est une image et un confort",
    text: [
      "Vos collaborateurs y passent leurs journées et vos clients y forment leur première impression. Une cuisine mal entretenue, des sanitaires négligés ou des postes poussiéreux se remarquent tout de suite.",
      "Un entretien régulier, réalisé en dehors des heures d'activité et avec une équipe qui connaît vos locaux, vous évite de gérer ces sujets au quotidien.",
    ],
  },
  included: {
    title: "Ce que couvre l'entretien de vos bureaux",
    items: [
      "Postes de travail et open spaces : dépoussiérage, surfaces et sols",
      "Salles de réunion remises en ordre et nettoyées",
      "Sanitaires désinfectés et réapprovisionnés selon vos consignes",
      "Cuisines et espaces de pause dégraissés",
      "Vitres intérieures et zones d'accueil",
      "Horaires flexibles : tôt le matin, soirée ou week-end selon votre besoin",
    ],
  },
  stepsTitle: "Comment démarre un contrat d'entretien",
  steps: [
    {
      title: "Échange sur vos locaux",
      text: "Vous nous décrivez la surface, le nombre de postes, les zones à traiter et les horaires possibles.",
    },
    {
      title: "Devis clair",
      text: "Selon la taille de vos locaux, nous proposons un échange puis, si nécessaire, une visite sur place pour chiffrer au plus juste.",
    },
    {
      title: "Planning et équipe dédiée",
      text: "Nous fixons un rythme de passage (quotidien, hebdomadaire ou à la demande) et un interlocuteur unique.",
    },
    {
      title: "Suivi et ajustements",
      text: "Nous contrôlons le résultat et nous ajustons le périmètre ou la fréquence selon vos retours.",
    },
  ],
  audiences: [
    {
      title: "PME et startups",
      text: "Un entretien simple et régulier pour des plateaux de taille moyenne, sans immobiliser votre office manager.",
    },
    {
      title: "Cabinets et professions libérales",
      text: "Discrétion, ponctualité et respect de la confidentialité dans des locaux recevant du public.",
    },
    {
      title: "Agences immobilières et commerces",
      text: "Des espaces d'accueil toujours soignés, entretenus avant l'ouverture ou après la fermeture.",
    },
  ],
  faq: [
    {
      question: "À quelle fréquence faut-il nettoyer des bureaux ?",
      answer:
        "Cela dépend du nombre de personnes et de l'usage. En règle générale, les sanitaires et la cuisine demandent un passage fréquent, tandis que certaines zones se traitent une ou deux fois par semaine. Nous définissons le rythme avec vous lors du devis.",
    },
    {
      question: "Pouvez-vous intervenir en dehors des heures de bureau ?",
      answer:
        "Oui. Nous intervenons en début de matinée, en soirée ou le week-end selon votre activité, pour ne pas perturber vos équipes.",
    },
    {
      question: "Aurons-nous toujours la même équipe ?",
      answer:
        "Nous privilégions une équipe habituée à vos locaux et un interlocuteur dédié, pour un résultat constant et une communication simple.",
    },
    {
      question: "Comment est calculé le prix du nettoyage de bureaux ?",
      answer:
        "Selon la surface, le nombre de zones à traiter (sanitaires, cuisine, salles de réunion), la fréquence et les horaires. Demandez un devis gratuit : nous vous répondons sous 24 h ouvrées.",
    },
    {
      question: "Intervenez-vous après des travaux ou avant un emménagement ?",
      answer:
        "Oui, nous proposons aussi le nettoyage de fin de chantier et la remise en état de locaux avant installation ou ouverture.",
    },
  ],
};
