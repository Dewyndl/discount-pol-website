import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import type { AdminState } from '../state/adminStore';
import { useAppState } from '../state/AppStateContext';
import type { Badge, Brand, Category, Collection, ContactSettings, HomePageSettings, Product } from '../types';

type Tab = 'products' | 'categories' | 'brands' | 'collections' | 'badges' | 'contacts' | 'home';

const tabs: Array<{ id: Tab; label: string }> = [
  { id: 'products', label: 'Товары' },
  { id: 'categories', label: 'Категории' },
  { id: 'brands', label: 'Бренды' },
  { id: 'collections', label: 'Коллекции' },
  { id: 'badges', label: 'Бейджи' },
  { id: 'contacts', label: 'Контакты' },
  { id: 'home', label: 'Главная' },
];

function asNumber(value: string, fallback = 0) {
  const next = Number(value.replace(',', '.'));
  return Number.isFinite(next) ? next : fallback;
}

function splitList(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseCharacteristics(value: string) {
  return value.split('\n').reduce<Record<string, string>>((result, row) => {
    const [key, ...rest] = row.split(':');
    if (key?.trim() && rest.length) result[key.trim()] = rest.join(':').trim();
    return result;
  }, {});
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

function Field({ className = '', label, children }: { className?: string; label: string; children: React.ReactNode }) {
  return (
    <label className={`admin-field ${className}`.trim()}>
      <span>{label}</span>
      {children}
    </label>
  );
}

async function uploadAdminImage(file: File) {

  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('/api/admin/upload', {
    method: 'POST',
    body: formData,
  });

  const data = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!response.ok || !data.url) throw new Error(data.error ?? 'Не удалось загрузить изображение');

  return data.url;
}

function LoginGate({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    setIsSubmitting(false);
    if (response.ok) {
      onLogin();
      return;
    }

    setError('Неверный пароль.');
  }

  return (
    <main className="admin-page admin-page--login">
      <form className="admin-login" onSubmit={submit}>
        <p className="admin-kicker">Discount Pol</p>
        <h1>Вход в админ-панель</h1>
        <p>Панель управления сохраняет изменения на сервере.</p>
        <Field label="Пароль">
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoFocus />
        </Field>
        {error && <strong className="admin-error">{error}</strong>}
        <button className="admin-button admin-button--primary" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Входим...' : 'Войти'}
        </button>
      </form>
    </main>
  );
}

function ProductsTab({ state, setState }: { state: AdminState; setState: (state: AdminState) => void }) {
  const [selectedId, setSelectedId] = useState(state.products[0]?.id ?? '');
  const [uploadMessage, setUploadMessage] = useState('');
  const [newBadgeText, setNewBadgeText] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const product = state.products.find((item) => item.id === selectedId) ?? state.products[0];

  useEffect(() => {
    if (!state.products.some((item) => item.id === selectedId)) setSelectedId(state.products[0]?.id ?? '');
  }, [selectedId, state.products]);

  function patchProduct(patch: Partial<Product>) {
    if (!product) return;
    setState({ ...state, products: state.products.map((item) => (item.id === product.id ? { ...item, ...patch } : item)) });
  }

  function patchProductName(name: string) {
    const image = product?.images[0];
    const patch: Partial<Product> = {
      name,
      slug: slugify(name),
    };

    if (image) patch.images = [{ ...image, alt: name }];
    patchProduct(patch);
  }

  function toggleBadge(badgeId: string) {
    if (!product) return;
    patchProduct({
      badgeIds: product.badgeIds.includes(badgeId)
        ? product.badgeIds.filter((id) => id !== badgeId)
        : [...product.badgeIds, badgeId],
    });
  }

  function createAndAttachBadge() {
    if (!product) return;
    const text = newBadgeText.trim();
    if (!text) return;

    const id = `badge-${Date.now()}`;
    const nextBadge: Badge = {
      id,
      text,
      textColor: '#FFFFFF',
      backgroundColor: '#F47A1F',
      isActive: true,
      sortOrder: state.badges.length * 10 + 10,
    };

    setState({
      ...state,
      badges: [...state.badges, nextBadge],
      products: state.products.map((item) => (item.id === product.id ? { ...item, badgeIds: [...item.badgeIds, id] } : item)),
    });
    setNewBadgeText('');
  }

  async function uploadProductImages(files?: FileList | null) {
    if (!product || !files?.length) return;
    setUploadMessage('Загружаем изображения...');

    try {
      const uploadedImages = await Promise.all(Array.from(files).map(async (file, index) => ({
        id: `${product.id}-image-${Date.now()}-${index}`,
        url: await uploadAdminImage(file),
        alt: product.name,
        sortOrder: (product.images.length + index + 1) * 10,
      })));
      patchProduct({ images: [...product.images, ...uploadedImages] });
      setUploadMessage('Изображения загружены');
    } catch (error) {
      setUploadMessage(error instanceof Error ? error.message : 'Не удалось загрузить изображения');
    }
  }

  function patchProductImage(imageId: string, url: string) {
    patchProduct({ images: product.images.map((image) => (image.id === imageId ? { ...image, url, alt: product.name } : image)) });
  }

  function addImageUrl() {
    const nextImage = {
      id: `${product.id}-image-${Date.now()}`,
      url: '',
      alt: product.name,
      sortOrder: (product.images.length + 1) * 10,
    };

    patchProduct({ images: [...product.images, nextImage] });
  }

  function removeProductImage(imageId: string) {
    patchProduct({ images: product.images.filter((image) => image.id !== imageId) });
  }

  function addProduct() {
    const id = `product-${Date.now()}`;
    const nextProduct: Product = {
      id,
      name: 'Новая позиция',
      slug: slugify(id),
      categoryId: state.categories[0]?.id ?? 'laminate',
      brandId: state.brands.find((brand) => brand.categoryId === state.categories[0]?.id)?.id,
      collectionId: state.collections.find((collection) => collection.brandId === state.brands.find((brand) => brand.categoryId === state.categories[0]?.id)?.id)?.id,
      shortDescription: 'Краткое описание товара',
      description: 'Подробное описание позиции для карточки товара.',
      retailPrice: 0,
      priceUnit: 'м2',
      characteristics: {},
      badgeIds: [],
      images: [],
      isPublished: false,
      isFeatured: false,
      createdAt: new Date().toISOString(),
    };

    setState({ ...state, products: [nextProduct, ...state.products] });
    setSelectedId(id);
  }

  function removeProduct() {
    if (!product) return;
    setState({ ...state, products: state.products.filter((item) => item.id !== product.id) });
  }

  if (!product) return <EmptyState title="Товаров пока нет" />;

  return (
    <section className="admin-grid admin-grid--editor">
      <aside className="admin-list">
        <button className="admin-list__create" onClick={addProduct} type="button">
          + Добавить товар
        </button>
        {state.products.map((item) => (
          <button className={item.id === product.id ? 'is-selected' : ''} key={item.id} onClick={() => setSelectedId(item.id)} type="button">
            <strong>{item.name}</strong>
            <span>{item.retailPrice} ₽ / м2</span>
          </button>
        ))}
      </aside>
      <div className={`admin-card admin-form-grid ${isPreviewOpen ? 'admin-form-grid--with-preview' : ''}`.trim()}>
        <div className="admin-form-grid__full admin-inline-actions">
          <button className="admin-button" onClick={() => setIsPreviewOpen((value) => !value)} type="button">
            {isPreviewOpen ? 'Скрыть превью' : 'Превью карточки'}
          </button>
          <button className="admin-button" onClick={removeProduct} type="button">Удалить товар</button>
        </div>
        {isPreviewOpen && (
          <aside className="admin-card-preview" aria-label="Превью карточки товара">
            <ProductCard product={product} />
            <span className="admin-help">Превью показывает, как карточка будет выглядеть в каталоге.</span>
          </aside>
        )}
        <Field label="Название">
          <input value={product.name} onChange={(event) => patchProductName(event.target.value)} />
          <span className="admin-help">Slug создается автоматически: {product.slug}</span>
        </Field>
        <Field label="Категория">
          <select value={product.categoryId} onChange={(event) => {
            const categoryId = event.target.value;
            const brandId = state.brands.find((brand) => brand.categoryId === categoryId)?.id;
            const collectionId = state.collections.find((collection) => collection.brandId === brandId)?.id;
            patchProduct({ categoryId, brandId, collectionId });
          }}>
            {state.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </Field>
        <Field label="Бренд">
          <select value={product.brandId ?? ''} onChange={(event) => {
            const brandId = event.target.value || undefined;
            patchProduct({ brandId, collectionId: state.collections.find((collection) => collection.brandId === brandId)?.id });
          }}>
            <option value="">Не выбран</option>
            {state.brands.filter((brand) => brand.categoryId === product.categoryId).map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}
          </select>
        </Field>
        <Field label="Коллекция">
          <select value={product.collectionId ?? ''} onChange={(event) => patchProduct({ collectionId: event.target.value || undefined })}>
            <option value="">Не выбрана</option>
            {state.collections.filter((collection) => collection.brandId === product.brandId).map((collection) => <option key={collection.id} value={collection.id}>{collection.name}</option>)}
          </select>
        </Field>
        <Field label="Розничная цена">
          <input type="number" value={product.retailPrice} onChange={(event) => patchProduct({ retailPrice: asNumber(event.target.value) })} />
          <span className="admin-help">Цена указывается за м²</span>
        </Field>
        <Field label="Оптовая цена">
          <input type="number" value={product.wholesalePrice ?? ''} onChange={(event) => patchProduct({ wholesalePrice: event.target.value ? asNumber(event.target.value) : undefined })} />
        </Field>
        <Field className="admin-field--compact" label="Остаток">
          <input value={product.stock ?? ''} onChange={(event) => patchProduct({ stock: event.target.value })} />
        </Field>
        <Field label="Бейджи">
          <div className="admin-badge-select">
            <div className="admin-badge-select__chips">
              {state.badges.map((badge) => (
                <button
                  className={product.badgeIds.includes(badge.id) ? 'is-selected' : ''}
                  key={badge.id}
                  onClick={() => toggleBadge(badge.id)}
                  style={{ backgroundColor: product.badgeIds.includes(badge.id) ? badge.backgroundColor : undefined, color: product.badgeIds.includes(badge.id) ? badge.textColor : undefined }}
                  type="button"
                >
                  {badge.text}
                </button>
              ))}
            </div>
            <div className="admin-badge-select__create">
              <input placeholder="Новый бейдж" value={newBadgeText} onChange={(event) => setNewBadgeText(event.target.value)} />
              <button className="admin-button" onClick={createAndAttachBadge} type="button">Создать</button>
            </div>
          </div>
        </Field>
        <Field label="Изображения">
          <div className="admin-image-picker">
            <label className="admin-button admin-upload-button">
              Выбрать с устройства
              <input multiple type="file" accept="image/*" onChange={(event) => void uploadProductImages(event.target.files)} />
            </label>
            <button className="admin-button" onClick={addImageUrl} type="button">Добавить URL</button>
            {product.images.map((image, index) => (
              <div className="admin-image-picker__item" key={image.id}>
                {image.url && <img alt={image.alt || product.name} src={image.url} />}
                <input placeholder={`URL изображения ${index + 1}`} value={image.url} onChange={(event) => patchProductImage(image.id, event.target.value)} />
                <button className="admin-button" onClick={() => removeProductImage(image.id)} type="button">Удалить</button>
              </div>
            ))}
            {uploadMessage && <span className="admin-help">{uploadMessage}</span>}
          </div>
        </Field>
        <Field className="admin-field--compact" label="м² в упаковке">
          <input type="number" step="0.001" value={product.squareMetersPerPackage ?? ''} onChange={(event) => patchProduct({ squareMetersPerPackage: event.target.value ? asNumber(event.target.value) : undefined })} />
        </Field>
        <Field label="Характеристики (ключ: значение)">
          <textarea value={Object.entries(product.characteristics).map(([key, value]) => `${key}: ${value}`).join('\n')} onChange={(event) => patchProduct({ characteristics: parseCharacteristics(event.target.value) })} />
        </Field>
        <Field label="Краткое описание">
          <textarea value={product.shortDescription} onChange={(event) => patchProduct({ shortDescription: event.target.value })} />
        </Field>
        <Field label="Описание">
          <textarea value={product.description} onChange={(event) => patchProduct({ description: event.target.value })} />
        </Field>
        <Field label="Опубликован">
          <input type="checkbox" checked={product.isPublished} onChange={(event) => patchProduct({ isPublished: event.target.checked })} />
        </Field>
        <Field label="На главной">
          <input type="checkbox" checked={product.isFeatured} onChange={(event) => patchProduct({ isFeatured: event.target.checked })} />
        </Field>
      </div>
    </section>
  );
}

function CategoriesTab({ state, setState }: { state: AdminState; setState: (state: AdminState) => void }) {
  const [uploadMessages, setUploadMessages] = useState<Record<string, string>>({});

  function patchCategory(id: string, patch: Partial<Category>) {
    setState({ ...state, categories: state.categories.map((item) => (item.id === id ? { ...item, ...patch } : item)) });
  }

  function patchCategoryName(category: Category, name: string) {
    patchCategory(category.id, { name, slug: slugify(name) });
  }

  async function uploadCategoryImage(category: Category, file?: File) {
    if (!file) return;
    setUploadMessages((messages) => ({ ...messages, [category.id]: 'Загружаем изображение...' }));

    try {
      const image = await uploadAdminImage(file);
      patchCategory(category.id, { image });
      setUploadMessages((messages) => ({ ...messages, [category.id]: 'Изображение загружено' }));
    } catch (error) {
      setUploadMessages((messages) => ({ ...messages, [category.id]: error instanceof Error ? error.message : 'Не удалось загрузить изображение' }));
    }
  }

  function addCategory() {
    const id = `category-${Date.now()}`;
    const nextCategory: Category = {
      id,
      name: 'Новая категория',
      slug: slugify(id),
      description: 'Описание новой категории',
      isPublished: false,
      sortOrder: state.categories.length * 10 + 10,
    };
    setState({ ...state, categories: [...state.categories, nextCategory] });
  }

  function removeCategory(id: string) {
    const fallback = state.categories.find((category) => category.id !== id)?.id;
    const removedBrandIds = state.brands.filter((brand) => brand.categoryId === id).map((brand) => brand.id);
    const fallbackBrand = state.brands.find((brand) => brand.categoryId === fallback)?.id;
    const fallbackCollection = state.collections.find((collection) => collection.brandId === fallbackBrand)?.id;
    setState({
      ...state,
      categories: state.categories.filter((category) => category.id !== id),
      brands: state.brands.filter((brand) => brand.categoryId !== id),
      collections: state.collections.filter((collection) => !removedBrandIds.includes(collection.brandId)),
      products: state.products.map((product) => (product.categoryId === id && fallback ? { ...product, categoryId: fallback, brandId: fallbackBrand, collectionId: fallbackCollection } : product)),
    });
  }

  return (
    <section className="admin-stack">
      <div className="admin-inline-actions">
        <button className="admin-button admin-button--primary" onClick={addCategory} type="button">Добавить категорию</button>
      </div>
      {state.categories.map((category) => (
        <article className="admin-card admin-row-editor" key={category.id}>
          <Field label="Название"><input value={category.name} onChange={(event) => patchCategoryName(category, event.target.value)} /><span className="admin-help">Slug создается автоматически: {category.slug}</span></Field>
          <Field label="Изображение">
            <div className="admin-image-picker">
              {category.image && <img alt="" src={category.image} />}
              <label className="admin-button admin-upload-button">
                Выбрать с устройства
                <input type="file" accept="image/*" onChange={(event) => void uploadCategoryImage(category, event.target.files?.[0])} />
              </label>
              <input value={category.image ?? ''} placeholder="Или вставьте URL изображения" onChange={(event) => patchCategory(category.id, { image: event.target.value })} />
              {uploadMessages[category.id] && <span className="admin-help">{uploadMessages[category.id]}</span>}
            </div>
          </Field>
          <Field label="SEO title"><input value={category.seoTitle ?? ''} onChange={(event) => patchCategory(category.id, { seoTitle: event.target.value })} /></Field>
          <Field label="SEO description"><textarea value={category.seoDescription ?? ''} onChange={(event) => patchCategory(category.id, { seoDescription: event.target.value })} /></Field>
          <Field label="Порядок"><input type="number" value={category.sortOrder} onChange={(event) => patchCategory(category.id, { sortOrder: asNumber(event.target.value) })} /></Field>
          <Field label="Опубликована"><input type="checkbox" checked={category.isPublished} onChange={(event) => patchCategory(category.id, { isPublished: event.target.checked })} /></Field>
          <Field label="Описание"><textarea value={category.description} onChange={(event) => patchCategory(category.id, { description: event.target.value })} /></Field>
          <button className="admin-button" onClick={() => removeCategory(category.id)} type="button">Удалить</button>
        </article>
      ))}
    </section>
  );
}

function BrandsTab({ state, setState }: { state: AdminState; setState: (state: AdminState) => void }) {
  const [uploadMessages, setUploadMessages] = useState<Record<string, string>>({});

  function patchBrand(id: string, patch: Partial<Brand>) {
    setState({ ...state, brands: state.brands.map((brand) => (brand.id === id ? { ...brand, ...patch } : brand)) });
  }

  async function uploadBrandIcon(brand: Brand, file?: File) {
    if (!file) return;
    setUploadMessages((messages) => ({ ...messages, [brand.id]: 'Загружаем иконку...' }));
    try {
      const icon = await uploadAdminImage(file);
      patchBrand(brand.id, { icon });
      setUploadMessages((messages) => ({ ...messages, [brand.id]: 'Иконка загружена' }));
    } catch (error) {
      setUploadMessages((messages) => ({ ...messages, [brand.id]: error instanceof Error ? error.message : 'Не удалось загрузить иконку' }));
    }
  }

  function addBrand() {
    const id = `brand-${Date.now()}`;
    setState({ ...state, brands: [...state.brands, { id, categoryId: state.categories[0]?.id ?? '', name: 'Новый бренд', slug: slugify(id), isPublished: false, sortOrder: state.brands.length * 10 + 10 }] });
  }

  function removeBrand(id: string) {
    const brand = state.brands.find((item) => item.id === id);
    if (!brand) return;
    const fallback = state.brands.find((item) => item.id !== id && item.categoryId === brand.categoryId)?.id;
    const fallbackCollection = state.collections.find((collection) => collection.brandId === fallback)?.id;
    setState({ ...state, brands: state.brands.filter((item) => item.id !== id), collections: state.collections.filter((collection) => collection.brandId !== id), products: state.products.map((product) => product.brandId === id ? { ...product, brandId: fallback, collectionId: fallbackCollection } : product) });
  }

  return <section className="admin-stack"><div className="admin-inline-actions"><button className="admin-button admin-button--primary" onClick={addBrand} type="button">Добавить бренд</button></div>{state.brands.map((brand) => <article className="admin-card admin-row-editor admin-row-editor--hierarchy" key={brand.id}>
    <Field label="Название"><input value={brand.name} onChange={(event) => patchBrand(brand.id, { name: event.target.value, slug: slugify(event.target.value) })} /><span className="admin-help">Slug создается автоматически: {brand.slug}</span></Field>
    <Field label="Категория"><select value={brand.categoryId} onChange={(event) => patchBrand(brand.id, { categoryId: event.target.value })}>{state.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></Field>
    <Field label="Иконка">
      <div className="admin-image-picker admin-image-picker--icon">
        {brand.icon && <img alt="" src={brand.icon} />}
        <label className="admin-button admin-upload-button">Выбрать с устройства<input type="file" accept="image/*" onChange={(event) => void uploadBrandIcon(brand, event.target.files?.[0])} /></label>
        <input value={brand.icon ?? ''} placeholder="Или вставьте URL иконки" onChange={(event) => patchBrand(brand.id, { icon: event.target.value })} />
        {uploadMessages[brand.id] && <span className="admin-help">{uploadMessages[brand.id]}</span>}
      </div>
    </Field>
    <Field label="Порядок"><input type="number" value={brand.sortOrder} onChange={(event) => patchBrand(brand.id, { sortOrder: asNumber(event.target.value) })} /></Field>
    <Field label="Опубликован"><input type="checkbox" checked={brand.isPublished} onChange={(event) => patchBrand(brand.id, { isPublished: event.target.checked })} /></Field>
    <button className="admin-button" onClick={() => removeBrand(brand.id)} type="button">Удалить</button>
  </article>)}</section>;
}

function CollectionsTab({ state, setState }: { state: AdminState; setState: (state: AdminState) => void }) {
  const [uploadMessages, setUploadMessages] = useState<Record<string, string>>({});

  function patchCollection(id: string, patch: Partial<Collection>) {
    setState({ ...state, collections: state.collections.map((collection) => (collection.id === id ? { ...collection, ...patch } : collection)) });
  }

  async function uploadCollectionIcon(collection: Collection, file?: File) {
    if (!file) return;
    setUploadMessages((messages) => ({ ...messages, [collection.id]: 'Загружаем иконку...' }));
    try {
      const icon = await uploadAdminImage(file);
      patchCollection(collection.id, { icon });
      setUploadMessages((messages) => ({ ...messages, [collection.id]: 'Иконка загружена' }));
    } catch (error) {
      setUploadMessages((messages) => ({ ...messages, [collection.id]: error instanceof Error ? error.message : 'Не удалось загрузить иконку' }));
    }
  }

  function addCollection() {
    const id = `collection-${Date.now()}`;
    setState({ ...state, collections: [...state.collections, { id, brandId: state.brands[0]?.id ?? '', name: 'Новая коллекция', slug: slugify(id), isPublished: false, sortOrder: state.collections.length * 10 + 10 }] });
  }

  function removeCollection(id: string) {
    const collection = state.collections.find((item) => item.id === id);
    const fallback = state.collections.find((item) => item.id !== id && item.brandId === collection?.brandId)?.id;
    setState({ ...state, collections: state.collections.filter((item) => item.id !== id), products: state.products.map((product) => product.collectionId === id ? { ...product, collectionId: fallback } : product) });
  }

  return <section className="admin-stack"><div className="admin-inline-actions"><button className="admin-button admin-button--primary" onClick={addCollection} type="button">Добавить коллекцию</button></div>{state.collections.map((collection) => <article className="admin-card admin-row-editor admin-row-editor--hierarchy" key={collection.id}>
    <Field label="Название"><input value={collection.name} onChange={(event) => patchCollection(collection.id, { name: event.target.value, slug: slugify(event.target.value) })} /><span className="admin-help">Slug создается автоматически: {collection.slug}</span></Field>
    <Field label="Бренд"><select value={collection.brandId} onChange={(event) => patchCollection(collection.id, { brandId: event.target.value })}>{state.brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}</select></Field>
    <Field label="Иконка">
      <div className="admin-image-picker admin-image-picker--icon">
        {collection.icon && <img alt="" src={collection.icon} />}
        <label className="admin-button admin-upload-button">Выбрать с устройства<input type="file" accept="image/*" onChange={(event) => void uploadCollectionIcon(collection, event.target.files?.[0])} /></label>
        <input value={collection.icon ?? ''} placeholder="Или вставьте URL иконки" onChange={(event) => patchCollection(collection.id, { icon: event.target.value })} />
        {uploadMessages[collection.id] && <span className="admin-help">{uploadMessages[collection.id]}</span>}
      </div>
    </Field>
    <Field label="Порядок"><input type="number" value={collection.sortOrder} onChange={(event) => patchCollection(collection.id, { sortOrder: asNumber(event.target.value) })} /></Field>
    <Field label="Опубликована"><input type="checkbox" checked={collection.isPublished} onChange={(event) => patchCollection(collection.id, { isPublished: event.target.checked })} /></Field>
    <button className="admin-button" onClick={() => removeCollection(collection.id)} type="button">Удалить</button>
  </article>)}</section>;
}

function BadgesTab({ state, setState }: { state: AdminState; setState: (state: AdminState) => void }) {
  function patchBadge(id: string, patch: Partial<Badge>) {
    setState({ ...state, badges: state.badges.map((item) => (item.id === id ? { ...item, ...patch } : item)) });
  }

  function addBadge() {
    const id = `badge-${Date.now()}`;
    const nextBadge: Badge = {
      id,
      text: 'Новый бейдж',
      textColor: '#FFFFFF',
      backgroundColor: '#F47A1F',
      isActive: true,
      sortOrder: state.badges.length * 10 + 10,
    };
    setState({ ...state, badges: [nextBadge, ...state.badges] });
  }

  function removeBadge(id: string) {
    setState({
      ...state,
      badges: state.badges.filter((badge) => badge.id !== id),
      products: state.products.map((product) => ({ ...product, badgeIds: product.badgeIds.filter((badgeId) => badgeId !== id) })),
    });
  }

  return (
    <section className="admin-stack">
      <div className="admin-inline-actions">
        <button className="admin-button admin-button--primary" onClick={addBadge} type="button">Добавить бейдж</button>
      </div>
      {state.badges.map((badge) => (
        <article className="admin-card admin-row-editor admin-row-editor--badge" key={badge.id}>
          <span className="admin-badge-preview" style={{ backgroundColor: badge.backgroundColor, color: badge.textColor }}>{badge.text}</span>
          <Field label="Текст"><input value={badge.text} onChange={(event) => patchBadge(badge.id, { text: event.target.value })} /></Field>
          <Field label="Фон"><input type="color" value={badge.backgroundColor} onChange={(event) => patchBadge(badge.id, { backgroundColor: event.target.value })} /></Field>
          <Field label="Текст цвет"><input type="color" value={badge.textColor} onChange={(event) => patchBadge(badge.id, { textColor: event.target.value })} /></Field>
          <Field label="Порядок"><input type="number" value={badge.sortOrder} onChange={(event) => patchBadge(badge.id, { sortOrder: asNumber(event.target.value) })} /></Field>
          <Field label="Активен"><input type="checkbox" checked={badge.isActive} onChange={(event) => patchBadge(badge.id, { isActive: event.target.checked })} /></Field>
          <button className="admin-button" onClick={() => removeBadge(badge.id)} type="button">Удалить</button>
        </article>
      ))}
    </section>
  );
}

function ContactsTab({ contacts, onChange }: { contacts: ContactSettings; onChange: (patch: Partial<ContactSettings>) => void }) {
  return (
    <section className="admin-card admin-form-grid">
      <Field label="Телефон"><input value={contacts.phoneText} onChange={(event) => onChange({ phoneText: event.target.value })} /></Field>
      <Field label="WhatsApp"><input value={contacts.whatsappText} onChange={(event) => onChange({ whatsappText: event.target.value })} /><span className="admin-help">Ссылка создается автоматически</span></Field>
      <Field label="Telegram"><input value={contacts.telegramText} onChange={(event) => onChange({ telegramText: event.target.value })} /><span className="admin-help">Укажите username или ссылку t.me</span></Field>
      <Field label="Адрес"><input value={contacts.address} onChange={(event) => onChange({ address: event.target.value })} /></Field>
      <Field label="График"><input value={contacts.workingHours} onChange={(event) => onChange({ workingHours: event.target.value })} /></Field>
      <Field label="Email"><input value={contacts.email ?? ''} onChange={(event) => onChange({ email: event.target.value })} /></Field>
    </section>
  );
}

function HomeTab({ home, products, onChange }: { home: HomePageSettings; products: Product[]; onChange: (patch: Partial<HomePageSettings>) => void }) {
  const productNames = useMemo(() => new Map(products.map((product) => [product.id, product.name])), [products]);
  const [uploadMessage, setUploadMessage] = useState('');

  async function uploadHeroImage(file?: File) {
    if (!file) return;
    setUploadMessage('Загружаем изображение...');

    try {
      const heroImage = await uploadAdminImage(file);
      onChange({ heroImage, heroImageAlt: home.heroTitle });
      setUploadMessage('Изображение загружено');
    } catch (error) {
      setUploadMessage(error instanceof Error ? error.message : 'Не удалось загрузить изображение');
    }
  }

  return (
    <section className="admin-card admin-form-grid">
      <Field label="Hero заголовок"><input value={home.heroTitle} onChange={(event) => onChange({ heroTitle: event.target.value })} /></Field>
      <Field label="Hero подзаголовок"><textarea value={home.heroSubtitle} onChange={(event) => onChange({ heroSubtitle: event.target.value })} /></Field>
      <Field label="Hero изображение">
        <div className="admin-image-picker">
          {home.heroImage && <img alt="" src={home.heroImage} />}
          <label className="admin-button admin-upload-button">
            Выбрать с устройства
            <input type="file" accept="image/*" onChange={(event) => void uploadHeroImage(event.target.files?.[0])} />
          </label>
          <input value={home.heroImage} placeholder="Или вставьте URL изображения" onChange={(event) => onChange({ heroImage: event.target.value, heroImageAlt: home.heroTitle })} />
          {uploadMessage && <span className="admin-help">{uploadMessage}</span>}
        </div>
      </Field>
      <Field label="Заголовок карусели"><input value={home.carouselTitle} onChange={(event) => onChange({ carouselTitle: event.target.value })} /></Field>
      <Field label="Заголовок категорий"><input value={home.categoryBlockTitle} onChange={(event) => onChange({ categoryBlockTitle: event.target.value })} /></Field>
      <Field label="Карусель включена"><input type="checkbox" checked={home.carouselEnabled} onChange={(event) => onChange({ carouselEnabled: event.target.checked })} /></Field>
      <Field label="Товары на главной (id через запятую)">
        <textarea value={home.selectedProductIds.join(', ')} onChange={(event) => onChange({ selectedProductIds: splitList(event.target.value) })} />
      </Field>
      <div className="admin-help">Доступные товары: {home.selectedProductIds.map((id) => productNames.get(id) ?? id).join(', ') || 'не выбраны'}</div>
    </section>
  );
}

function EmptyState({ title }: { title: string }) {
  return <div className="admin-card admin-empty">{title}</div>;
}

export function AdminPage() {
  const { state, setState, save, reload } = useAppState();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [saveMessage, setSaveMessage] = useState('Изменения сохраняются на сервере автоматически');

  useEffect(() => {
    async function checkSession() {
      const response = await fetch('/api/admin/session', { cache: 'no-store' });
      const data = (await response.json().catch(() => ({ authenticated: false }))) as { authenticated?: boolean };
      setIsLoggedIn(Boolean(data.authenticated));
      setIsCheckingSession(false);
    }

    void checkSession();
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;

    const timeout = window.setTimeout(() => {
      save()
        .then(() => setSaveMessage(`Сохранено: ${new Date().toLocaleTimeString('ru-RU')}`))
        .catch((error) => setSaveMessage(error instanceof Error ? error.message : 'Не удалось сохранить изменения'));
    }, 350);

    return () => window.clearTimeout(timeout);
  }, [isLoggedIn, save, state]);

  if (isCheckingSession) return <main className="admin-page admin-page--login"><div className="admin-card admin-empty">Проверяем доступ...</div></main>;

  if (!isLoggedIn) {
    return <LoginGate onLogin={() => { setIsLoggedIn(true); void reload(); }} />;
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <p className="admin-kicker">Server admin</p>
          <h1>Админ-панель Discount Pol</h1>
          <span>{saveMessage}</span>
        </div>
        <div className="admin-actions">
          <a className="admin-button" href="/">На сайт</a>
          <button className="admin-button" onClick={() => { void fetch('/api/admin/logout', { method: 'POST' }); setIsLoggedIn(false); }} type="button">Выйти</button>
        </div>
      </header>

      <nav className="admin-tabs" aria-label="Разделы админ-панели">
        {tabs.map((tab) => (
          <button className={activeTab === tab.id ? 'is-active' : ''} key={tab.id} onClick={() => setActiveTab(tab.id)} type="button">
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === 'products' && <ProductsTab state={state} setState={setState} />}
      {activeTab === 'categories' && <CategoriesTab state={state} setState={setState} />}
      {activeTab === 'brands' && <BrandsTab state={state} setState={setState} />}
      {activeTab === 'collections' && <CollectionsTab state={state} setState={setState} />}
      {activeTab === 'badges' && <BadgesTab state={state} setState={setState} />}
      {activeTab === 'contacts' && <ContactsTab contacts={state.contacts} onChange={(patch) => setState({ ...state, contacts: { ...state.contacts, ...patch } })} />}
      {activeTab === 'home' && <HomeTab home={state.home} products={state.products} onChange={(patch) => setState({ ...state, home: { ...state.home, ...patch } })} />}
    </main>
  );
}
