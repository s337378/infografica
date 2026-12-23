// Il filtro dell'infografica: il nome contiene il testo cercato e il tipo è quello scelto.
import type { Planet, PlanetKind } from './types.ts';

// La scelta del menu del tipo: uno dei tipi dei pianeti, oppure tutti.
export type KindFilter = PlanetKind | 'all';

// Le voci permesse, per controllare il tipo che arriva dall'indirizzo.
export const kindFilters: KindFilter[] = ['all', 'rocky', 'gas-giant', 'ice-giant'];

export function matches(planet: Planet, query: string, kind: KindFilter): boolean {
  const nameMatches = planet.name.toLowerCase().includes(query.trim().toLowerCase());
  const kindMatches = kind === 'all' || planet.kind === kind;
  return nameMatches && kindMatches;
}