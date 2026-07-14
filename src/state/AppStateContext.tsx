import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';

import { defaultAdminState, type AdminState } from './adminStore';
import type { Badge, Category, Product } from '../types';

export type ProductSort = 'price-asc' | 'price-desc' | 'newest' | 'name';

export interface ProductFilterOptions {
  categoryId?: string;
  badgeId?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  featuredOnly?: boolean;
  sort?: ProductSort;
}

interface AppStateSelectors {
  publishedCategories: Category[];
  activeBadges: Badge[];
  publishedProducts: Product[];
  featuredProducts: Product[];
  getCategoryBySlug: (slug: string) => Category | undefined;
  getCategoryById: (id: string) => Category | undefined;
  getBadgesByIds: (ids: string[]) => Badge[];
  getProductBySlug: (slug: string) => Product | undefined;
  getProductsByCategory: (categoryId: string) => Product[];
  filterProducts: (options?: ProductFilterOptions) => Product[];
}

interface AppStateContextValue {
  state: AdminState;
  setState: Dispatch<SetStateAction<AdminState>>;
  isLoading: boolean;
  error?: string;
  save: () => Promise<void>;
  reset: () => Promise<void>;
  reload: () => Promise<void>;
  selectors: AppStateSelectors;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

function sortProducts(left: Product, right: Product, sort: ProductSort) {
  if (sort === 'price-asc') return left.retailPrice - right.retailPrice;
  if (sort === 'price-desc') return right.retailPrice - left.retailPrice;
  if (sort === 'name') return left.name.localeCompare(right.name, 'ru');
  return Date.parse(right.createdAt) - Date.parse(left.createdAt);
}

function buildSelectors(state: AdminState): AppStateSelectors {
  const publishedCategories = state.categories
    .filter((category) => category.isPublished)
    .sort((left, right) => left.sortOrder - right.sortOrder);
  const activeBadges = state.badges
    .filter((badge) => badge.isActive)
    .sort((left, right) => left.sortOrder - right.sortOrder);
  const publishedProducts = state.products.filter((product) => product.isPublished);
  const featuredProducts = publishedProducts.filter((product) => product.isFeatured);

  const selectors: AppStateSelectors = {
    publishedCategories,
    activeBadges,
    publishedProducts,
    featuredProducts,
    getCategoryBySlug: (slug) => publishedCategories.find((category) => category.slug === slug),
    getCategoryById: (id) => state.categories.find((category) => category.id === id),
    getBadgesByIds: (ids) => activeBadges.filter((badge) => ids.includes(badge.id)),
    getProductBySlug: (slug) => publishedProducts.find((product) => product.slug === slug),
    getProductsByCategory: (categoryId) => publishedProducts.filter((product) => product.categoryId === categoryId),
    filterProducts: (options = {}) => {
      const search = options.search?.trim().toLowerCase();

      return publishedProducts
        .filter((product) => !options.categoryId || product.categoryId === options.categoryId)
        .filter((product) => !options.badgeId || product.badgeIds.includes(options.badgeId))
        .filter((product) => !options.featuredOnly || product.isFeatured)
        .filter((product) => options.minPrice === undefined || product.retailPrice >= options.minPrice)
        .filter((product) => options.maxPrice === undefined || product.retailPrice <= options.maxPrice)
        .filter((product) => {
          if (!search) return true;
          const haystack = [product.name, product.shortDescription, product.description, ...Object.values(product.characteristics)]
            .join(' ')
            .toLowerCase();
          return haystack.includes(search);
        })
        .sort((left, right) => sortProducts(left, right, options.sort ?? 'newest'));
    },
  };

  return selectors;
}

export function AppStateProvider({ children, initialState }: { children: ReactNode; initialState?: AdminState }) {
  const [state, setState] = useState<AdminState>(initialState ?? defaultAdminState);
  const [isLoading, setIsLoading] = useState(!initialState);
  const [error, setError] = useState<string>();
  const selectors = useMemo(() => buildSelectors(state), [state]);

  async function loadState() {
    setIsLoading(true);
    setError(undefined);
    try {
      const response = await fetch('/api/public/state', { cache: 'no-store' });
      if (!response.ok) throw new Error('Не удалось загрузить данные сайта');
      setState(await response.json());
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : 'Не удалось загрузить данные сайта');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!initialState) void loadState();
  }, [initialState]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      setState,
      isLoading,
      error,
      save: async () => {
        const response = await fetch('/api/admin/state', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(state),
        });
        if (!response.ok) throw new Error('Не удалось сохранить изменения');
      },
      reset: async () => {
        const response = await fetch('/api/admin/state', { method: 'DELETE' });
        if (!response.ok) throw new Error('Не удалось сбросить данные');
        setState(await response.json());
      },
      reload: loadState,
      selectors,
    }),
    [error, isLoading, selectors, state],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
}

export function useAppSelectors() {
  return useAppState().selectors;
}
