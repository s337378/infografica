// Il pannello con tutti i numeri del pianeta scelto.
import { Link } from 'react-router';
import type { Planet } from '../types.ts';
import { PlanetFacts } from './PlanetFacts.tsx';
import { PlanetGlyph } from './PlanetGlyph.tsx';

type PlanetPanelProps = {
  planet: Planet | undefined;
  onClose: () => void;
};

export function PlanetPanel({ planet, onClose }: PlanetPanelProps) {
  if (planet === undefined) {
    return (
      <aside className="planet-panel">
        <p>Premi «Dettagli» su una scheda per vedere tutti i numeri di un pianeta.</p>
      </aside>
    );
  }

  return (
    <aside className="planet-panel" aria-labelledby="planet-panel-title">
      <h3 id="planet-panel-title">
        <PlanetGlyph planet={planet} size="2.5rem" />
        {planet.name}
      </h3>
      <PlanetFacts planet={planet} />
      <p>
        <Link to={`/pianeti/${planet.id}`}>La pagina di {planet.name}</Link>
      </p>
      <button type="button" onClick={onClose}>
        Chiudi
      </button>
    </aside>
  );
}