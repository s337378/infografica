// L'infografica, scritta con React: l'intestazione, le pagine e la fonte dei dati.
import { Link, Route, Routes } from 'react-router';
import { usePlanets } from './hooks/usePlanets.ts';
import { HomePage } from './pages/HomePage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { PlanetPage } from './pages/PlanetPage.tsx';

export function App() {
  const result = usePlanets();

  return (
    <>
      <header>
        <a className="skip-link" href="#contenuto">
          Vai al contenuto
        </a>
        <p className="site-title">
          <Link to="/">Il sistema solare in numeri</Link>
        </p>
      </header>
      <main id="contenuto" tabIndex={-1}>
        {result.status === 'loading' && <p>Sto caricando i dati dei pianeti…</p>}
        {result.status === 'error' && (
          <p role="alert">
            I dati dei pianeti non sono arrivati: {result.message}. Ricarica la pagina per riprovare.
          </p>
        )}
        {result.status === 'ready' && (
          <Routes>
            <Route path="/" element={<HomePage planets={result.planets} />} />
            <Route path="/pianeti/:planetId" element={<PlanetPage planets={result.planets} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>
      <footer>
        <p>Dati: NASA Planetary Fact Sheet, versione metrica.</p>
      </footer>
    </>
  );
}