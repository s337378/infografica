// La scheda di un pianeta: il ritratto, i dati principali e i pulsanti dei dettagli e del confronto.
import { kindLabels } from '../stats.ts';
import type { Planet } from '../types.ts';
import { PlanetGlyph } from './PlanetGlyph.tsx';
import { Link } from 'react-router';

type PlanetCardProps = {
  planet: Planet;
  isLargest: boolean;
  isSelected: boolean;
  isCompared: boolean;
  onSelect: (planetId: string) => void;
  onCompare: (planetId: string) => void;
};


// La scheda di un pianeta: il ritratto, i dati principali e i pulsanti dei dettagli e del confronto.
import { memo } from 'react';
// … gli altri import e il tipo delle props, come prima

// memo: la scheda si ridisegna solo se cambia una delle sue props.
export const PlanetCard = memo(function PlanetCard({
  planet,
  isLargest,
  isSelected,
  isCompared,
  onSelect,
  onCompare,
}: PlanetCardProps) {
  const classes = ['planet-card', `planet-${planet.id}`];
  if (isLargest) classes.push('is-largest');
  if (isSelected) classes.push('is-selected');

  return (
    <li className={classes.join(' ')}>
      <PlanetGlyph planet={planet} size="3.25rem" />
      <h3>
        <Link to={`/pianeti/${planet.id}`}>{planet.name}</Link>
      </h3>
      <p className="planet-kind">{kindLabels[planet.kind]}</p>
      <p className="planet-stat">
        <strong>{planet.diameterKm.toLocaleString('it-IT')}</strong> km di diametro
      </p>
      {isLargest && <p className="badge">Il più grande</p>}
      <div className="card-buttons">
        <button
          type="button"
          aria-pressed={isSelected}
          aria-label={`Dettagli di ${planet.name}`}
          onClick={() => onSelect(planet.id)}
        >
          Dettagli
        </button>
        <button
          type="button"
          aria-pressed={isCompared}
          aria-label={`Confronta ${planet.name}`}
          onClick={() => onCompare(planet.id)}
        >
          Confronta
        </button>
      </div>
    </li>
  );
});