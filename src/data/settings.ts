import type { ContactSettings, HomePageSettings, SiteSettings } from '../types';

export const siteSettings: SiteSettings = {
  siteTitle: 'Discount Pol',
  defaultSeoTitle: 'Дисконт напольных покрытий',
  defaultSeoDescription:
    'Линолеум, ламинат, кварцвинил и керамогранит по распродажным ценам с понятными розничными и оптовыми ценами.',
};

export const homePageSettings: HomePageSettings = {
  heroImage: '/background-image.webp',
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
  phoneText: '+7 999 999 99 99',
  phoneLink: 'tel:+79999999999',
  whatsappText: 'WhatsApp',
  whatsappLink: 'https://wa.me/79005552144',
  telegramText: 'Telegram',
  telegramLink: 'https://t.me/discountpol',
  address: 'г. Москва, складской проезд, 8',
  workingHours: 'Ежедневно 10:00–20:00',
  email: 'email@mail.ru',
};
