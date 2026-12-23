// I dati dei pianeti, caricati da public/planets.json, con lo stato del caricamento.
import { useEffect, useState } from 'react';
import type { Planet } from '../types.ts';
import { publicUrl } from '../publicUrl.ts';

export type PlanetsResult =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; planets: Planet[] };

export function usePlanets(): PlanetsResult {
  const [result, setResult] = useState<PlanetsResult>({ status: 'loading' });

  useEffect(() => {
    // Diventa true se il componente sparisce prima che i dati arrivino.
    let ignore = false;

    const load = async () => {
      try {
        const response = await fetch(publicUrl('planets.json'));
        if (!response.ok) {
          throw new Error(`il server ha risposto ${response.status}`);
        }
        // I dati li scriviamo noi: come nel modulo 3, il loro tipo è una promessa.
        const planets = (await response.json()) as Planet[];
        if (!ignore) {
          setResult({ status: 'ready', planets });
        }
      } catch (error) {
        if (!ignore) {
          const message = error instanceof Error ? error.message : String(error);
          setResult({ status: 'error', message });
        }
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, []);

  return result;
}

