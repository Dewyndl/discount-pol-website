import type { Badge } from '../types';

export const badges: Badge[] = [
  {
    id: 'sale',
    text: 'Распродажа',
    textColor: '#FFFFFF',
    backgroundColor: '#F47A1F',
    isActive: true,
    sortOrder: 10,
  },
  {
    id: 'liquidation',
    text: 'Ликвидация',
    textColor: '#FFFFFF',
    backgroundColor: '#151515',
    isActive: true,
    sortOrder: 20,
  },
  {
    id: 'bulk',
    text: 'Опт',
    textColor: '#151515',
    backgroundColor: '#FFD166',
    isActive: true,
    sortOrder: 30,
  },
  {
    id: 'stock-left',
    text: 'Остаток',
    textColor: '#FFFFFF',
    backgroundColor: '#8A2BE2',
    isActive: true,
    sortOrder: 40,
  },
  {
    id: 'new',
    text: 'Новинка',
    textColor: '#FFFFFF',
    backgroundColor: '#2B7A4B',
    isActive: true,
    sortOrder: 50,
  },
  {
    id: 'hit',
    text: 'Хит',
    textColor: '#FFFFFF',
    backgroundColor: '#C0392B',
    isActive: true,
    sortOrder: 60,
  },
  {
    id: 'super-price',
    text: 'Суперцена',
    textColor: '#151515',
    backgroundColor: '#FFE8A3',
    isActive: true,
    sortOrder: 70,
  },
];

export function getBadgesByIds(ids: string[]) {
  return badges
    .filter((badge) => badge.isActive && ids.includes(badge.id))
    .sort((left, right) => left.sortOrder - right.sortOrder);
}
