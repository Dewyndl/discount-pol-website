import { useEffect, useMemo, useState } from 'react';

import { BadgeStack } from '../components/BadgeStack';
import { PriceBlock } from '../components/PriceBlock';
import { ProductCard } from '../components/ProductCard';
import { PublicLayout } from '../components/PublicLayout';
import { productPath } from '../router';
import { useAppState } from '../state/AppStateContext';
import { formatMoney, formatPrice, pluralizePackages } from '../utils/format';
import { handleImageFallback } from '../utils/imageFallback';
import { applySeo } from '../utils/seo';

interface ProductPageProps {
  categorySlug: string;
  productSlug: string;
}

export function ProductPage({ categorySlug, productSlug }: ProductPageProps) {
  const {
    state,
    selectors: { getBadgesByIds, getCategoryById, getCategoryBySlug, getProductBySlug, getProductsByCategory },
  } = useAppState();
  const [activeImageId, setActiveImageId] = useState<string>();
  const [area, setArea] = useState('');
  const [packages, setPackages] = useState('');

  const routeCategory = getCategoryBySlug(categorySlug);
  const product = getProductBySlug(productSlug);
  const productCategory = product ? getCategoryById(product.categoryId) : undefined;
  const productBrand = product ? state.brands.find((brand) => brand.id === product.brandId) : undefined;
  const productCollection = product ? state.collections.find((collection) => collection.id === product.collectionId) : undefined;
  const isValidRoute = product && routeCategory && product.categoryId === routeCategory.id;

  const images = useMemo(() => [...(product?.images ?? [])].sort((left, right) => left.sortOrder - right.sortOrder), [product?.images]);
  const activeImage = images.find((image) => image.id === activeImageId) ?? images[0];
  const badges = product ? getBadgesByIds(product.badgeIds) : [];
  const relatedProducts = product ? getProductsByCategory(product.categoryId).filter((item) => item.id !== product.id).slice(0, 3) : [];

  const requestedArea = Number(area.replace(',', '.'));
  const requestedPackages = Math.max(0, Math.floor(Number(packages.replace(',', '.')) || 0));
  const hasPackageCalculator = Boolean(product?.squareMetersPerPackage);
  const packageCount = requestedPackages || (hasPackageCalculator && requestedArea > 0 ? Math.ceil(requestedArea / product!.squareMetersPerPackage!) : 0);
  const calculatedArea = packageCount && product?.squareMetersPerPackage ? packageCount * product.squareMetersPerPackage : 0;
  const calculatedPrice = calculatedArea * (product?.retailPrice ?? 0);
  const calculatedWholesalePrice = product?.wholesalePrice ? calculatedArea * product.wholesalePrice : undefined;

  useEffect(() => {
    if (product) applySeo(`${product.name} — Discount Pol`, product.description || product.shortDescription);
  }, [product]);

  if (!isValidRoute || !product || !productCategory) {
    return (
      <PublicLayout className="product-page">
        <section className="public-layout__container product-page__not-found" role="status">
          <span className="home-page__eyebrow">Товар</span>
          <h1>Товар не найден</h1>
          <p>Позиция могла быть снята с публикации или перенесена в другую категорию.</p>
          <a className="home-page__button home-page__button--primary" href="/catalog/">
            Вернуться в каталог
          </a>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout className="product-page">
      <section className="product-page__hero">
        <div className="public-layout__container product-page__breadcrumbs" aria-label="Навигационная цепочка">
          <a href="/catalog/">Каталог</a>
          <span aria-hidden="true">/</span>
          <a href={`/catalog/${productCategory.slug}/`}>{productCategory.name}</a>
          {productBrand && <><span aria-hidden="true">/</span><span>{productBrand.name}</span></>}
          {productCollection && <><span aria-hidden="true">/</span><span>{productCollection.name}</span></>}
        </div>

        <div className="public-layout__container product-page__intro">
          <div className="product-gallery" aria-label="Галерея товара">
            <div className="product-gallery__main">
              {activeImage ? (
                <img className="product-gallery__image" src={activeImage.url} alt={activeImage.alt} onError={handleImageFallback} />
              ) : (
                <div className="product-gallery__placeholder">Фото скоро появится</div>
              )}
              <BadgeStack badges={badges} className="product-gallery__badges" />
            </div>

            {images.length > 1 && (
              <div className="product-gallery__thumbs" aria-label="Миниатюры товара">
                {images.map((image) => (
                  <button
                    className={`product-gallery__thumb ${activeImage?.id === image.id ? 'product-gallery__thumb--active' : ''}`.trim()}
                    type="button"
                    onClick={() => setActiveImageId(image.id)}
                    aria-label={`Показать фото: ${image.alt}`}
                    key={image.id}
                  >
                    <img src={image.url} alt="" loading="lazy" onError={handleImageFallback} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <article className="product-page__summary">
            <span className="home-page__eyebrow">{[productCategory.name, productBrand?.name, productCollection?.name].filter(Boolean).join(' · ')}</span>
            <h1>{product.name}</h1>
            <p className="product-page__lead">{product.shortDescription}</p>
            {product.stock && <p className="product-page__stock">{product.stock}</p>}
            <PriceBlock product={product} className="product-page__price" />
          </article>
        </div>
      </section>

      <section className="public-layout__container product-page__info" aria-label="Информация о товаре">
        <div className="product-page__details">
          <div className="product-page__panel product-page__description">
            <span className="home-page__eyebrow">Описание</span>
            <h2>О товаре</h2>
            <p>{product.description}</p>
          </div>

          <div className="product-page__panel product-page__characteristics">
            <span className="home-page__eyebrow">Характеристики</span>
            <h2>Параметры</h2>
            <dl>
              {Object.entries(product.characteristics).map(([name, value]) => (
                <div className="product-page__characteristic" key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {hasPackageCalculator && (
          <div className="product-calculator" aria-labelledby="product-calculator-title">
            <div className="product-calculator__content">
              <span className="home-page__eyebrow">Калькулятор</span>
              <h2 id="product-calculator-title">Расчет упаковок</h2>
              <p>
                Введите количество упаковок или нужную площадь — посчитаем метраж и стоимость по {product.squareMetersPerPackage!.toLocaleString('ru-RU')} м².
              </p>
            </div>

            <div className="product-calculator__card">
              <label className="product-calculator__field">
                <span>Количество упаковок</span>
                <input inputMode="numeric" value={packages} onChange={(event) => setPackages(event.target.value)} placeholder="Например, 5" />
              </label>

              <label className="product-calculator__field">
                <span>Площадь, м²</span>
                <input inputMode="decimal" value={area} onChange={(event) => setArea(event.target.value)} placeholder="Например, 24" />
              </label>

              <div className="product-calculator__result" aria-live="polite">
                {packageCount > 0 ? (
                  <>
                    <strong>
                      {packageCount} {pluralizePackages(packageCount)}
                    </strong>
                    <span>{calculatedArea.toLocaleString('ru-RU', { maximumFractionDigits: 3 })} м² к покупке</span>
                    <span>{formatMoney(Math.round(calculatedPrice))} по розничной цене</span>
                    {calculatedWholesalePrice && <span>{formatMoney(Math.round(calculatedWholesalePrice))} по оптовой цене</span>}
                  </>
                ) : (
                  <>
                    <strong>{formatPrice(product.retailPrice, product.priceUnit)}</strong>
                    <span>Укажите площадь, чтобы увидеть расчет.</span>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {relatedProducts.length > 0 && (
        <section className="public-layout__container product-related" aria-labelledby="product-related-title">
          <div className="product-related__header">
            <span className="home-page__eyebrow">Похожие позиции</span>
            <h2 id="product-related-title">Еще из категории «{productCategory.name}»</h2>
          </div>
          <div className="catalog-grid">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard product={relatedProduct} href={productPath(productCategory.slug, relatedProduct.slug)} key={relatedProduct.id} />
            ))}
          </div>
        </section>
      )}
    </PublicLayout>
  );
}
