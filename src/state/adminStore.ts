import { badges as seedBadges } from '../data/badges';
import { categories as seedCategories } from '../data/categories';
import { brands as seedBrands, collections as seedCollections } from '../data/hierarchy';
import { products as seedProducts } from '../data/products';
import { contactSettings, homePageSettings, siteSettings } from '../data/settings';
import type { Badge, Brand, Category, Collection, ContactSettings, HomePageSettings, Product, SiteSettings } from '../types';

export interface AdminState {
  site: SiteSettings;
  home: HomePageSettings;
  contacts: ContactSettings;
  categories: Category[];
  brands: Brand[];
  collections: Collection[];
  badges: Badge[];
  products: Product[];
}

export const defaultAdminState: AdminState = {
  site: siteSettings,
  home: homePageSettings,
  contacts: contactSettings,
  categories: seedCategories,
  brands: seedBrands,
  collections: seedCollections,
  badges: seedBadges,
  products: seedProducts,
};
