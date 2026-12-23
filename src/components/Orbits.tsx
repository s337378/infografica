// Le orbite degli otto pianeti, animate: le velocità sono in scala, le distanze no.
import { useEffect, useState } from 'react';
import { formatNumber } from '../format.ts';
import type { Planet } from '../types.ts';
import './Orbits.css';
import { publicUrl } from '../publicUrl.ts';

type OrbitsProps = {
  planets: Planet[];
};

// Quanti giorni terrestri passano in un secondo di animazione: un anno della Terra in otto secondi.
const daysPerSecond = 365.2 / 8;
const center = 180;

export function Orbits({ planets }: OrbitsProps) {
  const [days, setDays] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (!playing) {
      return;
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const seconds = (now - last) / 1000;
      last = now;
      setDays((current) => current + seconds * daysPerSecond);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <div className="orbits">
      <svg viewBox="0 0 360 360" role="img" aria-labelledby="orbits-title">
        <title id="orbits-title">
          Le orbite degli otto pianeti attorno al Sole, da Mercurio, il più vicino, a Nettuno
        </title>
        <circle className="sun" cx={center} cy={center} r={12} />
        {planets.map((planet, index) => {
          const radius = 30 + index * 20;
          const angle = (2 * Math.PI * days) / planet.orbitalPeriodDays;
          return (
            <g key={planet.id}>
              <circle className="orbit" cx={center} cy={center} r={radius} />
              <circle
                className={`planet planet-${planet.id}`}
                cx={center + radius * Math.cos(angle)}
                cy={center - radius * Math.sin(angle)}
                r={planet.kind === 'rocky' ? 5 : 8}
              />
            </g>
          );
        })}
      </svg>
      <div className="orbits-side">
        <p className="orbits-days">
          Giorni trascorsi <strong>{Math.floor(days).toLocaleString('it-IT')}</strong>
        </p>
        <button type="button" onClick={() => setPlaying(!playing)}>
          {playing ? 'Ferma' : 'Riparti'}
        </button>
        <ul className="orbits-legend">
          {planets.map((planet) => (
            <li key={planet.id} className={`planet-${planet.id}`}>
              {planet.name}{' '}
              <span className="unit">un giro in {formatNumber(planet.orbitalPeriodDays)} giorni</span>
            </li>
          ))}
        </ul>
      </div>
      <h3>Il ritmo dei pianeti rocciosi</h3>
        <p>Una nota per ogni giro di Mercurio, Venere, la Terra e Marte, con un anno in otto secondi.</p>
        <audio controls preload="none">
          <source src={publicUrl('media/orbite.ogg')} type="audio/ogg" />
          <source src={publicUrl('media/orbite.mp3')} type="audio/mpeg" />
          <a href={publicUrl('media/orbite.mp3')}>Scarica l'audio</a>
        </audio>
      </div>    
  );
}