// Prepara i test: i controlli sul DOM per expect, e la pagina pulita dopo ogni test.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});