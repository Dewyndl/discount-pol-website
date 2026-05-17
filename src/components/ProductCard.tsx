import type { Product } from '../types';
import { useAppState } from '../state/AppStateContext';
import { BadgeStack } from './BadgeStack';
import { ContactLinks } from './ContactLinks';
import { PriceBlock } from './PriceBlock';

interface ProductCardProps {
  product: Product;
  href?: string;
  className?: string;
}

export function ProductCard({ product, href, className = '' }: ProductCardProps) {
  const {
    selectors: { getBadgesByIds, getCategoryById },
  } = useAppState();
  const image = [...product.images].sort((left, right) => left.sortOrder - right.sortOrder)[0];
  const category = getCategoryById(product.categoryId);
  const badges = getBadgesByIds(product.badgeIds);

  return (
    <article className={`product-card ${className}`.trim()}>
      <a className="product-card__media" href={href ?? `#${product.slug}`} aria-label={product.name}>
        {image ? <img className="product-card__image" src={image.url} alt={image.alt} loading="lazy" /> : <div className="product-card__placeholder" />}
        <BadgeStack badges={badges} limit={3} className="product-card__badges" />
      </a>

      <div className="product-card__body">
        {category && <span className="product-card__category">{category.name}</span>}
        <h3 className="product-card__title">
          <a href={href ?? `#${product.slug}`}>{product.name}</a>
        </h3>
        <p className="product-card__description">{product.shortDescription}</p>

        {product.stock && <p className="product-card__stock">{product.stock}</p>}

        <PriceBlock product={product} className="product-card__price" />
        <ContactLinks productName={product.name} compact className="product-card__actions" />
      </div>
    </article>
  );
}
