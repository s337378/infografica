// Il confronto tra due pianeti: lo stato è l'elenco degli id scelti, al massimo due.
export type ComparisonAction = { type: 'toggle'; planetId: string } | { type: 'clear' };

export function comparisonReducer(state: string[], action: ComparisonAction): string[] {
  if (action.type === 'clear') {
    return [];
  }
  if (state.includes(action.planetId)) {
    return state.filter((id) => id !== action.planetId);
  }
  // Al massimo due: il nuovo pianeta prende il posto di quello scelto per primo.
  return [...state, action.planetId].slice(-2);
}