// L'offre commerciale, seule source du site : les textes fr et en s'en déduisent.
// La décision vit dans le ticket de l'offre unique (OrekioOrg/Orekio#2960) et la spécification
// (§ 3.4) ; dans l'app, l'offre en vente dans `SOLD_OFFERS` et les prix chez Stripe.
// Une offre qui change se change ici, et se confronte à ces deux endroits.

/**
 * Une seule offre, patients illimités (OrekioOrg/Orekio#2960, 2026-12-12). Les prix sont en
 * centimes, sans TVA : la vente est en franchise en base (TVA non applicable, art. 293 B du CGI,
 * OrekioOrg/Pamoio#2897). Ni TTC ni HT ne se disent. À l'année, 11 fois le prix mensuel.
 */
export const OFFERS = {
  pamoio: { month: 2900, year: 31900 },
  founders: {
    /**
     * `false` le jour où les places sont prises : la carte de /tarifs revient au tarif public
     * seul, sans prix barré ni encart Fondateurs (OrekioOrg/pamoio-public-website#157).
     */
    open: true,
    seats: 100,
    freeMonths: 3,
    /** Le tarif reste réservé ce nombre de jours après les mois gratuits (`FOUNDERS_TARIFF_GRACE_DAYS` dans l'app). */
    graceDays: 30,
    month: 1900,
    year: 20900,
  },
  /** Le mois gratuit après les places Fondateurs. */
  freeMonths: 1,
} as const;

/** La remise Fondateurs sur le tarif public, en pour cent arrondi : 34 pour 19 € au lieu de 29 €. */
export const FOUNDERS_DISCOUNT = Math.round((1 - OFFERS.founders.month / OFFERS.pamoio.month) * 100);

/** « 29 € », ou « 26,58 € » quand il y a des centimes. */
export function eurFr(cents: number): string {
  return cents % 100 === 0 ? `${cents / 100} €` : `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

/** « €29 », ou « €26.58 » quand il y a des centimes. */
export function eurEn(cents: number): string {
  return cents % 100 === 0 ? `€${cents / 100}` : `€${(cents / 100).toFixed(2)}`;
}
