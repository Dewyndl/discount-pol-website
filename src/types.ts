export type PriceUnit = 'м2' | 'шт' | 'упаковка' | 'пог. м';

export interface Badge {
  id: string;
  text: string;
  textColor: string;
  backgroundColor: string;
  isActive: boolean;
  sortOrder: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  seoTitle?: string;
  seoDescription?: string;
  isPublished: boolean;
  sortOrder: number;
}

export interface Brand {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  icon?: string;
  isPublished: boolean;
  sortOrder: number;
}

export interface Collection {
  id: string;
  brandId: string;
  name: string;
  slug: string;
  icon?: string;
  isPublished: boolean;
  sortOrder: number;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  sortOrder: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  brandId?: string;
  collectionId?: string;
  shortDescription: string;
  description: string;
  retailPrice: number;
  wholesalePrice?: number;
  priceUnit: PriceUnit;
  squareMetersPerPackage?: number;
  stock?: string;
  characteristics: Record<string, string>;
  badgeIds: string[];
  images: ProductImage[];
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface SiteSettings {
  siteTitle: string;
  logo?: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
}

export interface HomePageSettings {
  heroImage: string;
  heroImageAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  heroOverlay: string;
  carouselTitle: string;
  carouselEnabled: boolean;
  categoryBlockTitle: string;
  selectedProductIds: string[];
}

export interface ContactSettings {
  phoneText: string;
  phoneLink: string;
  whatsappText: string;
  whatsappLink: string;
  telegramText: string;
  telegramLink: string;
  address: string;
  workingHours: string;
  email?: string;
}
