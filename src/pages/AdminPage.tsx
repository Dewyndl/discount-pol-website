import { FormEvent, useEffect, useMemo, useState } from 'react';
import type { AdminState } from '../state/adminStore';
import { useAppState } from '../state/AppStateContext';
import type { Badge, Category, ContactSettings, HomePageSettings, PriceUnit, Product, SiteSettings } from '../types';
import { downloadAdminState, parseAdminStateFile } from '../utils/exportState';

type Tab = 'products' | 'categories' | 'badges' | 'contacts' | 'home' | 'site';

const tabs: Array<{ id: Tab; label: string }> = [
  { id: 'products', label: 'Товары' },
  { id: 'categories', label: 'Категории' },
  { id: 'badges', label: 'Бейджи' },
  { id: 'contacts', label: 'Контакты' },
  { id: 'home', label: 'Главная' },
  { id: 'site', label: 'Сайт' },
];

const priceUnits: PriceUnit[] = ['м2', 'шт', 'упаковка', 'пог. м'];
const adminSessionKey = 'discount-pol-admin-session';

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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function LoginGate({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(event: FormEvent) {
    event.preventDefault();
    if (password.trim() === 'admin') {
      sessionStorage.setItem(adminSessionKey, 'true');
      onLogin();
      return;
    }
    setError('Введите пароль admin для MVP-доступа.');
  }

  return (
    <main className="admin-page admin-page--login">
      <form className="admin-login" onSubmit={submit}>
        <p className="admin-kicker">Discount Pol</p>
        <h1>Вход в админ-панель</h1>
        <p>Клиентская MVP-панель хранит изменения в localStorage браузера.</p>
        <Field label="Пароль">
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoFocus />
        </Field>
        {error && <strong className="admin-error">{error}</strong>}
        <button className="admin-button admin-button--primary" type="submit">
          Войти
        </button>
      </form>
    </main>
  );
}

function ProductsTab({ state, setState }: { state: AdminState; setState: (state: AdminState) => void }) {
  const [selectedId, setSelectedId] = useState(state.products[0]?.id ?? '');
  const product = state.products.find((item) => item.id === selectedId) ?? state.products[0];

  useEffect(() => {
    if (!state.products.some((item) => item.id === selectedId)) setSelectedId(state.products[0]?.id ?? '');
  }, [selectedId, state.products]);

  function patchProduct(patch: Partial<Product>) {
    if (!product) return;
    setState({ ...state, products: state.products.map((item) => (item.id === product.id ? { ...item, ...patch } : item)) });
  }

  function addProduct() {
    const id = `product-${Date.now()}`;
    const nextProduct: Product = {
      id,
      name: 'Новая позиция',
      slug: slugify(id),
      categoryId: state.categories[0]?.id ?? 'linoleum',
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
            <span>{item.retailPrice} ₽ / {item.priceUnit}</span>
          </button>
        ))}
      </aside>
      <div className="admin-card admin-form-grid">
        <div className="admin-form-grid__full admin-inline-actions">
          <button className="admin-button" onClick={removeProduct} type="button">Удалить товар</button>
        </div>
        <Field label="Название">
          <input value={product.name} onChange={(event) => patchProduct({ name: event.target.value })} />
        </Field>
        <Field label="Slug">
          <input value={product.slug} onChange={(event) => patchProduct({ slug: event.target.value })} />
        </Field>
        <Field label="Категория">
          <select value={product.categoryId} onChange={(event) => patchProduct({ categoryId: event.target.value })}>
            {state.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </Field>
        <Field label="Ед. цены">
          <select value={product.priceUnit} onChange={(event) => patchProduct({ priceUnit: event.target.value as PriceUnit })}>
            {priceUnits.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
          </select>
        </Field>
        <Field label="Розничная цена">
          <input type="number" value={product.retailPrice} onChange={(event) => patchProduct({ retailPrice: asNumber(event.target.value) })} />
        </Field>
        <Field label="Оптовая цена">
          <input type="number" value={product.wholesalePrice ?? ''} onChange={(event) => patchProduct({ wholesalePrice: event.target.value ? asNumber(event.target.value) : undefined })} />
        </Field>
        <Field label="Остаток">
          <input value={product.stock ?? ''} onChange={(event) => patchProduct({ stock: event.target.value })} />
        </Field>
        <Field label="Бейджи (id через запятую)">
          <input value={product.badgeIds.join(', ')} onChange={(event) => patchProduct({ badgeIds: splitList(event.target.value) })} />
        </Field>
        <Field label="Главное изображение URL">
          <input
            value={product.images[0]?.url ?? ''}
            onChange={(event) => {
              const current = product.images[0] ?? { id: `${product.id}-image`, alt: product.name, sortOrder: 10 };
              patchProduct({ images: [{ ...current, url: event.target.value }] });
            }}
          />
        </Field>
        <Field label="Alt изображения">
          <input
            value={product.images[0]?.alt ?? product.name}
            onChange={(event) => {
              const current = product.images[0] ?? { id: `${product.id}-image`, url: '', sortOrder: 10 };
              patchProduct({ images: [{ ...current, alt: event.target.value }] });
            }}
          />
        </Field>
        <Field label="м² в упаковке">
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
  function patchCategory(id: string, patch: Partial<Category>) {
    setState({ ...state, categories: state.categories.map((item) => (item.id === id ? { ...item, ...patch } : item)) });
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
    setState({
      ...state,
      categories: state.categories.filter((category) => category.id !== id),
      products: state.products.map((product) => (product.categoryId === id && fallback ? { ...product, categoryId: fallback } : product)),
    });
  }

  return (
    <section className="admin-stack">
      <div className="admin-inline-actions">
        <button className="admin-button admin-button--primary" onClick={addCategory} type="button">Добавить категорию</button>
      </div>
      {state.categories.map((category) => (
        <article className="admin-card admin-row-editor" key={category.id}>
          <Field label="Название"><input value={category.name} onChange={(event) => patchCategory(category.id, { name: event.target.value })} /></Field>
          <Field label="Slug"><input value={category.slug} onChange={(event) => patchCategory(category.id, { slug: event.target.value })} /></Field>
          <Field label="Изображение URL"><input value={category.image ?? ''} onChange={(event) => patchCategory(category.id, { image: event.target.value })} /></Field>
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
    setState({ ...state, badges: [...state.badges, nextBadge] });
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
      <Field label="Ссылка телефона"><input value={contacts.phoneLink} onChange={(event) => onChange({ phoneLink: event.target.value })} /></Field>
      <Field label="WhatsApp текст"><input value={contacts.whatsappText} onChange={(event) => onChange({ whatsappText: event.target.value })} /></Field>
      <Field label="WhatsApp ссылка"><input value={contacts.whatsappLink} onChange={(event) => onChange({ whatsappLink: event.target.value })} /></Field>
      <Field label="Telegram текст"><input value={contacts.telegramText} onChange={(event) => onChange({ telegramText: event.target.value })} /></Field>
      <Field label="Telegram ссылка"><input value={contacts.telegramLink} onChange={(event) => onChange({ telegramLink: event.target.value })} /></Field>
      <Field label="Адрес"><input value={contacts.address} onChange={(event) => onChange({ address: event.target.value })} /></Field>
      <Field label="График"><input value={contacts.workingHours} onChange={(event) => onChange({ workingHours: event.target.value })} /></Field>
      <Field label="Email"><input value={contacts.email ?? ''} onChange={(event) => onChange({ email: event.target.value })} /></Field>
    </section>
  );
}

function HomeTab({ home, products, onChange }: { home: HomePageSettings; products: Product[]; onChange: (patch: Partial<HomePageSettings>) => void }) {
  const productNames = useMemo(() => new Map(products.map((product) => [product.id, product.name])), [products]);

  return (
    <section className="admin-card admin-form-grid">
      <Field label="Hero заголовок"><input value={home.heroTitle} onChange={(event) => onChange({ heroTitle: event.target.value })} /></Field>
      <Field label="Hero подзаголовок"><textarea value={home.heroSubtitle} onChange={(event) => onChange({ heroSubtitle: event.target.value })} /></Field>
      <Field label="Hero изображение"><input value={home.heroImage} onChange={(event) => onChange({ heroImage: event.target.value })} /></Field>
      <Field label="Alt изображения"><input value={home.heroImageAlt} onChange={(event) => onChange({ heroImageAlt: event.target.value })} /></Field>
      <Field label="Overlay"><input value={home.heroOverlay} onChange={(event) => onChange({ heroOverlay: event.target.value })} /></Field>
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

function SiteTab({ site, onChange }: { site: SiteSettings; onChange: (patch: Partial<SiteSettings>) => void }) {
  return (
    <section className="admin-card admin-form-grid">
      <Field label="Название сайта"><input value={site.siteTitle} onChange={(event) => onChange({ siteTitle: event.target.value })} /></Field>
      <Field label="Логотип URL"><input value={site.logo ?? ''} onChange={(event) => onChange({ logo: event.target.value })} /></Field>
      <Field label="SEO title"><input value={site.defaultSeoTitle} onChange={(event) => onChange({ defaultSeoTitle: event.target.value })} /></Field>
      <Field label="SEO description"><textarea value={site.defaultSeoDescription} onChange={(event) => onChange({ defaultSeoDescription: event.target.value })} /></Field>
    </section>
  );
}

function EmptyState({ title }: { title: string }) {
  return <div className="admin-card admin-empty">{title}</div>;
}

export function AdminPage() {
  const { state, setState, save, reset } = useAppState();
  const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem(adminSessionKey) === 'true');
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [saveMessage, setSaveMessage] = useState('Изменения сохраняются автоматически');

  useEffect(() => {
    save();
    setSaveMessage(`Сохранено: ${new Date().toLocaleTimeString('ru-RU')}`);
  }, [save, state]);

  if (!isLoggedIn) return <LoginGate onLogin={() => setIsLoggedIn(true)} />;

  function resetState() {
    reset();
  }

  async function importState(file?: File) {
    if (!file) return;
    setState(await parseAdminStateFile(file));
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <p className="admin-kicker">MVP localStorage</p>
          <h1>Админ-панель Discount Pol</h1>
          <span>{saveMessage}</span>
        </div>
        <div className="admin-actions">
          <a className="admin-button" href="/">На сайт</a>
          <button className="admin-button" onClick={() => downloadAdminState(state)} type="button">Экспорт JSON</button>
          <label className="admin-button admin-upload-button">
            Импорт JSON
            <input type="file" accept="application/json" onChange={(event) => void importState(event.target.files?.[0])} />
          </label>
          <button className="admin-button" onClick={resetState} type="button">Сбросить</button>
          <button className="admin-button" onClick={() => { sessionStorage.removeItem(adminSessionKey); setIsLoggedIn(false); }} type="button">Выйти</button>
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
      {activeTab === 'badges' && <BadgesTab state={state} setState={setState} />}
      {activeTab === 'contacts' && <ContactsTab contacts={state.contacts} onChange={(patch) => setState({ ...state, contacts: { ...state.contacts, ...patch } })} />}
      {activeTab === 'home' && <HomeTab home={state.home} products={state.products} onChange={(patch) => setState({ ...state, home: { ...state.home, ...patch } })} />}
      {activeTab === 'site' && <SiteTab site={state.site} onChange={(patch) => setState({ ...state, site: { ...state.site, ...patch } })} />}
    </main>
  );
}
