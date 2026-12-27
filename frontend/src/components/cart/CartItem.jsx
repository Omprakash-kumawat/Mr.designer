import { Link } from 'react-router-dom';
import { getCategoryBySlug } from '../../data/categories';
import { formatPrice, getDiscountPercent, getEffectivePrice, FALLBACK_IMAGE } from '../../utils/formatPrice';
import { IconMinus, IconPlus, IconTrash } from '../common/Icons';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const effectivePrice = getEffectivePrice(item);
  const discountPct = getDiscountPercent(item.price, item.discountPrice);
  const lineTotal = effectivePrice * item.quantity;
  const cat = getCategoryBySlug(item.category);
  const variantEntries = Object.entries(item.selectedVariants || {});
  const productUrl = item.slug ? `/product/${item.slug}` : '/store';

  return (
    <article className="cart-item-card">
      <Link to={productUrl} className="cart-item-img-wrap">
        <img
          src={item.image || FALLBACK_IMAGE}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </Link>

      <div className="cart-item-details">
        <div className="cart-item-top">
          <div>
            {cat && (
              <span className="cart-item-cat" style={{ color: cat.accent }}>
                {cat.shortName}
              </span>
            )}
            <h3 className="cart-item-name">
              <Link to={productUrl}>{item.name}</Link>
            </h3>
          </div>
          <button
            type="button"
            className="cart-remove-btn"
            onClick={() => onRemove(item.cartKey)}
            aria-label={`Remove ${item.name} from cart`}
          >
            <IconTrash size={17} />
          </button>
        </div>

        {(variantEntries.length > 0 || item.customizationNote) && (
          <div className="cart-item-chips">
            {variantEntries.map(([k, v]) => (
              <span key={k} className="cart-chip">
                {k}: {v}
              </span>
            ))}
            {item.customizationNote && (
              <span className="cart-chip note">Note: {item.customizationNote}</span>
            )}
          </div>
        )}

        <div className="cart-item-bottom">
          <div className="qty-stepper compact" aria-label={`Quantity for ${item.name}`}>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.cartKey, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              <IconMinus size={14} />
            </button>
            <span>{item.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.cartKey, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              <IconPlus size={14} />
            </button>
          </div>

          <div className="cart-item-pricing">
            <span className="cart-line-total">{formatPrice(lineTotal)}</span>
            {discountPct > 0 ? (
              <span className="cart-unit-price">
                {formatPrice(effectivePrice)} <del>{formatPrice(item.price)}</del>
              </span>
            ) : (
              <span className="cart-unit-price">{formatPrice(effectivePrice)} each</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
