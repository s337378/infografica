// L'ordinamento dei pianeti nell'elenco delle schede.
import type { Planet } from './types.ts';

export type SortKey = 'distance' | 'name' | 'diameter';

export const sortLabels: Record<SortKey, string> = {
  distance: 'distanza dal Sole',
  name: 'nome',
  diameter: 'diametro',
};

// L'ordine delle voci del menu.
export const sortKeys: SortKey[] = ['distance', 'name', 'diameter'];

export function sortPlanets(planets: Planet[], key: SortKey, descending: boolean): Planet[] {
  const sorted = planets.toSorted((a, b) => {
    if (key === 'name') {
      return a.name.localeCompare(b.name, 'it');
    }
    if (key === 'diameter') {
      return a.diameterKm - b.diameterKm;
    }
    return a.distanceFromSunMKm - b.distanceFromSunMKm;
  });
  return descending ? sorted.toReversed() : sorted;
}