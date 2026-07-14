import type { Product } from '../types';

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

export const products: Product[] = [
  {
    id: 'laminate-quick-step-impressive-oak-natural',
    name: 'Quick-Step Impressive Дуб натуральный',
    slug: 'quick-step-impressive-oak-natural',
    categoryId: 'laminate',
    brandId: 'quick-step',
    collectionId: 'quick-step-impressive',
    shortDescription: 'Влагостойкий ламинат 32 класса с выразительной фактурой дуба.',
    description: 'Коллекция с фаской и влагозащитой HydroSeal. Хороший выбор для гостиной, кухни-столовой и прихожей.',
    retailPrice: 1590,
    wholesalePrice: 1450,
    priceUnit: 'м2',
    squareMetersPerPackage: 1.835,
    stock: 'В наличии 57 упаковок',
    characteristics: { бренд: 'Quick-Step', класс: '32', толщина: '8 мм', фаска: '4V', упаковка: '1,835 м²' },
    badgeIds: ['sale', 'bulk'],
    images: [
      { id: 'img-3', url: '/product-images/laminate.jpg', alt: 'Ламинат Quick-Step Impressive Дуб натуральный', sortOrder: 10 },
      { id: 'img-3-room', url: '/product-images/laminate.jpg', alt: 'Ламинат Quick-Step в интерьере', sortOrder: 20 },
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-05-18T09:00:00.000Z',
  },
  {
    id: 'laminate-egger-home-dub-soria',
    name: 'Egger Home Дуб Сория серый',
    slug: 'egger-home-dub-soria-grey',
    categoryId: 'laminate',
    brandId: 'egger',
    collectionId: 'egger-home',
    shortDescription: 'Практичный серый ламинат для современного интерьера.',
    description: 'Ламинат 33 класса с матовой поверхностью и устойчивостью к бытовым нагрузкам. Цена снижена на партию.',
    retailPrice: 990,
    wholesalePrice: 900,
    priceUnit: 'м2',
    squareMetersPerPackage: 1.994,
    stock: 'В наличии 31 упаковка',
    characteristics: { бренд: 'Egger', класс: '33', толщина: '8 мм', замок: 'Click', упаковка: '1,994 м²' },
    badgeIds: ['liquidation', 'bulk'],
    images: [{ id: 'img-4', url: '/product-images/laminate.jpg', alt: 'Ламинат Egger Home Дуб Сория серый', sortOrder: 10 }],
    isPublished: true,
    isFeatured: false,
    createdAt: '2026-05-03T09:00:00.000Z',
  },
  {
    id: 'spc-alpine-floor-grand-sequoia',
    name: 'Alpine Floor Grand Sequoia ECO 11-7',
    slug: 'alpine-floor-grand-sequoia-eco-11-7',
    categoryId: 'spc',
    brandId: 'alpine-floor',
    collectionId: 'alpine-floor-grand-sequoia',
    shortDescription: 'SPC-плитка под темное дерево для влажных зон и коммерции.',
    description: 'Жесткая каменно-полимерная основа, стабильная геометрия и 100% влагостойкость. Можно укладывать на теплый пол.',
    retailPrice: 2190,
    wholesalePrice: 1990,
    priceUnit: 'м2',
    squareMetersPerPackage: 2.245,
    stock: 'В наличии 24 упаковки',
    characteristics: {
      бренд: 'Alpine Floor',
      тип: 'SPC',
      класс: '33',
      толщина: '4 мм',
      'защитный слой': '0,3 мм',
      фаска: 'да',
      'встроенная подложка': 'нет',
      упаковка: '2,245 м²',
    },
    badgeIds: ['new', 'hit'],
    images: [
      { id: 'img-5', url: '/product-images/spc.jpg', alt: 'SPC Alpine Floor Grand Sequoia', sortOrder: 10 },
      { id: 'img-5-detail', url: '/product-images/spc.jpg', alt: 'Деталь SPC покрытия Alpine Floor', sortOrder: 20 },
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-05-25T09:00:00.000Z',
  },
  {
    id: 'lvt-moduleo-select-oak',
    name: 'Moduleo Select Дуб натуральный',
    slug: 'moduleo-select-oak-natural',
    categoryId: 'lvt',
    brandId: 'moduleo',
    collectionId: 'moduleo-select',
    shortDescription: 'LVT-плитка под натуральный дуб для жилых и коммерческих помещений.',
    description: 'Гибкое виниловое покрытие с защитным слоем для ежедневных нагрузок. Подходит для кухни, гостиной и офиса.',
    retailPrice: 1790,
    wholesalePrice: 1650,
    priceUnit: 'м2',
    squareMetersPerPackage: 3.34,
    stock: 'В наличии 28 упаковок',
    characteristics: { бренд: 'Moduleo', тип: 'LVT', класс: '33', толщина: '2,5 мм', 'защитный слой': '0,55 мм', упаковка: '3,34 м²' },
    badgeIds: ['super-price', 'bulk'],
    images: [{ id: 'img-7', url: '/product-images/spc.jpg', alt: 'LVT Moduleo Select Дуб натуральный', sortOrder: 10 }],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-05-10T09:00:00.000Z',
  },
];

export function getPublishedProducts() {
  return products.filter((product) => product.isPublished);
}

export function getFeaturedProducts() {
  return getPublishedProducts().filter((product) => product.isFeatured);
}

export function getProductsByCategory(categoryId: string) {
  return getPublishedProducts().filter((product) => product.categoryId === categoryId);
}

export function getProductBySlug(slug: string) {
  return getPublishedProducts().find((product) => product.slug === slug);
}

export function filterProducts(options: ProductFilterOptions = {}) {
  const search = options.search?.trim().toLowerCase();

  return getPublishedProducts()
    .filter((product) => !options.categoryId || product.categoryId === options.categoryId)
    .filter((product) => !options.badgeId || product.badgeIds.includes(options.badgeId))
    .filter((product) => !options.featuredOnly || product.isFeatured)
    .filter((product) => options.minPrice === undefined || product.retailPrice >= options.minPrice)
    .filter((product) => options.maxPrice === undefined || product.retailPrice <= options.maxPrice)
    .filter((product) => {
      if (!search) return true;
      const haystack = [product.name, product.shortDescription, product.description, ...Object.values(product.characteristics)].join(' ').toLowerCase();
      return haystack.includes(search);
    })
    .sort((left, right) => sortProducts(left, right, options.sort ?? 'newest'));
}

function sortProducts(left: Product, right: Product, sort: ProductSort) {
  if (sort === 'price-asc') return left.retailPrice - right.retailPrice;
  if (sort === 'price-desc') return right.retailPrice - left.retailPrice;
  if (sort === 'name') return left.name.localeCompare(right.name, 'ru');
  return Date.parse(right.createdAt) - Date.parse(left.createdAt);
}
