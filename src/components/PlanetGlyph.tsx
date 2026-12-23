// Il ritratto di un pianeta, disegnato con il CSS: è solo decorazione, il nome è sempre scritto accanto.
import type { Planet } from '../types.ts';
import './PlanetGlyph.css';

type PlanetGlyphProps = {
  planet: Planet;
  size: string;
};

export function PlanetGlyph({ planet, size }: PlanetGlyphProps) {
  return (
    <span
      className={`planet-glyph planet-${planet.id}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}