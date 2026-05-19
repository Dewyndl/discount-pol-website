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

export const defaultAdminState: AdminState = {
  site: siteSettings,
  home: homePageSettings,
  contacts: contactSettings,
  categories: seedCategories,
  badges: seedBadges,
  products: seedProducts,
};
