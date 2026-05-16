import type { ContactSettings, HomePageSettings, SiteSettings } from '../types';

export const siteSettings: SiteSettings = {
  siteTitle: 'Discount Pol',
  defaultSeoTitle: 'Дисконт напольных покрытий',
  defaultSeoDescription:
    'Линолеум, ламинат, кварцвинил и керамогранит по распродажным ценам с понятными розничными и оптовыми ценами.',
};

export const homePageSettings: HomePageSettings = {
  heroImage: 'https://images.unsplash.com/photo-1589229289970-8f8d7290f3dc?auto=format&fit=crop&w=1800&q=80',
  heroImageAlt: 'Образцы напольных покрытий в шоуруме',
  heroTitle: 'Дисконт напольных покрытий',
  heroSubtitle: 'Линолеум, ламинат, кварцвинил и керамогранит по распродажным ценам',
  heroOverlay: 'rgba(21,21,21,0.52)',
  carouselTitle: 'Актуальные распродажи',
  carouselEnabled: true,
  categoryBlockTitle: 'Категории покрытий',
  selectedProductIds: [
    'linoleum-tarkett-force-canasta-3',
    'laminate-quick-step-impressive-oak-natural',
    'spc-alpine-floor-grand-sequoia',
    'porcelain-italon-charme-deluxe-calacatta',
  ],
};

export const contactSettings: ContactSettings = {
  phoneText: '+7 (900) 555-21-44',
  phoneLink: 'tel:+79005552144',
  whatsappText: 'WhatsApp',
  whatsappLink: 'https://wa.me/79005552144',
  telegramText: 'Telegram',
  telegramLink: 'https://t.me/discountpol',
  address: 'г. Москва, складской проезд, 8',
  workingHours: 'Ежедневно 10:00–20:00',
  email: 'sale@discount-pol.example',
};
