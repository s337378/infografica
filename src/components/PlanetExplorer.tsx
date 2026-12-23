// L'elenco dei pianeti con la ricerca, il filtro per tipo e l'ordinamento.
import { sortKeys, sortLabels, sortPlanets } from '../sort.ts';
import { largestPlanet } from '../stats.ts';
import type { Planet } from '../types.ts';
import { PlanetCard } from './PlanetCard.tsx';
import { PlanetPanel } from './PlanetPanel.tsx';
import { Comparison } from './Comparison.tsx';
import { comparisonReducer } from '../comparison.ts';
import { useSearchParams } from 'react-router';
import { kindFilters, matches } from '../filter.ts';
import { useCallback, useReducer, useState } from 'react';

type PlanetExplorerProps = {
  planets: Planet[];
};

export function PlanetExplorer({ planets }: PlanetExplorerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [comparedIds, dispatch] = useReducer(comparisonReducer, []);
  const [params, setParams] = useSearchParams();
  const query = params.get('cerca') ?? '';
  const kind = kindFilters.find((filter) => filter === params.get('tipo')) ?? 'all';
  const sortKey = sortKeys.find((key) => key === params.get('ordine')) ?? 'distance';
  const descending = params.get('inverso') === 'si';

  // La stessa funzione a ogni render, così le schede con memo non si ridisegnano per niente.
  const compare = useCallback(
    (planetId: string) => dispatch({ type: 'toggle', planetId }),
    [dispatch],
  );

  const toggleSelected = useCallback(
    (planetId: string) => setSelectedId((current) => (current === planetId ? null : planetId)),
    [setSelectedId],
  );


  const setParam = (name: string, value: string, initial: string) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value === initial) {
          next.delete(name);
        } else {
          next.set(name, value);
        }
        return next;
      },
      { replace: true },
    );
  };

  const reset = () => setParams({}, { replace: true });

  // Ricavati dallo stato a ogni render: non servono altri stati.
  const largest = largestPlanet(planets);
  const visible = sortPlanets(
    planets.filter((planet) => matches(planet, query, kind)),
    sortKey,
    descending,
  );
  const noun = visible.length === 1 ? 'pianeta' : 'pianeti';
  const selected = planets.find((planet) => planet.id === selectedId);
  const compared = planets.filter((planet) => comparedIds.includes(planet.id));



 return (
    <>
      <div className="filters">
        <label>
          Cerca per nome
          <input
            type="search"
            value={query}
            onChange={(event) => setParam('cerca', event.target.value, '')}
          />
        </label>
        <label>
          Tipo
          <select
            value={kind}
            onChange={(event) => setParam('tipo', event.target.value, 'all')}
          >
            <option value="all">tutti</option>
            <option value="rocky">rocciosi</option>
            <option value="gas-giant">giganti gassosi</option>
            <option value="ice-giant">giganti ghiacciati</option>
          </select>
        </label>
        <label>
          Ordina per
          <select
            value={sortKey}
            onChange={(event) => setParam('ordine', event.target.value, 'distance')}
          >
            {sortKeys.map((key) => (
              <option key={key} value={key}>
                {sortLabels[key]}
              </option>
            ))}
          </select>
        </label>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={descending}
            onChange={(event) => setParam('inverso', event.target.checked ? 'si' : 'no', 'no')}
          />
          In ordine inverso
        </label>
        <button type="button" onClick={reset}>
          Azzera
        </button>
      </div>
      <p className="planet-count" aria-live="polite">
        {visible.length === 0
          ? 'Nessun pianeta corrisponde alla ricerca.'
          : `${visible.length} ${noun} su ${planets.length}`}
      </p>
      <div className="explorer">
        <ol className="planet-list">
          {visible.map((planet) => (
            <PlanetCard
              key={planet.id}
              planet={planet}
              isLargest={planet === largest}
              isSelected={planet.id === selectedId}
              isCompared={comparedIds.includes(planet.id)}
              onSelect={toggleSelected}
              onCompare={compare}
            />
          ))}
        </ol>
        <PlanetPanel planet={selected} onClose={() => setSelectedId(null)} />
      </div>
      <h3>Il confronto</h3>
      <Comparison planets={compared} onClear={() => dispatch({ type: 'clear' })} />
    </>
  );
}