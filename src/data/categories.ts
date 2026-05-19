import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'linoleum',
    name: 'Линолеум',
    slug: 'linoleum',
    description: 'Практичные рулонные покрытия для квартиры, офиса и торговых помещений.',
    image: '/product-images/linoleum.jpg',
    seoTitle: 'Линолеум со скидкой',
    seoDescription: 'Распродажа линолеума: остатки, оптовые цены и актуальные складские позиции.',
    isPublished: true,
    sortOrder: 10,
  },
  {
    id: 'laminate',
    name: 'Ламинат',
    slug: 'laminate',
    description: 'Ламинат разных классов, цветов и фактур по распродажным ценам.',
    image: '/product-images/laminate.jpg',
    seoTitle: 'Ламинат по акции',
    seoDescription: 'Каталог скидочного ламината с розничными и оптовыми ценами.',
    isPublished: true,
    sortOrder: 20,
  },
  {
    id: 'spc',
    name: 'Кварцвинил / SPC',
    slug: 'spc',
    description: 'Влагостойкий кварцвинил и SPC для кухни, прихожей и коммерческих зон.',
    image: '/product-images/spc.jpg',
    seoTitle: 'Кварцвинил и SPC со скидкой',
    seoDescription: 'Акционные SPC и кварцвиниловые покрытия с понятными характеристиками.',
    isPublished: true,
    sortOrder: 30,
  },
  {
    id: 'porcelain',
    name: 'Керамогранит',
    slug: 'keramogranit',
    description: 'Небольшие партии керамогранита для пола и стен.',
    image: '/product-images/porcelain.jpg',
    seoTitle: 'Керамогранит остатки',
    seoDescription: 'Складские остатки керамогранита по выгодным ценам.',
    isPublished: true,
    sortOrder: 40,
  },
];

export const publishedCategories = categories
  .filter((category) => category.isPublished)
  .sort((left, right) => left.sortOrder - right.sortOrder);

export function getCategoryBySlug(slug: string) {
  return publishedCategories.find((category) => category.slug === slug);
}

export function getCategoryById(id: string) {
  return categories.find((category) => category.id === id);
}
