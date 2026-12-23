// L'indirizzo di un file della cartella public, anche quando il sito non sta nella radice del dominio,
// come su GitHub Pages: BASE_URL vale "/" mentre sviluppi e "/infografica/" nel sito pubblicato.
export function publicUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}