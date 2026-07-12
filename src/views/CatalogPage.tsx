import { useEffect, useMemo, useState, type ReactNode } from 'react';

import { PublicLayout } from '../components/PublicLayout';
import { productPath } from '../router';
import type { Category, Product } from '../types';
import { useAppState, type ProductSort } from '../state/AppStateContext';
import { formatPrice } from '../utils/format';
import { handleImageFallback } from '../utils/imageFallback';
import { applySeo } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

interface CatalogPageProps {
  categorySlug?: string;
}

const sortOptions: Array<{ value: ProductSort; label: string }> = [
  { value: 'newest', label: 'Сначала новые' },
  { value: 'price-asc', label: 'Цена по возрастанию' },
  { value: 'price-desc', label: 'Цена по убыванию' },
  { value: 'name', label: 'По названию' },
];
type FilterOption = string | { value: string; label: string };

const classOptions = ['32', '33', '34'];
const filterOptions = {
  laminate: {
    thickness: ['7 мм', '8 мм', '10 мм', '12 мм'],
  },
  spc: {
    thickness: ['3,5 мм', '4,0 мм', '4,5 мм', '5,0 мм', '6,0 мм', '5,3 мм', '4,1 мм', '4,4 мм', '4,3 мм'],
    protectiveLayer: ['0,3 мм', '0,5 мм'],
    yesNo: ['да', 'нет'],
  },
  lvt: {
    thickness: ['1,85 мм', '2,0 мм', '2,1 мм', '2,5 мм', '2,7 мм', '3,0 мм'],
    protectiveLayer: ['0,3 мм', '0,4 мм', '0,55 мм', '0,7 мм'],
  },
};

function normalizeFilterValue(value?: string) {
  return value?.toLowerCase().replace(/\s+/g, '').replace('.', ',').replace(/,0(?=мм)/g, '') ?? '';
}

function getCharacteristic(product: Product, key: string) {
  const normalizedKey = normalizeFilterValue(key);
  const entry = Object.entries(product.characteristics).find(([name]) => normalizeFilterValue(name) === normalizedKey);
  return entry?.[1];
}

function getProductBrand(product: Product) {
  return getCharacteristic(product, 'бренд') || product.name.split(' ')[0] || 'Без бренда';
}

function getProductCollection(product: Product) {
  return product.name.replace(getProductBrand(product), '').trim() || product.name;
}

export function CatalogPage({ categorySlug }: CatalogPageProps) {
  const {
    selectors: { filterProducts, getCategoryById, publishedCategories, publishedProducts },
  } = useAppState();
  const [sort, setSort] = useState<ProductSort>('newest');
  const [maxPrice, setMaxPrice] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [thicknessFilter, setThicknessFilter] = useState('');
  const [protectiveLayerFilter, setProtectiveLayerFilter] = useState('');
  const [bevelFilter, setBevelFilter] = useState('');
  const [underlayFilter, setUnderlayFilter] = useState('');
  const [requestProduct, setRequestProduct] = useState<Product>();
  const [isRequestSent, setIsRequestSent] = useState(false);

  const currentCategory = categorySlug ? publishedCategories.find((category) => category.slug === categorySlug) : undefined;

  if (categorySlug && !currentCategory) return <NotFoundPage />;

  const filteredProducts = useMemo(
    () => {
      const nextProducts = filterProducts({
        categoryId: currentCategory?.id,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        sort,
      });

      return nextProducts.filter((product) => {
        const matchesClass = !classFilter || normalizeFilterValue(getCharacteristic(product, 'класс')) === normalizeFilterValue(classFilter);
        const matchesThickness = !thicknessFilter || normalizeFilterValue(getCharacteristic(product, 'толщина')) === normalizeFilterValue(thicknessFilter);
        const matchesProtectiveLayer =
          !protectiveLayerFilter || normalizeFilterValue(getCharacteristic(product, 'защитный слой')) === normalizeFilterValue(protectiveLayerFilter);
        const matchesBevel = !bevelFilter || normalizeFilterValue(getCharacteristic(product, 'фаска')) === normalizeFilterValue(bevelFilter);
        const matchesUnderlay = !underlayFilter || normalizeFilterValue(getCharacteristic(product, 'встроенная подложка')) === normalizeFilterValue(underlayFilter);
        return matchesClass && matchesThickness && matchesProtectiveLayer && matchesBevel && matchesUnderlay;
      });
    },
    [classFilter, currentCategory?.id, bevelFilter, filterProducts, maxPrice, protectiveLayerFilter, sort, thicknessFilter, underlayFilter],
  );
  const productsByCategory = useMemo(
    () =>
      publishedCategories.map((category) => {
        const brands = publishedProducts
          .filter((product) => product.categoryId === category.id)
          .reduce<Array<{ name: string; collections: Array<{ name: string; products: Product[] }> }>>((acc, product) => {
            const brandName = getProductBrand(product);
            const collectionName = getProductCollection(product);
            let brand = acc.find((item) => item.name === brandName);
            if (!brand) {
              brand = { name: brandName, collections: [] };
              acc.push(brand);
            }

            const collection = brand.collections.find((item) => item.name === collectionName);
            if (!collection) {
              brand.collections.push({ name: collectionName, products: [product] });
            } else {
              collection.products.push(product);
            }
            return acc;
          }, []);

        return { category, brands };
      }),
    [publishedCategories, publishedProducts],
  );
  const activeFilterType = currentCategory?.slug;

  const title = currentCategory?.name ?? 'Каталог товаров';
  const description =
    currentCategory?.description ?? 'Актуальные складские остатки напольных покрытий, плитки и расходных материалов по скидочным ценам.';

  useEffect(() => {
    applySeo(currentCategory?.seoTitle ?? `${title} — Discount Pol`, currentCategory?.seoDescription ?? description);
  }, [currentCategory?.seoDescription, currentCategory?.seoTitle, description, title]);

  useEffect(() => {
    if (activeFilterType !== 'spc' && activeFilterType !== 'lvt') {
      setProtectiveLayerFilter('');
    }
    if (activeFilterType !== 'spc') {
      setBevelFilter('');
      setUnderlayFilter('');
    }
  }, [activeFilterType]);

  function openRequestForm(product: Product) {
    setRequestProduct(product);
    setIsRequestSent(false);
  }

  function closeRequestForm() {
    setRequestProduct(undefined);
    setIsRequestSent(false);
  }

  function resetFilters() {
    setMaxPrice('');
    setClassFilter('');
    setThicknessFilter('');
    setProtectiveLayerFilter('');
    setBevelFilter('');
    setUnderlayFilter('');
    setSort('newest');
  }

  return (
    <PublicLayout className="catalog-page">
      <section className="public-layout__container catalog-page__content" aria-label="Каталог товаров">
        <div className="catalog-page__shell">
          <aside className="catalog-sidebar" aria-label="Навигация по каталогу">
            <a className={`catalog-sidebar__all ${!currentCategory ? 'is-active' : ''}`.trim()} href="/catalog/">
              Каталог
            </a>
            {productsByCategory.map(({ category, brands }) => (
              <section className="catalog-sidebar__section" key={category.id}>
                <a className={`catalog-sidebar__category ${currentCategory?.id === category.id ? 'is-active' : ''}`.trim()} href={`/catalog/${category.slug}/`}>
                  {category.name}
                </a>
                {brands.map((brand) => (
                  <details className="catalog-sidebar__brand" key={brand.name}>
                    <summary>{category.name} {brand.name}</summary>
                    <div className="catalog-sidebar__collections">
                      {brand.collections.map((collection) => (
                        <a
                          className="catalog-sidebar__collection"
                          href={`/catalog/${category.slug}#product-${collection.products[0].slug}`}
                          key={collection.name}
                        >
                          {collection.name}
                        </a>
                      ))}
                    </div>
                  </details>
                ))}
              </section>
            ))}
          </aside>

          <div className="catalog-page__main">
            <div className="catalog-toolbar" role="search" aria-label="Фильтры каталога">
              <div className="catalog-toolbar__heading">
                <h1>{title}</h1>
                <span aria-live="polite">{filteredProducts.length} товаров</span>
              </div>
            </div>

            <p className="catalog-page__description">{description}</p>

            <div className="catalog-filter-panel" aria-label="Фильтры товаров">
              <FilterGroup title="Фильтры">
                <FilterNumber label="Цена до" placeholder="1500" value={maxPrice} onChange={setMaxPrice} />
                <FilterSelect label="Сортировка" options={sortOptions} value={sort} onChange={(value) => setSort(value as ProductSort)} />
                {activeFilterType === 'laminate' && (
                  <>
                    <FilterSelect label="Класс" options={classOptions} value={classFilter} onChange={setClassFilter} />
                    <FilterSelect label="Толщина" options={filterOptions.laminate.thickness} value={thicknessFilter} onChange={setThicknessFilter} />
                  </>
                )}
                {activeFilterType === 'spc' && (
                  <>
                    <FilterSelect label="Класс" options={classOptions} value={classFilter} onChange={setClassFilter} />
                    <FilterSelect label="Толщина" options={filterOptions.spc.thickness} value={thicknessFilter} onChange={setThicknessFilter} />
                    <FilterSelect label="Защитный слой" options={filterOptions.spc.protectiveLayer} value={protectiveLayerFilter} onChange={setProtectiveLayerFilter} />
                    <FilterSelect label="Фаска" options={filterOptions.spc.yesNo} value={bevelFilter} onChange={setBevelFilter} />
                    <FilterSelect label="Встроенная подложка" options={filterOptions.spc.yesNo} value={underlayFilter} onChange={setUnderlayFilter} />
                  </>
                )}
                {activeFilterType === 'lvt' && (
                  <>
                    <FilterSelect label="Класс" options={classOptions} value={classFilter} onChange={setClassFilter} />
                    <FilterSelect label="Толщина" options={filterOptions.lvt.thickness} value={thicknessFilter} onChange={setThicknessFilter} />
                    <FilterSelect label="Защитный слой" options={filterOptions.lvt.protectiveLayer} value={protectiveLayerFilter} onChange={setProtectiveLayerFilter} />
                  </>
                )}
              </FilterGroup>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="catalog-grid">
                {filteredProducts.map((product) => {
                  const category = getCategoryById(product.categoryId);
                  if (!category) return null;
                  return <CatalogProductCard category={category} onWholesaleRequest={openRequestForm} product={product} key={product.id} />;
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
                    resetFilters();
                  }}
                >
                  Сбросить фильтры
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {requestProduct && (
        <div className="catalog-request" role="dialog" aria-modal="true" aria-labelledby="catalog-request-title">
          <button className="catalog-request__backdrop" type="button" aria-label="Закрыть форму" onClick={closeRequestForm} />
          <form
            className="catalog-request__form"
            onSubmit={(event) => {
              event.preventDefault();
              setIsRequestSent(true);
            }}
          >
            <button className="catalog-request__close" type="button" aria-label="Закрыть" onClick={closeRequestForm}>
              ×
            </button>
            <span className="home-page__eyebrow">Оптовая цена</span>
            <h2 id="catalog-request-title">Запросить условия</h2>
            <p>{requestProduct.name}</p>
            <label>
              Имя
              <input name="name" autoComplete="name" placeholder="Как к вам обращаться" />
            </label>
            <label>
              Телефон
              <input name="phone" type="tel" autoComplete="tel" placeholder="+7" required />
            </label>
            <button className="catalog-request__submit" type="submit">
              Отправить заявку
            </button>
            {isRequestSent && <strong className="catalog-request__success">Заявка подготовлена. Менеджер свяжется с вами.</strong>}
          </form>
        </div>
      )}
    </PublicLayout>
  );
}

function CatalogProductCard({ category, onWholesaleRequest, product }: { category: Category; onWholesaleRequest: (product: Product) => void; product: Product }) {
  const image = [...product.images].sort((left, right) => left.sortOrder - right.sortOrder)[0];
  const brand = getProductBrand(product);
  const collectionDecor = getProductCollection(product);
  const productClass = getCharacteristic(product, 'класс');
  const thickness = getCharacteristic(product, 'толщина');
  const params = [productClass ? `${productClass} класс` : undefined, thickness].filter(Boolean).join(' / ');
  const href = productPath(category.slug, product.slug);

  return (
    <article className="catalog-product-card" id={`product-${product.slug}`}>
      <a className="catalog-product-card__media" href={href} aria-label={product.name}>
        {image ? <img src={image.url} alt={image.alt} loading="lazy" onError={handleImageFallback} /> : <div className="catalog-product-card__placeholder" />}
      </a>
      <div className="catalog-product-card__body">
        <h3>
          <a href={href}>{category.name} {brand}</a>
        </h3>
        <p>{collectionDecor}</p>
        {params && <span className="catalog-product-card__params">{params}</span>}
        <div className="catalog-product-card__price-row">
          <strong className="catalog-product-card__price">{formatPrice(product.retailPrice, product.priceUnit)}</strong>
          <button className="catalog-product-card__wholesale" type="button" onClick={() => onWholesaleRequest(product)}>
            Оптовая цена
          </button>
        </div>
        <a className="catalog-product-card__calculate" href={href}>
          Рассчитать стоимость
        </a>
        <div className="catalog-product-card__actions">
          <a className="catalog-product-card__action catalog-product-card__action--calculate" href={href}>
            В корзину
          </a>
          <button className="catalog-product-card__action catalog-product-card__action--buy" type="button" onClick={() => onWholesaleRequest(product)}>
            Купить
          </button>
        </div>
      </div>
    </article>
  );
}

function FilterGroup({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="catalog-filter-panel__group">
      <h2>{title}</h2>
      <div className="catalog-filter-panel__fields">{children}</div>
    </section>
  );
}

function FilterNumber({ label, onChange, placeholder, value }: { label: string; onChange: (value: string) => void; placeholder?: string; value: string }) {
  return (
    <label className="catalog-filter-panel__field">
      <span>{label}</span>
      <input type="number" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function FilterSelect({ label, onChange, options, value }: { label: string; onChange: (value: string) => void; options: FilterOption[]; value: string }) {
  return (
    <label className="catalog-filter-panel__field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {label !== 'Сортировка' && <option value="">Все</option>}
        {options.map((option) => (
          <option value={typeof option === 'string' ? option : option.value} key={typeof option === 'string' ? option : option.value}>
            {typeof option === 'string' ? option : option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
