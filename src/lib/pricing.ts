/**
 * Tarifs « à partir de » affichés sur le site.
 * Tant qu'un groupe n'a aucune ligne, il n'est pas affiché.
 *
 * Exemple de ligne :
 *   { label: "Studio", detail: "Linge et consommables inclus", price: "À partir de 55 € HT" }
 */
export type PriceRow = {
  label: string;
  detail?: string;
  price: string;
};

export type PriceGroup = {
  id: "airbnb" | "bureaux" | "menage";
  title: string;
  note?: string;
  rows: PriceRow[];
};

export const priceGroups: PriceGroup[] = [
  {
    id: "airbnb",
    title: "Ménage Airbnb / location courte durée",
    note: "Prix par rotation selon la taille du logement.",
    rows: [],
  },
  {
    id: "menage",
    title: "Ménage d'appartement et de maison",
    note: "Prix selon la surface et la fréquence.",
    rows: [],
  },
  {
    id: "bureaux",
    title: "Nettoyage de bureaux",
    note: "Tarif selon la surface et la fréquence de passage.",
    rows: [],
  },
];

export function getPriceGroup(id: PriceGroup["id"]) {
  const group = priceGroups.find((g) => g.id === id);
  return group && group.rows.length > 0 ? group : null;
}

export const hasPrices = priceGroups.some((g) => g.rows.length > 0);
