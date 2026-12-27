import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { getCategoryBySlug } from '../../data/categories';
import { formatPrice, getDiscountPercent, getEffectivePrice } from '../../utils/formatPrice';
import SmartImage from '../common/SmartImage';
import { IconCart, IconCheck, IconStar } from '../common/Icons';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const primaryImage =
    (Array.isArray(product.images) && product.images[0]) || product.imageUrl || '';
  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPercent(product.price, product.discountPrice);
  const category = getCategoryBySlug(product.category);
  const productUrl = `/product/${product.slug || product.id}`;
  const outOfStock = product.stockStatus === 'out-of-stock';

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(product, { quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="product-card">
      <Link to={productUrl} className="product-card-media-link" aria-label={product.name}>
        <SmartImage
          src={primaryImage}
          alt={product.name}
          aspectRatio="4 / 3"
          className="product-card-img"
        />

        <div className="product-badges">
          {discountPct > 0 && <span className="badge badge-discount">-{discountPct}%</span>}
          {product.isNew && <span className="badge badge-new">New</span>}
          {!product.isNew && product.isFeatured && (
            <span className="badge badge-featured">Featured</span>
          )}
        </div>
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <Link
            to={`/store?category=${product.category}`}
            className="product-card-cat"
            style={{ color: category?.accent || '#0284c7' }}
          >
            {category?.shortName || product.category}
          </Link>
          {product.rating && (
            <span className="product-card-rating" aria-label={`Rated ${product.rating} out of 5`}>
              <IconStar size={13} className="star-amber" />
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="product-card-name">
          <Link to={productUrl}>{product.name}</Link>
        </h3>

        <p className="product-card-desc">
          {product.shortDescription || product.description}
        </p>

        <div className="product-card-pricing">
          <span className="product-price-now">{formatPrice(effectivePrice)}</span>
          {discountPct > 0 && (
            <span className="product-price-was">{formatPrice(product.price)}</span>
          )}
        </div>

        <div className="product-card-actions">
          <Link to={productUrl} className="btn btn-outline-subtle btn-sm">
            View Details
          </Link>
          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAdd}
            className={`btn btn-sm ${added ? 'btn-success' : 'btn-primary'} btn-cart-action`}
          >
            {added ? (
              <>
                <IconCheck size={15} /> Added
              </>
            ) : outOfStock ? (
              'Out of Stock'
            ) : (
              <>
                <IconCart size={15} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
