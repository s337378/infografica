// I test della ricerca e del confronto, usati come li userebbe una persona.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { planets } from '../test/planets.ts';
import { PlanetExplorer } from './PlanetExplorer.tsx';

function renderExplorer() {
  render(
    <MemoryRouter>
      <PlanetExplorer planets={planets} />
    </MemoryRouter>,
  );
}

describe('PlanetExplorer', () => {
  it('mostra solo i pianeti che corrispondono alla ricerca', async () => {
    const user = userEvent.setup();
    renderExplorer();

    await user.type(screen.getByLabelText('Cerca per nome'), 'ar');

    expect(screen.getByText('1 pianeta su 8')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Marte' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Terra' })).not.toBeInTheDocument();
  });

  it('dice quando nessun pianeta corrisponde', async () => {
    const user = userEvent.setup();
    renderExplorer();

    await user.type(screen.getByLabelText('Cerca per nome'), 'plutone');

    expect(screen.getByText('Nessun pianeta corrisponde alla ricerca.')).toBeInTheDocument();
  });

  it('confronta due pianeti', async () => {
    const user = userEvent.setup();
    renderExplorer();

    await user.click(screen.getByRole('button', { name: 'Confronta Terra' }));
    await user.click(screen.getByRole('button', { name: 'Confronta Giove' }));

    expect(screen.getByRole('table', { name: 'Terra e Giove a confronto' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Giove, 11,2 volte' })).toBeInTheDocument();
  });
});