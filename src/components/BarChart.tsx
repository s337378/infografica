// Il grafico a barre di una misura dei pianeti, disegnato in SVG.
import { measures } from '../measures.ts';
import type { Measure } from '../measures.ts';
import type { Planet } from '../types.ts';
import './BarChart.css';

type BarChartProps = {
  planets: Planet[];
  measure: Measure;
};

// Le misure del disegno, nelle unità del viewBox.
const labelWidth = 90;
const barMaxWidth = 430;
const valueWidth = 160;
const rowHeight = 34;

export function BarChart({ planets, measure }: BarChartProps) {
  const { label, unit, value } = measures[measure];
  const maxValue = planets.reduce((max, planet) => Math.max(max, value(planet)), 0);
  const width = labelWidth + barMaxWidth + valueWidth;
  const height = planets.length * rowHeight;

  return (
    <svg
      className="bar-chart"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-labelledby="bar-chart-title"
    >
      <title id="bar-chart-title">
        {label} degli otto pianeti, in {unit}
      </title>
      {planets.map((planet, index) => {
        const y = index * rowHeight;
        const barWidth = (value(planet) / maxValue) * barMaxWidth;
        return (
          <g key={planet.id}>
            <text
              className="planet-name"
              x={labelWidth - 10}
              y={y + rowHeight / 2}
              textAnchor="end"
              dominantBaseline="middle"
            >
              {planet.name}
            </text>
            <rect
              className={`planet-${planet.id}`}
              x={labelWidth}
              y={y + 10}
              width={barWidth}
              height={rowHeight - 20}
              rx={7}
            />
            <text x={labelWidth + barWidth + 8} y={y + rowHeight / 2} dominantBaseline="middle">
              {value(planet).toLocaleString('it-IT')} {unit}
            </text>
          </g>
        );
      })}
    </svg>
  );
}