// La pagina principale: le schede, il grafico, le orbite e la tabella dei pianeti.
import { MeasureChart } from '../components/MeasureChart.tsx';
import { Orbits } from '../components/Orbits.tsx';
import { PlanetExplorer } from '../components/PlanetExplorer.tsx';
import { PlanetTable } from '../components/PlanetTable.tsx';
import { Section } from '../components/Section.tsx';
import { largestPlanet } from '../stats.ts';
import type { Planet } from '../types.ts';
import { usePageFocus } from '../hooks/usePageFocus.ts';
import { PlanetSounds } from '../components/PlanetSounds.tsx';

type HomePageProps = {
  planets: Planet[];
};

export function HomePage({ planets }: HomePageProps) {
  const headingRef = usePageFocus();
  const largest = largestPlanet(planets);
  const diameter = largest.diameterKm.toLocaleString('it-IT');

  return (
    <>
      <title>Il sistema solare in numeri</title>
      <div className="hero">
        <p className="kicker">Dati NASA · otto pianeti</p>
        <h1 ref={headingRef} tabIndex={-1}>
          Il sistema solare in numeri
        </h1>
        {/* … l'introduzione e la fila in scala, come prima */}
      </div>
      <Section title="I pianeti">
        <p className="intro">
          Sono {planets.length}, e il più grande è {largest.name}, con un diametro di {diameter} km.
        </p>
        <PlanetExplorer planets={planets} />
      </Section>
      <Section title="Le misure a confronto">
        <MeasureChart planets={planets} />
      </Section>
      <Section title="Le orbite">
        <Orbits planets={planets} />
      </Section>
      <Section title="Ascolta i pianeti">
        <PlanetSounds planets={planets} />
      </Section>
      <Section title="I numeri">
        <PlanetTable planets={planets} />
      </Section>
    </>
  );
}