import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'linoleum',
    name: 'Линолеум',
    slug: 'linoleum',
    description: 'Практичные рулонные покрытия для квартиры, офиса и торговых помещений.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80',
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
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=900&q=80',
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
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80',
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
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=900&q=80',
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
