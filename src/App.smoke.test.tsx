import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App smoke', () => {
  it('renders the discount catalog home page', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getAllByText(/Дисконт напольных покрытий/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Категории покрытий/i)).toBeInTheDocument();
  });

  it('renders catalog route with filters', () => {
    window.history.pushState({}, '', '/catalog/');
    render(<App />);

    expect(screen.getByRole('heading', { name: /Каталог/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Цена до/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Фильтры у ламината/i })).toBeInTheDocument();
  });

  it('renders product route with calculator', () => {
    window.history.pushState({}, '', '/catalog/laminate/quick-step-impressive-oak-natural/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Quick-Step Impressive/i })).toBeInTheDocument();
    expect(screen.getByText(/Расчет упаковок/i)).toBeInTheDocument();
  });
});
