// @ts-check

export function randomShipRegistryNumber() {
  return "NCC-" + String(Math.floor(Math.random()*(9999-1000)));
}

export function randomStardate() {
  return 41000.0 + Math.random()*(42000-41000);
}

/**
 * Generates a random planet class.
 *
 * @returns {string} a one-letter planet class.
 */
export function randomPlanetClass() {
  const array = ["D", "H", "J", "K", "L", "M", "N", "R", "T", "Y"];
   return array[Math.floor(Math.random()*(array.length))];
}
