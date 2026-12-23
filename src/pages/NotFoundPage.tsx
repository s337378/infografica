// La pagina per gli indirizzi che non esistono.
import { Link } from 'react-router';
import { usePageFocus } from '../hooks/usePageFocus.ts';

export function NotFoundPage() {
  const headingRef = usePageFocus();

  return (
    <>
      <title>Pagina non trovata · Il sistema solare in numeri</title>
      <h1 ref={headingRef} tabIndex={-1}>
        Pagina non trovata
      </h1>
      <p>
        Questo indirizzo non corrisponde a nessuna pagina dell'infografica.{' '}
        <Link to="/">Torna a tutti i pianeti</Link>.
      </p>
    </>
  );
}