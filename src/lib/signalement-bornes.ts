/**
 * Les bornes du nombre de couverts servis qu'un restaurant déclare en
 * marquant une réservation « honorée » (`marquerReservation`, dans
 * `src/app/espace-restaurant/reservations/actions.ts`, est déjà branchée ici).
 *
 * Ce nombre sert de base à la commission facturée (2,50 € par couvert) : une
 * faute de frappe (38 au lieu de 3) part telle quelle sur la facture.
 *
 * Module pur, sans base de données : il se teste sans rien démarrer.
 */

/** Ce que l'on sait de la réservation au moment du signalement. */
export type ReservationSignalee = {
  /** Couverts réservés par le dîneur (`Booking.couverts`). */
  couvertsReserves: number;
  /**
   * Capacité de la salle, déjà résolue par `capaciteEffective` : la capacité
   * de la fiche établissement, ou 100 si la fiche ne l'indique pas.
   */
  capacite: number;
};

/**
 * Le plus grand nombre de couverts servis accepté pour cette réservation.
 *
 * Règle : les couverts réservés + 2. Elle tolère un ou deux convives ajoutés
 * sur place, mais bloque une faute de frappe comme 38 pour une table de 3,
 * que la capacité de la salle laisserait passer.
 */
export const COUVERTS_SUPPLEMENTAIRES_TOLERES = 2;

export function couvertsServisMaximum(reservation: ReservationSignalee): number {
  return reservation.couvertsReserves + COUVERTS_SUPPLEMENTAIRES_TOLERES;
}

/** Vrai si le nombre saisi par le restaurant est accepté. */
export function couvertsServisAcceptes(
  couvertsServis: number,
  reservation: ReservationSignalee,
): boolean {
  return couvertsServis <= couvertsServisMaximum(reservation);
}
