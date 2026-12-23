// «Ascolta i pianeti»: una nota per pianeta, più acuta per chi gira più in fretta attorno al Sole.
import { useEffect, useRef, useState } from 'react';
import { formatNumber } from '../format.ts';
import type { Planet } from '../types.ts';

type PlanetSoundsProps = {
  planets: Planet[];
};

const noteSeconds = 0.6;

// La scala dai dati ai suoni: dall'anno più breve al più lungo, da 880 a 110 Hz, cioè tre ottave.
function frequencyOf(periodDays: number, shortest: number, longest: number): number {
  const position = Math.log(periodDays / shortest) / Math.log(longest / shortest);
  return 880 / 2 ** (3 * position);
}

export function PlanetSounds({ planets }: PlanetSoundsProps) {
  const contextRef = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);

  const shortest = planets.reduce((min, planet) => Math.min(min, planet.orbitalPeriodDays), Infinity);
  const longest = planets.reduce((max, planet) => Math.max(max, planet.orbitalPeriodDays), 0);

  const stop = () => {
    contextRef.current?.close();
    contextRef.current = null;
    setPlaying(false);
  };

  const play = () => {
    stop();
    // Il contesto nasce dentro il gestore del clic: i browser lo fanno suonare solo dopo un gesto.
    const context = new AudioContext();
    contextRef.current = context;
    planets.forEach((planet, index) => {
      const start = context.currentTime + index * noteSeconds;
      const oscillator = new OscillatorNode(context, {
        type: 'sine',
        frequency: frequencyOf(planet.orbitalPeriodDays, shortest, longest),
      });
      // Il volume sale in fretta e scende piano, senza scatti all'inizio e alla fine della nota.
      const volume = new GainNode(context, { gain: 0 });
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(0.25, start + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.001, start + noteSeconds);
      oscillator.connect(volume).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + noteSeconds);
      if (index === planets.length - 1) {
        oscillator.onended = () => {
          if (contextRef.current === context) {
            stop();
          }
        };
      }
    });
    setPlaying(true);
  };

  // Se il componente sparisce mentre suona, il contesto si chiude e il suono si ferma.
  useEffect(() => {
    return () => {
      contextRef.current?.close();
    };
  }, []);

  return (
    <div className="planet-sounds">
      <button type="button" onClick={playing ? stop : play}>
        {playing ? 'Ferma i suoni' : 'Ascolta i pianeti'}
      </button>
      <table>
        <caption>La nota di ogni pianeta, dal più vicino al Sole al più lontano</caption>
        <thead>
          <tr>
            <th scope="col">Pianeta</th>
            <th scope="col">Anno (giorni terrestri)</th>
            <th scope="col">Nota (hertz)</th>
          </tr>
        </thead>
        <tbody>
          {planets.map((planet) => (
            <tr key={planet.id} className={`planet-${planet.id}`}>
              <th scope="row">{planet.name}</th>
              <td>{formatNumber(planet.orbitalPeriodDays)}</td>
              <td>{Math.round(frequencyOf(planet.orbitalPeriodDays, shortest, longest))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}