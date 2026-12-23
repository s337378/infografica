// I test del filtro della ricerca.
import { describe, expect, it } from 'vitest';
import { matches } from './filter.ts';
import { planets } from './test/planets.ts';

const mars = planets[3];

describe('matches', () => {
  it('trova un pianeta da una parte del nome, maiuscole o minuscole', () => {
    expect(matches(mars, 'AR', 'all')).toBe(true);
  });

  it('non tiene conto degli spazi all’inizio e alla fine', () => {
    expect(matches(mars, '  mar ', 'all')).toBe(true);
  });

  it('scarta un pianeta di un altro tipo', () => {
    expect(matches(mars, 'ar', 'gas-giant')).toBe(false);
  });

  it('con la ricerca vuota e tutti i tipi tiene tutti i pianeti', () => {
    expect(planets.filter((planet) => matches(planet, '', 'all'))).toHaveLength(8);
  });
});