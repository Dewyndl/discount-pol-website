import { MapPin, Mail, Clock } from 'lucide-react';

import { ProductCard } from '../components/ProductCard';
import { PublicLayout } from '../components/PublicLayout';
import { publishedCategories } from '../data/categories';
import { getFeaturedProducts } from '../data/products';
import { contactSettings, homePageSettings } from '../data/settings';
import type { Product } from '../types';

const featuredProducts = getFeaturedProducts();
const selectedProducts = homePageSettings.selectedProductIds
  .map((id) => featuredProducts.find((product) => product.id === id))
  .filter((product): product is Product => Boolean(product));
const carouselProducts = selectedProducts.length ? selectedProducts : featuredProducts;

export function HomePage() {
  const marqueeProducts = [...carouselProducts, ...carouselProducts];

  return (
    <PublicLayout className="home-page">
      <section className="home-hero" aria-label="Главный баннер">
        <img className="home-hero__image" src={homePageSettings.heroImage} alt={homePageSettings.heroImageAlt} />
        <div className="home-hero__overlay" style={{ background: homePageSettings.heroOverlay }} />
        <div className="public-layout__container home-hero__content">
          <span className="home-page__eyebrow">Складские остатки · розница и опт</span>
          <h1>{homePageSettings.heroTitle}</h1>
          <p>{homePageSettings.heroSubtitle}</p>
          <div className="home-hero__actions">
            <a className="home-page__button home-page__button--primary" href="#featured-products">
              Смотреть распродажу
            </a>
            <a className="home-page__button home-page__button--ghost" href={contactSettings.phoneLink}>
              {contactSettings.phoneText}
            </a>
          </div>
        </div>
      </section>

      <section className="public-layout__container home-section home-categories" aria-labelledby="home-categories-title">
        <div className="home-section__header">
          <span className="home-page__eyebrow">Каталог</span>
          <h2 id="home-categories-title">{homePageSettings.categoryBlockTitle}</h2>
          <p>Подберите покрытие под задачу: от практичного линолеума до керамогранита ограниченными партиями.</p>
        </div>

        <div className="home-categories__grid">
          {publishedCategories.map((category) => (
            <a className="home-category-card" href={`#${category.slug}`} key={category.id}>
              {category.image && <img className="home-category-card__image" src={category.image} alt="" loading="lazy" />}
              <span className="home-category-card__shade" />
              <span className="home-category-card__content">
                <strong>{category.name}</strong>
                <span>{category.description}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {homePageSettings.carouselEnabled && carouselProducts.length > 0 && (
        <section className="home-section home-products" id="featured-products" aria-labelledby="home-products-title">
          <div className="public-layout__container home-section__header home-products__header">
            <span className="home-page__eyebrow">В наличии сегодня</span>
            <h2 id="home-products-title">{homePageSettings.carouselTitle}</h2>
            <p>Автоматическая витрина популярных позиций: цены, остатки и быстрые контакты для заказа.</p>
          </div>

          <div className="home-products__rail" aria-label="Избранные товары">
            <div className="home-products__track">
              {marqueeProducts.map((product, index) => (
                <ProductCard product={product} className="home-products__card" key={`${product.id}-${index}`} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="public-layout__container home-section home-contacts" aria-labelledby="home-contacts-title">
        <div className="home-contacts__card">
          <div>
            <span className="home-page__eyebrow">Связаться</span>
            <h2 id="home-contacts-title">Забронируем нужный остаток и уточним доставку</h2>
            <p>Напишите или позвоните — менеджер проверит актуальное количество, партию и оптовую цену.</p>
          </div>

          <div className="home-contacts__details" aria-label="Контактная информация">
            <a href={contactSettings.phoneLink}>{contactSettings.phoneText}</a>
            <a href={contactSettings.whatsappLink} target="_blank" rel="noreferrer">
              {contactSettings.whatsappText}
            </a>
            <a href={contactSettings.telegramLink} target="_blank" rel="noreferrer">
              {contactSettings.telegramText}
            </a>
            {contactSettings.email && (
              <a href={`mailto:${contactSettings.email}`}>
                <Mail aria-hidden="true" size={18} />
                {contactSettings.email}
              </a>
            )}
            <span>
              <MapPin aria-hidden="true" size={18} />
              {contactSettings.address}
            </span>
            <span>
              <Clock aria-hidden="true" size={18} />
              {contactSettings.workingHours}
            </span>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
