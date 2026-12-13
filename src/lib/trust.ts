/**
 * Informations de confiance affichées sur le site.
 * Renseignez uniquement des données exactes : un champ vide n'est pas affiché.
 */
export type TrustInfo = {
  /** Numéro SIRET (14 chiffres) */
  siret?: string;
  /** Nom de l'assureur RC Pro, ex. « Hiscox » */
  insurer?: string;
  /** Garantie de résultat, ex. « Nous revenons sous 24 h si un point ne vous satisfait pas » */
  guarantee?: string;
};

export const trust: TrustInfo = {
  siret: "",
  insurer: "",
  guarantee: "",
};
