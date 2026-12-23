// Le funzioni che ricavano descrizioni e statistiche dai dati dei pianeti.
import type { Planet, PlanetKind } from './types.ts';

export const kindLabels: Record<PlanetKind, string> = {
  rocky: 'roccioso',
  'gas-giant': 'gigante gassoso',
  'ice-giant': 'gigante ghiacciato',
};

export function climate(temperatureC: number): string {
  if (temperatureC > 100) {
    return 'rovente';
  } else if (temperatureC > 0) {
    return 'temperato';
  }
  return 'gelido';
}

export function describe(planet: Planet): string {
  return `${planet.name}, ${kindLabels[planet.kind]}: diametro di ${planet.diameterKm} km, clima ${climate(planet.meanTemperatureC)}`;
}

export function largestPlanet(planets: Planet[]): Planet {
  return planets.toSorted((a, b) => b.diameterKm - a.diameterKm)[0];
}

export function averageTemperatureC(planets: Planet[]): number {
  return planets.reduce((sum, planet) => sum + planet.meanTemperatureC, 0) / planets.length;
}

export function namesOfKind(planets: Planet[], kind: PlanetKind): string {
  return planets
    .filter((planet) => planet.kind === kind)
    .map((planet) => planet.name)
    .join(', ');
}