import { PublicLayout } from '../components/PublicLayout';

export function NotFoundPage() {
  return (
    <PublicLayout className="not-found-page">
      <section className="not-found-page__card public-layout__container">
        <p className="home-page__eyebrow">Страница не найдена</p>
        <h1>Такой страницы нет в каталоге</h1>
        <p>
          Возможно, позицию сняли с публикации или адрес был введён с ошибкой. Перейдите в каталог,
          чтобы посмотреть актуальные скидочные покрытия.
        </p>
        <div className="not-found-page__actions">
          <a className="home-page__button home-page__button--primary" href="/catalog/">
            Смотреть каталог
          </a>
          <a className="home-page__button not-found-page__ghost" href="/">
            На главную
          </a>
        </div>
      </section>
    </PublicLayout>
  );
}
