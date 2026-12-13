/**
 * Zones d'intervention détaillées : une page dédiée par arrondissement / commune.
 * Chaque entrée a un contenu propre (pas de texte copié-collé) pour le SEO local.
 */

export type Location = {
  slug: string;
  name: string;
  kind: "arrondissement" | "commune";
  postalCode: string;
  /** Libellé complet pour les titres, ex. « Paris 8e arrondissement » */
  fullName: string;
  /** Phrase d'accroche sous le titre */
  tagline: string;
  intro: string;
  housing: string;
  highlights: string[];
  nearby: string[];
};

export const locations: Location[] = [
  {
    slug: "paris-1er",
    name: "Paris 1er",
    kind: "arrondissement",
    postalCode: "75001",
    fullName: "Paris 1er arrondissement",
    tagline: "Du Louvre aux Halles, des logements et des locaux toujours prêts à accueillir.",
    intro:
      "Entre les Tuileries, le Palais-Royal et le quartier des Halles, le 1er arrondissement réunit appartements anciens, studios très demandés des voyageurs et petits locaux professionnels. Atria Solutions intervient ici pour le ménage régulier, la remise en état avant location et les rotations entre deux séjours.",
    housing:
      "Beaucoup d'immeubles anciens, des escaliers étroits, parfois sans ascenseur : nous organisons chaque passage en conséquence (matériel adapté, créneaux ajustés aux accès et aux gardiens) pour que le logement soit prêt à l'heure, même quand l'accès demande de l'anticipation.",
    highlights: [
      "Studios et deux-pièces en location courte durée, avec rotations entre voyageurs",
      "Appartements de caractère : parquets, moulures et boiseries respectés",
      "Boutiques, galeries et petits bureaux à entretenir en dehors des heures d'ouverture",
    ],
    nearby: ["paris-2e", "paris-4e", "paris-8e"],
  },
  {
    slug: "paris-2e",
    name: "Paris 2e",
    kind: "arrondissement",
    postalCode: "75002",
    fullName: "Paris 2e arrondissement",
    tagline: "Notre quartier : le Sentier, la Bourse et les passages couverts.",
    intro:
      "Atria Solutions est installée dans le 2e arrondissement, rue de la Paix. Nous connaissons le quartier du Sentier, de la Bourse et de Bonne-Nouvelle : un secteur dense où cohabitent bureaux de jeunes entreprises, petits appartements et logements loués à des voyageurs.",
    housing:
      "Les surfaces sont souvent compactes et les immeubles anciens. Cela demande un nettoyage précis plutôt qu'un passage rapide : cuisines dégraissées, sanitaires désinfectés, vitres et sols traités avec les bons produits selon les matériaux.",
    highlights: [
      "Bureaux de startups et d'agences, entretien en début ou fin de journée",
      "Petits appartements et studios, ménage ponctuel ou récurrent",
      "Réactivité de proximité pour les demandes urgentes",
    ],
    nearby: ["paris-1er", "paris-9e", "paris-4e"],
  },
  {
    slug: "paris-4e",
    name: "Paris 4e",
    kind: "arrondissement",
    postalCode: "75004",
    fullName: "Paris 4e arrondissement (Le Marais)",
    tagline: "Le Marais et l'île Saint-Louis : des logements de charme à garder impeccables.",
    intro:
      "Le Marais et l'île Saint-Louis comptent parmi les adresses les plus recherchées par les voyageurs. Les propriétaires qui y louent leur appartement veulent un logement irréprochable à chaque arrivée : c'est exactement ce que nous préparons, de la vérification après départ au ménage complet.",
    housing:
      "Poutres, vieux parquets, petites cuisines ouvertes : ces logements demandent de la délicatesse. Nous adaptons les produits et les gestes à chaque surface et nous signalons rapidement toute anomalie constatée après le départ des voyageurs.",
    highlights: [
      "Rotations Airbnb et Booking pour appartements de charme",
      "Remise en état avant mise en location ou après un long séjour",
      "Entretien d'appartements de résidents au rythme hebdomadaire ou bimensuel",
    ],
    nearby: ["paris-1er", "paris-11e", "paris-2e"],
  },
  {
    slug: "paris-7e",
    name: "Paris 7e",
    kind: "arrondissement",
    postalCode: "75007",
    fullName: "Paris 7e arrondissement",
    tagline: "Invalides, Tour Eiffel, rue du Bac : un service discret pour de beaux intérieurs.",
    intro:
      "Entre les Invalides, le Champ-de-Mars et Saint-Germain-des-Prés, le 7e arrondissement abrite de grands appartements, des hôtels particuliers et de nombreux cabinets. La discrétion y est essentielle : une équipe stable, ponctuelle, qui respecte votre intérieur et vos habitudes.",
    housing:
      "Grandes surfaces, hauteurs sous plafond, vitres, parquets et boiseries : nous prévoyons le temps et le matériel nécessaires pour un résultat soigné pièce après pièce. Un interlocuteur dédié coordonne les passages et les consignes d'accès.",
    highlights: [
      "Ménage régulier d'appartements et d'hôtels particuliers",
      "Nettoyage en profondeur avant une réception ou un emménagement",
      "Entretien discret de cabinets et de petits bureaux",
    ],
    nearby: ["paris-15e", "paris-16e", "paris-8e"],
  },
  {
    slug: "paris-8e",
    name: "Paris 8e",
    kind: "arrondissement",
    postalCode: "75008",
    fullName: "Paris 8e arrondissement",
    tagline: "Champs-Élysées, Madeleine, Monceau : bureaux et appartements de standing.",
    intro:
      "Le 8e arrondissement concentre sièges d'entreprises, cabinets, hôtels et appartements haussmanniens. Que vous soyez office manager, propriétaire ou gestionnaire d'un bien loué, Atria Solutions propose un entretien soigné, avec un planning calé sur vos horaires.",
    housing:
      "Pour les bureaux, nous intervenons tôt le matin ou en soirée afin de ne pas perturber l'activité. Pour les appartements, nous traitons les surfaces nobles (marbre, parquet, miroirs, vitres) avec attention et nous vérifions chaque détail avant de vous rendre les lieux.",
    highlights: [
      "Entretien régulier de bureaux et de salles de réunion",
      "Appartements de standing, ménage hebdomadaire ou ponctuel",
      "Préparation de logements meublés entre deux locataires ou voyageurs",
    ],
    nearby: ["paris-9e", "paris-17e", "paris-16e"],
  },
  {
    slug: "paris-9e",
    name: "Paris 9e",
    kind: "arrondissement",
    postalCode: "75009",
    fullName: "Paris 9e arrondissement",
    tagline: "Opéra, Saint-Georges, Pigalle : un quartier vivant, des logements très sollicités.",
    intro:
      "Du quartier Opéra aux Grands Boulevards, en passant par Saint-Georges et le sud de Pigalle, le 9e arrondissement mélange bureaux, commerces et nombreux appartements loués à la semaine ou au mois. Un quartier où la propreté fait la différence aux yeux des voyageurs comme des locataires.",
    housing:
      "Beaucoup de studios et de deux-pièces, des immeubles haussmanniens avec cours intérieures : nous organisons des passages courts et efficaces pour les rotations, et des interventions plus approfondies pour les remises en état.",
    highlights: [
      "Rotations pour studios et appartements en location courte durée",
      "Bureaux et ateliers créatifs, entretien régulier",
      "Ménage en profondeur avant l'arrivée d'un nouveau locataire",
    ],
    nearby: ["paris-2e", "paris-8e", "paris-17e"],
  },
  {
    slug: "paris-11e",
    name: "Paris 11e",
    kind: "arrondissement",
    postalCode: "75011",
    fullName: "Paris 11e arrondissement",
    tagline: "Bastille, Oberkampf, Voltaire : des logements dynamiques, un ménage fiable.",
    intro:
      "Le 11e est un arrondissement jeune et très habité : beaucoup d'appartements en location, de studios pour voyageurs, d'ateliers et de petits bureaux. Les propriétaires y attendent un ménage fiable et des rotations ponctuelles, même sur des plannings serrés.",
    housing:
      "Immeubles anciens, cours intérieures, appartements traversants ou sous les toits : chaque configuration est différente. Nous fixons le périmètre avec vous (surface, nombre de pièces, linge, consommables) pour proposer un devis clair et un passage régulier.",
    highlights: [
      "Rotations pour propriétaires et conciergeries multi-logements",
      "Ménage récurrent pour appartements occupés",
      "Entretien d'ateliers, d'agences et de petits plateaux de bureaux",
    ],
    nearby: ["paris-4e", "paris-2e", "montreuil"],
  },
  {
    slug: "paris-15e",
    name: "Paris 15e",
    kind: "arrondissement",
    postalCode: "75015",
    fullName: "Paris 15e arrondissement",
    tagline: "Le plus peuplé de Paris : appartements familiaux, résidences et bureaux.",
    intro:
      "Le 15e arrondissement est le plus peuplé de la capitale. Quartiers résidentiels, résidences récentes près de Beaugrenelle, secteur de Vaugirard et de Montparnasse : la demande de ménage régulier y est forte, aussi bien chez les familles que chez les propriétaires d'appartements meublés.",
    housing:
      "Entre grandes résidences et immeubles plus anciens, les besoins varient : entretien hebdomadaire d'un trois-pièces, grand ménage avant déménagement ou remise en état après travaux. Nous planifions des créneaux réguliers avec une équipe habituée à votre logement.",
    highlights: [
      "Ménage récurrent d'appartements familiaux",
      "Nettoyage de fin de chantier après rénovation",
      "Appartements meublés et location de moyenne ou courte durée",
    ],
    nearby: ["paris-7e", "paris-16e", "issy-les-moulineaux"],
  },
  {
    slug: "paris-16e",
    name: "Paris 16e",
    kind: "arrondissement",
    postalCode: "75016",
    fullName: "Paris 16e arrondissement",
    tagline: "Passy, Auteuil, Trocadéro : de grands intérieurs entretenus avec exigence.",
    intro:
      "Le 16e arrondissement est un secteur résidentiel où les appartements sont souvent grands et les attentes élevées. Atria Solutions y assure l'entretien régulier de logements familiaux et la préparation de biens destinés à la location ou à la vente.",
    housing:
      "Grandes pièces, vitres généreuses, parquets et salles de bains soignées : un nettoyage méthodique, avec un contrôle final de chaque pièce, est indispensable. Une équipe dédiée vous évite de réexpliquer vos consignes à chaque passage.",
    highlights: [
      "Entretien hebdomadaire ou bimensuel de grands appartements",
      "Remise en état avant mise en vente ou location",
      "Nettoyage de logements après travaux",
    ],
    nearby: ["paris-17e", "neuilly-sur-seine", "boulogne-billancourt"],
  },
  {
    slug: "paris-17e",
    name: "Paris 17e",
    kind: "arrondissement",
    postalCode: "75017",
    fullName: "Paris 17e arrondissement",
    tagline: "Batignolles, Ternes, Monceau : appartements, bureaux et locations meublées.",
    intro:
      "Du quartier des Ternes aux Batignolles, le 17e arrondissement associe immeubles haussmanniens, programmes plus récents et bureaux autour de la porte Maillot. Les besoins sont variés : ménage régulier, rotations Airbnb, entretien de plateaux professionnels.",
    housing:
      "Nous nous adaptons à chaque type de bien, de l'appartement ancien au logement neuf aux grandes baies vitrées. Pour les bureaux, nous prévoyons un passage régulier avec un planning stable ; pour les logements en location, un passage rapide entre deux séjours.",
    highlights: [
      "Rotations pour propriétaires et agences de location",
      "Entretien de bureaux et de cabinets",
      "Ménage récurrent de logements occupés",
    ],
    nearby: ["paris-8e", "paris-16e", "levallois-perret"],
  },
  {
    slug: "boulogne-billancourt",
    name: "Boulogne-Billancourt",
    kind: "commune",
    postalCode: "92100",
    fullName: "Boulogne-Billancourt (Hauts-de-Seine)",
    tagline: "Juste à côté du 16e : appartements, maisons et nombreux bureaux.",
    intro:
      "Boulogne-Billancourt, voisine immédiate du 16e arrondissement, est l'une des plus grandes communes des Hauts-de-Seine. On y trouve des quartiers résidentiels, des immeubles récents, des maisons et de nombreux bureaux d'entreprises. Atria Solutions s'y déplace pour vos besoins de ménage régulier et ponctuel.",
    housing:
      "Appartements familiaux, logements récents avec balcons, maisons avec jardin : nous adaptons le temps d'intervention à la surface et au niveau d'entretien souhaité. Pour les entreprises, un entretien régulier de plateaux et de salles de réunion avec des horaires adaptés.",
    highlights: [
      "Ménage régulier d'appartements et de maisons",
      "Entretien de bureaux et de plateaux d'entreprises",
      "Remise en état de logements avant location ou après travaux",
    ],
    nearby: ["paris-16e", "issy-les-moulineaux", "neuilly-sur-seine"],
  },
  {
    slug: "neuilly-sur-seine",
    name: "Neuilly-sur-Seine",
    kind: "commune",
    postalCode: "92200",
    fullName: "Neuilly-sur-Seine (Hauts-de-Seine)",
    tagline: "Aux portes de Paris : grands appartements, hôtels particuliers et résidences.",
    intro:
      "Neuilly-sur-Seine prolonge les 16e et 17e arrondissements, le long du bois de Boulogne. Les logements y sont souvent spacieux et soignés. Nous y proposons un ménage régulier, un nettoyage approfondi ou la préparation de biens meublés destinés à la location.",
    housing:
      "Grands appartements, résidences avec gardien, hôtels particuliers : les consignes d'accès et la discrétion comptent autant que le résultat. Une équipe dédiée connaît votre intérieur et travaille avec le même niveau de soin à chaque passage.",
    highlights: [
      "Ménage hebdomadaire de grands appartements et d'hôtels particuliers",
      "Nettoyage en profondeur avant un emménagement ou une réception",
      "Rotations pour logements meublés loués à des voyageurs ou à des expatriés",
    ],
    nearby: ["paris-16e", "paris-17e", "levallois-perret"],
  },
  {
    slug: "levallois-perret",
    name: "Levallois-Perret",
    kind: "commune",
    postalCode: "92300",
    fullName: "Levallois-Perret (Hauts-de-Seine)",
    tagline: "Quartier dense, bureaux et logements : un ménage organisé et ponctuel.",
    intro:
      "Levallois-Perret est une commune très dense, collée au 17e arrondissement. Elle réunit des immeubles résidentiels, des commerces et de nombreux locaux d'entreprise. Atria Solutions y intervient pour l'entretien de logements, de bureaux et pour les remises en état.",
    housing:
      "Beaucoup d'appartements de taille moyenne et de bureaux compacts : des passages courts, réguliers, programmés à l'avance fonctionnent très bien. Nous convenons avec vous d'un planning clair, avec un interlocuteur unique.",
    highlights: [
      "Ménage régulier d'appartements et de studios",
      "Entretien de bureaux, agences et cabinets",
      "Nettoyage de fin de chantier pour logements et locaux rénovés",
    ],
    nearby: ["paris-17e", "neuilly-sur-seine", "boulogne-billancourt"],
  },
  {
    slug: "issy-les-moulineaux",
    name: "Issy-les-Moulineaux",
    kind: "commune",
    postalCode: "92130",
    fullName: "Issy-les-Moulineaux (Hauts-de-Seine)",
    tagline: "Au sud-ouest de Paris : bureaux, résidences récentes et logements familiaux.",
    intro:
      "Issy-les-Moulineaux, limitrophe du 15e arrondissement, accueille de nombreuses entreprises et des quartiers résidentiels récents. Atria Solutions s'y déplace pour le ménage de logements, l'entretien de bureaux et le nettoyage après travaux.",
    housing:
      "Appartements dans des résidences récentes, maisons plus anciennes, plateaux de bureaux : le matériel, les produits et la durée d'intervention s'adaptent à chaque lieu. Les prestations régulières sont planifiées pour que votre espace reste agréable sans que vous ayez à y penser.",
    highlights: [
      "Entretien régulier de bureaux d'entreprises",
      "Ménage d'appartements en résidence et de maisons",
      "Nettoyage de fin de chantier avant livraison ou emménagement",
    ],
    nearby: ["paris-15e", "boulogne-billancourt", "paris-7e"],
  },
  {
    slug: "vincennes",
    name: "Vincennes",
    kind: "commune",
    postalCode: "94300",
    fullName: "Vincennes (Val-de-Marne)",
    tagline: "À l'est de Paris : appartements familiaux, maisons et petits commerces.",
    intro:
      "Vincennes, à l'est de Paris, est appréciée pour son cadre résidentiel proche du bois et du château. On y trouve des appartements familiaux, des maisons avec jardin et des commerces de proximité. Nous y assurons un ménage régulier, des grands nettoyages et des rotations pour locations meublées.",
    housing:
      "Immeubles anciens, petits collectifs, maisons : nous convenons d'un périmètre précis avec vous (pièces, vitres, cuisine, sanitaires) afin que chaque passage réponde exactement à vos attentes, sans mauvaise surprise sur le devis.",
    highlights: [
      "Ménage hebdomadaire ou bimensuel pour familles et actifs",
      "Grand ménage avant déménagement ou remise des clés",
      "Entretien de petits commerces et de cabinets",
    ],
    nearby: ["montreuil", "paris-11e", "paris-4e"],
  },
  {
    slug: "montreuil",
    name: "Montreuil",
    kind: "commune",
    postalCode: "93100",
    fullName: "Montreuil (Seine-Saint-Denis)",
    tagline: "Lofts, ateliers et appartements : un ménage adapté à des lieux très variés.",
    intro:
      "Montreuil, à l'est de Paris, est connue pour ses anciens ateliers transformés en lofts, ses immeubles récents et ses quartiers résidentiels. Des lieux très différents, que nous entretenons avec la même exigence : ménage régulier, nettoyage en profondeur ou fin de chantier.",
    housing:
      "Grands volumes, verrières, sols bruts ou béton ciré : chaque surface demande ses propres produits et gestes. Nous prenons le temps d'évaluer votre lieu pour vous proposer un devis cohérent avec le travail réel à effectuer.",
    highlights: [
      "Lofts, ateliers et espaces de travail partagés",
      "Ménage régulier d'appartements et de maisons",
      "Nettoyage après travaux avant remise des clés ou ouverture",
    ],
    nearby: ["paris-11e", "vincennes", "paris-4e"],
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export const arrondissements = locations.filter((l) => l.kind === "arrondissement");
export const communes = locations.filter((l) => l.kind === "commune");
