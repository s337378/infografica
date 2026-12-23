// I numeri scritti all'italiana, con il punto per le migliaia e la virgola per i decimali.
export function formatNumber(value: number): string {
  return value.toLocaleString('it-IT');
}

export function formatTime(seconds: number): string {
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const rest = String(whole % 60).padStart(2, '0');
  return `${minutes}:${rest}`;
}