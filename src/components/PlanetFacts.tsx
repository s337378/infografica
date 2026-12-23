// Tutti i numeri di un pianeta, in una lista di definizioni.
import { formatNumber } from '../format.ts';
import { kindLabels } from '../stats.ts';
import type { Planet } from '../types.ts';

type PlanetFactsProps = {
  planet: Planet;
};

export function PlanetFacts({ planet }: PlanetFactsProps) {
  return (
    <dl className="planet-facts">
      <div>
        <dt>Tipo</dt>
        <dd>{kindLabels[planet.kind]}</dd>
      </div>
      <div>
        <dt>Diametro</dt>
        <dd>
          {formatNumber(planet.diameterKm)} <span className="unit">km</span>
        </dd>
      </div>
      <div>
        <dt>Massa</dt>
        <dd>
          {formatNumber(planet.massE24Kg)} <span className="unit">× 10²⁴ kg</span>
        </dd>
      </div>
      <div>
        <dt>Distanza dal Sole</dt>
        <dd>
          {formatNumber(planet.distanceFromSunMKm)} <span className="unit">milioni di km</span>
        </dd>
      </div>
      <div>
        <dt>Anno</dt>
        <dd>
          {formatNumber(planet.orbitalPeriodDays)} <span className="unit">giorni terrestri</span>
        </dd>
      </div>
      <div>
        <dt>Giorno</dt>
        <dd>
          {formatNumber(planet.dayLengthHours)} <span className="unit">ore</span>
        </dd>
      </div>
      <div>
        <dt>Gravità</dt>
        <dd>
          {formatNumber(planet.gravity)} <span className="unit">m/s²</span>
        </dd>
      </div>
      <div>
        <dt>Temperatura media</dt>
        <dd>
          {formatNumber(planet.meanTemperatureC)} <span className="unit">°C</span>
        </dd>
      </div>
    </dl>
  );
}