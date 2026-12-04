import { describe, expect, test } from "vitest";

import { couvertsServisAcceptes, couvertsServisMaximum } from "./signalement-bornes";

// Règle choisie : au plus les couverts réservés + 2. La capacité de la salle
// (28 places ici) ne doit pas laisser passer une faute de frappe comme 38.
describe("couverts servis : au plus les couverts réservés + 2", () => {
  const reservation = { couvertsReserves: 3, capacite: 28 };

  test("le maximum vaut 5 pour 3 couverts réservés", () => {
    expect(couvertsServisMaximum(reservation)).toBe(5);
  });

  test("accepte 5 couverts servis pour 3 réservés", () => {
    expect(couvertsServisAcceptes(5, reservation)).toBe(true);
  });

  test("refuse 6 couverts servis pour 3 réservés", () => {
    expect(couvertsServisAcceptes(6, reservation)).toBe(false);
  });

  test("refuse 38 couverts servis pour 3 réservés (la facture d'octobre)", () => {
    expect(couvertsServisAcceptes(38, reservation)).toBe(false);
  });
});
