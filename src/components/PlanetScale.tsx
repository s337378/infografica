// Gli otto pianeti in scala, in fila: le grandezze sono vere, le distanze no.
import { largestPlanet } from '../stats.ts';
import type { Planet } from '../types.ts';
import { PlanetGlyph } from './PlanetGlyph.tsx';
import './PlanetScale.css';

type PlanetScaleProps = {
  planets: Planet[];
};

export function PlanetScale({ planets }: PlanetScaleProps) {
  const largest = largestPlanet(planets);
  const earth = planets.find((planet) => planet.id === 'terra');

  return (
    <figure className="planet-scale">
      <ul>
        {planets.map((planet) => (
          <li key={planet.id}>
            <span className="planet-scale-sky">
              {/* Il rapporto con il più grande lo calcola il codice, la misura del più grande il CSS. */}
              <PlanetGlyph
                planet={planet}
                size={`calc(${planet.diameterKm / largest.diameterKm} * var(--largest-planet))`}
              />
            </span>
            <span className="planet-scale-name">{planet.name}</span>
            <span className="planet-scale-value">{planet.diameterKm.toLocaleString('it-IT')} km</span>
          </li>
        ))}
      </ul>
      {earth !== undefined && (
        <figcaption>
          I diametri in scala. In fila, {Math.round(largest.diameterKm / earth.diameterKm)} Terre
          coprono il diametro di {largest.name}.
        </figcaption>
      )}
    </figure>
  );
}