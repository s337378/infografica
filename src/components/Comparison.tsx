// Il confronto tra due pianeti: le loro misure e quante volte una è più grande dell'altra.
import { formatNumber } from '../format.ts';
import type { Planet } from '../types.ts';

type ComparisonProps = {
  planets: Planet[];
  onClear: () => void;
};

const rows = [
  { label: 'Diametro', unit: 'km', value: (planet: Planet) => planet.diameterKm },
  { label: 'Massa', unit: '× 10²⁴ kg', value: (planet: Planet) => planet.massE24Kg },
  { label: 'Gravità', unit: 'm/s²', value: (planet: Planet) => planet.gravity },
  { label: 'Anno', unit: 'giorni', value: (planet: Planet) => planet.orbitalPeriodDays },
];

export function Comparison({ planets, onClear }: ComparisonProps) {
  if (planets.length === 0) {
    return <p>Premi «Confronta» su due schede per metterle a confronto.</p>;
  }
  if (planets.length === 1) {
    return <p>Scegli un secondo pianeta da confrontare con {planets[0].name}.</p>;
  }

  const [first, second] = planets;
  return (
    <div className="comparison">
      <table>
        <caption>
          {first.name} e {second.name} a confronto
        </caption>
        <thead>
          <tr>
            <th scope="col">Misura</th>
            <th scope="col">{first.name}</th>
            <th scope="col">{second.name}</th>
            <th scope="col">Il più grande</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ label, unit, value }) => {
            const a = value(first);
            const b = value(second);
            const bigger = a >= b ? first : second;
            const ratio = Math.max(a, b) / Math.min(a, b);
            return (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>
                  {formatNumber(a)} {unit}
                </td>
                <td>
                  {formatNumber(b)} {unit}
                </td>
                <td>
                  {a === b
                    ? 'uguali'
                    : `${bigger.name}, ${ratio.toLocaleString('it-IT', { maximumFractionDigits: 1 })} volte`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button type="button" onClick={onClear}>
        Svuota il confronto
      </button>
    </div>
  );
}