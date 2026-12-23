// Le misure che il grafico sa mostrare: il nome, l'unità e come leggerle da un pianeta.
import type { Planet } from './types.ts';

export type Measure = 'diameter' | 'distance' | 'year';

type MeasureInfo = {
  label: string;
  unit: string;
  value: (planet: Planet) => number;
};

export const measures: Record<Measure, MeasureInfo> = {
  diameter: {
    label: 'Diametro',
    unit: 'km',
    value: (planet) => planet.diameterKm },
  distance: {
    label: 'Distanza dal Sole',
    unit: 'milioni di km',
    value: (planet) => planet.distanceFromSunMKm,
  },
  year: { label: 'Durata dell’anno',
    unit: 'giorni',
    value: (planet) => planet.orbitalPeriodDays },
};

// L'ordine dei pulsanti.
export const measureOrder: Measure[] = ['diameter', 'distance', 'year'];