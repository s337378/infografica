// La pagina di un pianeta, all'indirizzo /pianeti/<id>.
import { Link, useParams } from 'react-router';
import { PlanetFacts } from '../components/PlanetFacts.tsx';
import { PlanetGlyph } from '../components/PlanetGlyph.tsx';
import { kindLabels } from '../stats.ts';
import type { Planet } from '../types.ts';
import { NotFoundPage } from './NotFoundPage.tsx';
import { usePageFocus } from '../hooks/usePageFocus.ts';
import { OrbitsVideo } from '../components/OrbitsVideo.tsx'

type PlanetPageProps = {
  planets: Planet[];
};

export function PlanetPage({ planets }: PlanetPageProps) {
  const { planetId } = useParams();
  const headingRef = usePageFocus();

  const index = planets.findIndex((planet) => planet.id === planetId);
  if (index === -1) {
    return <NotFoundPage />;
  }

  const planet = planets[index];
  const previous = planets[index - 1];
  const next = planets[index + 1];

  return (
    <article className={`planet-page planet-${planet.id}`}>
      <title>{`${planet.name} · Il sistema solare in numeri`}</title>
      <div className="planet-hero">
        <PlanetGlyph planet={planet} size="clamp(7rem, 22vw, 13rem)" />
        <div>
          <p className="kicker">Pianeta {kindLabels[planet.kind]}</p>
          <h1 ref={headingRef} tabIndex={-1}>
            {planet.name}
          </h1>
        </div>
      </div>
      <PlanetFacts planet={planet} />
      {planet.kind === 'rocky' && (
        <section aria-labelledby="video-title">
          <h2 id="video-title">{planet.name} e gli altri pianeti rocciosi</h2>
          <OrbitsVideo />
        </section>
      )}
      <nav aria-label="Gli altri pianeti">
        <ul>
          {previous !== undefined && (
            <li>
              <Link to={`/pianeti/${previous.id}`}>← {previous.name}</Link>
            </li>
          )}
          <li>
            <Link to="/">Tutti i pianeti</Link>
          </li>
          {next !== undefined && (
            <li>
              <Link to={`/pianeti/${next.id}`}>{next.name} →</Link>
            </li>
          )}
        </ul>
      </nav>
    </article>
  );
}