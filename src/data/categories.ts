import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'laminate',
    name: 'Ламинат',
    slug: 'laminate',
    description: 'Ламинат разных классов, цветов и фактур по распродажным ценам.',
    image: '/product-images/laminate.jpg',
    seoTitle: 'Ламинат по акции',
    seoDescription: 'Каталог скидочного ламината с розничными и оптовыми ценами.',
    isPublished: true,
    sortOrder: 10,
  },
  {
    id: 'spc',
    name: 'SPC',
    slug: 'spc',
    description: 'Влагостойкие SPC-покрытия для кухни, прихожей и коммерческих зон.',
    image: '/product-images/spc.jpg',
    seoTitle: 'SPC со скидкой',
    seoDescription: 'Акционные SPC-покрытия с понятными характеристиками.',
    isPublished: true,
    sortOrder: 20,
  },
  {
    id: 'lvt',
    name: 'LVT',
    slug: 'lvt',
    description: 'Гибкие виниловые LVT-покрытия с актуальными дизайнами под дерево и камень.',
    image: '/product-images/spc.jpg',
    seoTitle: 'LVT со скидкой',
    seoDescription: 'Распродажа LVT-покрытий с розничными и оптовыми ценами.',
    isPublished: true,
    sortOrder: 30,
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
