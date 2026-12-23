// Il grafico con le misure tra cui scegliere: la misura scelta è lo stato del componente.
import { useState } from 'react';
import { measureOrder, measures } from '../measures.ts';
import type { Measure } from '../measures.ts';
import type { Planet } from '../types.ts';
import { BarChart } from './BarChart.tsx';

type MeasureChartProps = {
  planets: Planet[];
};

export function MeasureChart({ planets }: MeasureChartProps) {
  const [measure, setMeasure] = useState<Measure>('diameter');

  return (
    <>
      <fieldset className="choice-group">
        <legend>Misura del grafico</legend>
        {measureOrder.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="measure"
              checked={option === measure}
              onChange={() => setMeasure(option)}
            />
            {measures[option].label}
          </label>
        ))}
      </fieldset>
      <BarChart planets={planets} measure={measure} />
    </>
  );
}