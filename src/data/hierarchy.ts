import type { Brand, Collection } from '../types';

export const brands: Brand[] = [
  { id: 'quick-step', categoryId: 'laminate', name: 'Quick-Step', slug: 'quick-step', isPublished: true, sortOrder: 10 },
  { id: 'egger', categoryId: 'laminate', name: 'Egger', slug: 'egger', isPublished: true, sortOrder: 20 },
  { id: 'alpine-floor', categoryId: 'spc', name: 'Alpine Floor', slug: 'alpine-floor', isPublished: true, sortOrder: 10 },
  { id: 'moduleo', categoryId: 'lvt', name: 'Moduleo', slug: 'moduleo', isPublished: true, sortOrder: 10 },
];

export const collections: Collection[] = [
  { id: 'quick-step-impressive', brandId: 'quick-step', name: 'Impressive', slug: 'impressive', isPublished: true, sortOrder: 10 },
  { id: 'egger-home', brandId: 'egger', name: 'Home', slug: 'home', isPublished: true, sortOrder: 10 },
  { id: 'alpine-floor-grand-sequoia', brandId: 'alpine-floor', name: 'Grand Sequoia', slug: 'grand-sequoia', isPublished: true, sortOrder: 10 },
  { id: 'moduleo-select', brandId: 'moduleo', name: 'Select', slug: 'select', isPublished: true, sortOrder: 10 },
];
