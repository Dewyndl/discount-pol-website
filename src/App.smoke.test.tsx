import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { App } from './App';

afterEach(() => {
  cleanup();
});

describe('App smoke', () => {
  it('renders the discount catalog home page', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getAllByText(/Дисконт напольных покрытий/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Категории покрытий/i)).toBeInTheDocument();
  });

  it('renders catalog route with global controls', () => {
    window.history.pushState({}, '', '/catalog/');
    render(<App />);

    const catalog = screen.getByLabelText('Каталог товаров');
    expect(screen.getByRole('heading', { name: /Каталог/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Цена до/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Сортировка/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Толщина/i)).not.toBeInTheDocument();
    expect(within(catalog).queryByText(/Розничная цена/i)).not.toBeInTheDocument();
    expect(within(catalog).queryByText(/В наличии/i)).not.toBeInTheDocument();
    expect(within(catalog).queryByText(/В упаковке/i)).not.toBeInTheDocument();
  });

  it('renders category route with matching filters', () => {
    window.history.pushState({}, '', '/catalog/laminate/');
    render(<App />);

    expect(screen.getAllByRole('heading', { name: /Фильтры/i }).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Толщина/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Защитный слой/i)).not.toBeInTheDocument();
  });

  it('updates catalog results from filters and sorting', () => {
    window.history.pushState({}, '', '/catalog/laminate/');
    render(<App />);

    const catalog = screen.getByLabelText('Каталог товаров');
    expect(within(catalog).getByRole('heading', { name: /Ламинат Quick-Step/i })).toBeInTheDocument();
    expect(within(catalog).getByRole('heading', { name: /Ламинат Egger/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Цена до/i), { target: { value: '1000' } });
    expect(within(catalog).queryByRole('heading', { name: /Ламинат Quick-Step/i })).not.toBeInTheDocument();
    expect(within(catalog).getByRole('heading', { name: /Ламинат Egger/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Цена до/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Толщина/i), { target: { value: '10 мм' } });
    expect(within(catalog).queryByRole('heading', { name: /Ламинат Quick-Step/i })).not.toBeInTheDocument();
    expect(within(catalog).queryByRole('heading', { name: /Ламинат Egger/i })).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Толщина/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Сортировка/i), { target: { value: 'price-asc' } });
    const headings = within(catalog).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
    expect(headings[0]).toMatch(/Ламинат Egger/);
  });

  it('renders product route with calculator', () => {
    window.history.pushState({}, '', '/catalog/laminate/quick-step-impressive-oak-natural/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Quick-Step Impressive/i })).toBeInTheDocument();
    expect(screen.getByText(/Расчет упаковок/i)).toBeInTheDocument();
  });
});
