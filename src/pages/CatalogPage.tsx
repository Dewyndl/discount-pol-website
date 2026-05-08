import { useMemo, useState } from 'react';

import { ProductCard } from '../components/ProductCard';
import { PublicLayout } from '../components/PublicLayout';
import { badges } from '../data/badges';
import { getCategoryById, publishedCategories } from '../data/categories';
import { filterProducts, type ProductSort } from '../data/products';
import { productPath } from '../router';

interface CatalogPageProps {
  categorySlug?: string;
}

const activeBadges = badges
  .filter((badge) => badge.isActive)
  .sort((left, right) => left.sortOrder - right.sortOrder);

const sortOptions: Array<{ value: ProductSort; label: string }> = [
  { value: 'newest', label: 'Сначала новые' },
  { value: 'price-asc', label: 'Цена по возрастанию' },
  { value: 'price-desc', label: 'Цена по убыванию' },
  { value: 'name', label: 'По названию' },
];

export function CatalogPage({ categorySlug }: CatalogPageProps) {
  const [search, setSearch] = useState('');
  const [badgeId, setBadgeId] = useState('');
  const [sort, setSort] = useState<ProductSort>('newest');

  const currentCategory = categorySlug ? publishedCategories.find((category) => category.slug === categorySlug) : undefined;
  const filteredProducts = useMemo(
    () =>
      filterProducts({
        categoryId: currentCategory?.id,
        badgeId: badgeId || undefined,
        search,
        sort,
      }),
    [badgeId, currentCategory?.id, search, sort],
  );

  const title = currentCategory?.name ?? 'Каталог товаров';
  const description =
    currentCategory?.description ?? 'Актуальные складские остатки напольных покрытий, плитки и расходных материалов по скидочным ценам.';

  return (
    <PublicLayout className="catalog-page">
      <section className="catalog-hero">
        <div className="public-layout__container catalog-hero__inner">
          <span className="home-page__eyebrow">Каталог</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <section className="public-layout__container catalog-page__content" aria-label="Каталог товаров">
        <nav className="catalog-category-nav" aria-label="Категории каталога">
          <a className={`catalog-category-nav__link ${!currentCategory ? 'catalog-category-nav__link--active' : ''}`.trim()} href="/catalog/">
            Все товары
          </a>
          {publishedCategories.map((category) => (
            <a
              className={`catalog-category-nav__link ${currentCategory?.id === category.id ? 'catalog-category-nav__link--active' : ''}`.trim()}
              href={`/catalog/${category.slug}/`}
              key={category.id}
            >
              {category.name}
            </a>
          ))}
        </nav>

        <div className="catalog-controls" role="search" aria-label="Фильтры каталога">
          <label className="catalog-controls__field catalog-controls__field--search">
            <span>Поиск</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Название, бренд, характеристика"
            />
          </label>

          <label className="catalog-controls__field">
            <span>Бейдж</span>
            <select value={badgeId} onChange={(event) => setBadgeId(event.target.value)}>
              <option value="">Все бейджи</option>
              {activeBadges.map((badge) => (
                <option value={badge.id} key={badge.id}>
                  {badge.text}
                </option>
              ))}
            </select>
          </label>

          <label className="catalog-controls__field">
            <span>Сортировка</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as ProductSort)}>
              {sortOptions.map((option) => (
                <option value={option.value} key={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="catalog-page__summary" aria-live="polite">
          Найдено товаров: <strong>{filteredProducts.length}</strong>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="catalog-grid">
            {filteredProducts.map((product) => {
              const category = getCategoryById(product.categoryId);
              return <ProductCard product={product} href={category ? productPath(category.slug, product.slug) : undefined} key={product.id} />;
            })}
          </div>
        ) : (
          <div className="catalog-empty" role="status">
            <h2>Товары не найдены</h2>
            <p>Попробуйте изменить поисковый запрос, выбрать другой бейдж или перейти в другую категорию.</p>
            <button
              className="catalog-empty__button"
              type="button"
              onClick={() => {
                setSearch('');
                setBadgeId('');
                setSort('newest');
              }}
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
