import type { Product } from '../types';
import { formatPrice } from '../utils/format';

interface PriceBlockProps {
  product: Pick<Product, 'retailPrice' | 'wholesalePrice' | 'priceUnit' | 'squareMetersPerPackage'>;
  className?: string;
}

export function PriceBlock({ product, className = '' }: PriceBlockProps) {
  return (
    <div className={`price-block ${className}`.trim()}>
      <div className="price-block__main">
        <span className="price-block__label">Розничная цена</span>
        <strong className="price-block__value">{formatPrice(product.retailPrice, product.priceUnit)}</strong>
      </div>

      {product.wholesalePrice !== undefined && (
        <div className="price-block__row">
          <span className="price-block__label">Оптовая цена</span>
          <span className="price-block__wholesale">{formatPrice(product.wholesalePrice, product.priceUnit)}</span>
        </div>
      )}

      {product.squareMetersPerPackage !== undefined && (
        <div className="price-block__hint">В упаковке {product.squareMetersPerPackage.toLocaleString('ru-RU')} м²</div>
      )}
    </div>
  );
}
