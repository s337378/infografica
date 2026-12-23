// Il focus al cambio di pagina: dopo un collegamento si riparte dall'alto, con il focus sul titolo.
import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';

export function usePageFocus() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // pathname è tra le dipendenze perché l'effetto riparta a ogni pagina nuova, anche nello stesso
  // componente, come da un pianeta all'altro.
  useEffect(() => {
    if (navigationType === 'PUSH') {
      window.scrollTo(0, 0);
      headingRef.current?.focus();
    }
  }, [pathname, navigationType]);

  return headingRef;
}