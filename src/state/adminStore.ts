import { badges as seedBadges } from '../data/badges';
import { categories as seedCategories } from '../data/categories';
import { products as seedProducts } from '../data/products';
import { contactSettings, homePageSettings, siteSettings } from '../data/settings';
import type { Badge, Category, ContactSettings, HomePageSettings, Product, SiteSettings } from '../types';

export interface AdminState {
  site: SiteSettings;
  home: HomePageSettings;
  contacts: ContactSettings;
  categories: Category[];
  badges: Badge[];
  products: Product[];
}

const STORAGE_KEY = 'discount-pol-admin-state';

export const defaultAdminState: AdminState = {
  site: siteSettings,
  home: homePageSettings,
  contacts: contactSettings,
  categories: seedCategories,
  badges: seedBadges,
  products: seedProducts,
};

export function loadAdminState(): AdminState {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultAdminState;

  try {
    return { ...defaultAdminState, ...JSON.parse(raw) };
  } catch {
    return defaultAdminState;
  }
}

export function saveAdminState(state: AdminState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetAdminState() {
  localStorage.removeItem(STORAGE_KEY);
}
