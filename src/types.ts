// La forma dei dati dei pianeti, usata da tutti i file del progetto.
export type PlanetKind = 'rocky' | 'gas-giant' | 'ice-giant';

export type Planet = {
  id: string; // 'terra': servirà per l'indirizzo della pagina del pianeta
  name: string;
  kind: PlanetKind;
  diameterKm: number;
  massE24Kg: number;
  distanceFromSunMKm: number;
  orbitalPeriodDays: number;
  dayLengthHours: number;
  gravity: number;
  meanTemperatureC: number;
};