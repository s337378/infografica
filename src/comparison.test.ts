// I test delle regole del confronto.
import { describe, expect, it } from 'vitest';
import { comparisonReducer } from './comparison.ts';

describe('comparisonReducer', () => {
  it('aggiunge un pianeta', () => {
    expect(comparisonReducer([], { type: 'toggle', planetId: 'terra' })).toEqual(['terra']);
  });

  it('toglie un pianeta già scelto', () => {
    expect(comparisonReducer(['terra', 'giove'], { type: 'toggle', planetId: 'terra' })).toEqual([
      'giove',
    ]);
  });

  it('tiene al massimo due pianeti, e il terzo prende il posto del primo', () => {
    expect(comparisonReducer(['terra', 'giove'], { type: 'toggle', planetId: 'marte' })).toEqual([
      'giove',
      'marte',
    ]);
  });

  it('svuota il confronto', () => {
    expect(comparisonReducer(['terra', 'giove'], { type: 'clear' })).toEqual([]);
  });

  it('non modifica lo stato che riceve', () => {
    const state = ['terra'];
    comparisonReducer(state, { type: 'toggle', planetId: 'giove' });
    expect(state).toEqual(['terra']);
  });
});