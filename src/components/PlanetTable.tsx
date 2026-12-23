// La tabella con i numeri di ogni pianeta, una riga per pianeta.
import type { Planet } from '../types.ts';

type PlanetTableProps = {
  planets: Planet[];
};

export function PlanetTable({ planets }: PlanetTableProps) {
  return (
    <table>
      <caption>Diametro, distanza dal Sole e durata dell'anno di ogni pianeta</caption>
      <thead>
        <tr>
          <th scope="col">Pianeta</th>
          <th scope="col">Diametro (km)</th>
          <th scope="col">Distanza dal Sole (milioni di km)</th>
          <th scope="col">Anno (giorni terrestri)</th>
        </tr>
      </thead>
      <tbody>
        {planets.map((planet) => (
          <tr key={planet.id} className={`planet-${planet.id}`}>
            <th scope="row">{planet.name}</th>
            <td>{planet.diameterKm.toLocaleString('it-IT')}</td>
            <td>{planet.distanceFromSunMKm.toLocaleString('it-IT')}</td>
            <td>{planet.orbitalPeriodDays.toLocaleString('it-IT')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}