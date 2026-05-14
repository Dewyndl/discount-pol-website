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
    id: 'linoleum-tarkett-force-canasta-3',
    name: 'Tarkett Force Canasta 3',
    slug: 'tarkett-force-canasta-3',
    categoryId: 'linoleum',
    shortDescription: 'Полукоммерческий линолеум под светлую доску для кухни и коридора.',
    description: 'Износостойкое покрытие с защитным слоем 0,6 мм. Подходит для квартиры, офиса и небольших торговых зон.',
    retailPrice: 690,
    wholesalePrice: 620,
    priceUnit: 'м2',
    stock: 'В наличии 86 м²',
    characteristics: { бренд: 'Tarkett', класс: '33', толщина: '2,5 мм', 'защитный слой': '0,6 мм', ширина: '3 м' },
    badgeIds: ['sale', 'hit'],
    images: [{ id: 'img-1', url: 'https://images.unsplash.com/photo-1585497209885-4a63a08884f9?auto=format&fit=crop&w=900&q=80', alt: 'Линолеум Tarkett Force Canasta 3', sortOrder: 10 }],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-05-21T09:00:00.000Z',
  },
  {
    id: 'laminate-quick-step-impressive-oak-natural',
    name: 'Quick-Step Impressive Дуб натуральный',
    slug: 'quick-step-impressive-oak-natural',
    categoryId: 'laminate',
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
      { id: 'img-3', url: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=900&q=80', alt: 'Ламинат Quick-Step Impressive Дуб натуральный', sortOrder: 10 },
      { id: 'img-3-room', url: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=80', alt: 'Ламинат Quick-Step в интерьере', sortOrder: 20 },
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
    shortDescription: 'Практичный серый ламинат для современного интерьера.',
    description: 'Ламинат 33 класса с матовой поверхностью и устойчивостью к бытовым нагрузкам. Цена снижена на партию.',
    retailPrice: 990,
    wholesalePrice: 900,
    priceUnit: 'м2',
    squareMetersPerPackage: 1.994,
    stock: 'В наличии 31 упаковка',
    characteristics: { бренд: 'Egger', класс: '33', толщина: '8 мм', замок: 'Click', упаковка: '1,994 м²' },
    badgeIds: ['liquidation', 'bulk'],
    images: [{ id: 'img-4', url: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80', alt: 'Ламинат Egger Home Дуб Сория серый', sortOrder: 10 }],
    isPublished: true,
    isFeatured: false,
    createdAt: '2026-05-03T09:00:00.000Z',
  },
  {
    id: 'spc-alpine-floor-grand-sequoia',
    name: 'Alpine Floor Grand Sequoia ECO 11-7',
    slug: 'alpine-floor-grand-sequoia-eco-11-7',
    categoryId: 'spc',
    shortDescription: 'SPC-плитка под темное дерево для влажных зон и коммерции.',
    description: 'Жесткая каменно-полимерная основа, стабильная геометрия и 100% влагостойкость. Можно укладывать на теплый пол.',
    retailPrice: 2190,
    wholesalePrice: 1990,
    priceUnit: 'м2',
    squareMetersPerPackage: 2.245,
    stock: 'В наличии 24 упаковки',
    characteristics: { бренд: 'Alpine Floor', тип: 'SPC', толщина: '4 мм', 'защитный слой': '0,3 мм', упаковка: '2,245 м²' },
    badgeIds: ['new', 'hit'],
    images: [
      { id: 'img-5', url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80', alt: 'SPC Alpine Floor Grand Sequoia', sortOrder: 10 },
      { id: 'img-5-detail', url: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=900&q=80', alt: 'Деталь SPC покрытия Alpine Floor', sortOrder: 20 },
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-05-25T09:00:00.000Z',
  },
  {
    id: 'porcelain-italon-charme-deluxe-calacatta',
    name: 'Italon Charme Deluxe Calacatta 60×60',
    slug: 'italon-charme-deluxe-calacatta-60x60',
    categoryId: 'porcelain',
    shortDescription: 'Глянцевый керамогранит под белый мрамор для пола и стен.',
    description: 'Ректификат 60×60 см с выразительными прожилками. Подходит для ванной, холла и кухонного фартука.',
    retailPrice: 1890,
    wholesalePrice: 1750,
    priceUnit: 'м2',
    squareMetersPerPackage: 1.44,
    stock: 'В наличии 39 коробок',
    characteristics: { бренд: 'Italon', размер: '60×60 см', поверхность: 'глянцевая', ректификат: 'да', упаковка: '1,44 м²' },
    badgeIds: ['super-price', 'bulk'],
    images: [{ id: 'img-7', url: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=900&q=80', alt: 'Керамогранит Italon Calacatta 60×60', sortOrder: 10 }],
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-05-10T09:00:00.000Z',
  },
  {
    id: 'porcelain-kerama-marazzi-woodstyle',
    name: 'Kerama Marazzi Вудстайл 20×80',
    slug: 'kerama-marazzi-woodstyle-20x80',
    categoryId: 'porcelain',
    shortDescription: 'Матовый керамогранит под доску для прихожей и террасы.',
    description: 'Устойчивая плитка с древесной текстурой, не боится влаги и перепадов температуры. Остаток одной партии.',
    retailPrice: 1390,
    priceUnit: 'м2',
    squareMetersPerPackage: 1.28,
    stock: 'Остаток 22 коробки',
    characteristics: { бренд: 'Kerama Marazzi', размер: '20×80 см', поверхность: 'матовая', назначение: 'пол/стены', упаковка: '1,28 м²' },
    badgeIds: ['stock-left', 'liquidation'],
    images: [{ id: 'img-8', url: 'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=900&q=80', alt: 'Керамогранит Kerama Marazzi Вудстайл 20×80', sortOrder: 10 }],
    isPublished: true,
    isFeatured: false,
    createdAt: '2026-04-22T09:00:00.000Z',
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
