import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { getCategoryBySlug, getSubcategoryBySlug } from '../../data/categories';
import { formatPrice, getDiscountPercent, getEffectivePrice } from '../../utils/formatPrice';
import {
  IconCart,
  IconCheck,
  IconMinus,
  IconPlus,
  IconShield,
  IconStar,
  IconTruck,
  IconZap,
} from '../common/Icons';

const VARIANT_LABELS = {
  size: 'Select Size',
  color: 'Select Color / Finish',
  paper: 'Paper Stock',
  finish: 'Finish Option',
  pack: 'Pack Quantity',
  thickness: 'Thickness',
};

export default function ProductInfo({ product }) {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [selectedVariants, setSelectedVariants] = useState(() => {
    const defaults = {};
    Object.entries(product.variants || {}).forEach(([key, options]) => {
      if (Array.isArray(options) && options.length > 0) {
        defaults[key] = options[0];
      }
    });
    return defaults;
  });
  const [customizationNote, setCustomizationNote] = useState('');
  const [referenceFileName, setReferenceFileName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const variantEntries = Object.entries(product.variants || {}).filter(
    ([, options]) => Array.isArray(options) && options.length > 0
  );

  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPercent(product.price, product.discountPrice);
  const savings = Math.max(0, Number(product.price) - effectivePrice);
  const category = getCategoryBySlug(product.category);
  const subcategory = getSubcategoryBySlug(product.category, product.subcategory);
  const outOfStock = product.stockStatus === 'out-of-stock';

  const buildNote = () => {
    const parts = [];
    if (customizationNote.trim()) parts.push(customizationNote.trim());
    if (referenceFileName) parts.push(`Design ref: ${referenceFileName}`);
    return parts.join(' | ');
  };

  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart(product, {
      quantity,
      selectedVariants,
      customizationNote: buildNote(),
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    if (outOfStock) return;
    addToCart(product, {
      quantity,
      selectedVariants,
      customizationNote: buildNote(),
      silent: true,
    });
    navigate('/checkout');
  };

  const keySpecs = Object.entries(product.specifications || {}).slice(0, 3);

  return (
    <div className="pdp-info">
      {/* Category & Badges */}
      <div className="pdp-meta-top">
        <Link
          to={`/store?category=${product.category}`}
          className="pdp-cat-link"
          style={{ color: category?.accent || '#0284c7', background: category?.accentSoft || '#e0f2fe' }}
        >
          {subcategory?.name || category?.name || product.category}
        </Link>
        {product.isNew && <span className="badge badge-new">New Arrival</span>}
        <span
          className={`stock-pill ${
            outOfStock
              ? 'out'
              : product.stockStatus === 'limited-stock'
                ? 'limited'
                : 'in'
          }`}
        >
          <span className="stock-dot" />
          {outOfStock
            ? 'Out of Stock'
            : product.stockStatus === 'limited-stock'
              ? 'Limited Stock'
              : 'In Stock'}
        </span>
      </div>

      <h1 className="pdp-title">{product.name}</h1>

      {product.rating && (
        <div className="pdp-rating-row">
          <div className="pdp-stars" aria-label={`${product.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <IconStar
                key={i}
                size={15}
                filled={i < Math.round(product.rating)}
                className={i < Math.round(product.rating) ? 'star-amber' : 'star-muted'}
              />
            ))}
          </div>
          <span className="pdp-rating-score">{product.rating.toFixed(1)}</span>
          <span className="pdp-rating-count">({product.reviewCount || 24} reviews)</span>
        </div>
      )}

      {/* Price Block */}
      <div className="pdp-price-card">
        <div className="pdp-price-row">
          <span className="pdp-price-now">{formatPrice(effectivePrice)}</span>
          {discountPct > 0 && (
            <>
              <span className="pdp-price-was">{formatPrice(product.price)}</span>
              <span className="pdp-discount-pill">{discountPct}% OFF</span>
            </>
          )}
        </div>
        {savings > 0 && (
          <p className="pdp-savings-note">You save {formatPrice(savings)} per unit • Inclusive of taxes (demo pricing)</p>
        )}
      </div>

      <p className="pdp-short-desc">{product.shortDescription || product.description}</p>

      {/* Quick Spec Highlights */}
      {keySpecs.length > 0 && (
        <div className="pdp-highlights">
          {keySpecs.map(([k, v]) => (
            <div key={k} className="pdp-highlight-item">
              <span>{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
        </div>
      )}

      {/* Dynamic Product Variants (only renders relevant options!) */}
      {variantEntries.length > 0 && (
        <div className="pdp-variants">
          {variantEntries.map(([key, options]) => (
            <div key={key} className="variant-group">
              <div className="variant-label">
                <span>{VARIANT_LABELS[key] || key}:</span>{' '}
                <strong>{selectedVariants[key]}</strong>
              </div>
              <div className="variant-chips">
                {options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`variant-chip ${selectedVariants[key] === opt ? 'active' : ''}`}
                    onClick={() =>
                      setSelectedVariants((prev) => ({ ...prev, [key]: opt }))
                    }
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Customization Inputs */}
      {product.customizationOptions?.allowText && (
        <div className="pdp-custom-box">
          <label className="custom-field-label" htmlFor="custom-text-note">
            {product.customizationOptions.textLabel || 'Customization Notes'}{' '}
            <span className="optional-tag">(Optional)</span>
          </label>
          <input
            id="custom-text-note"
            type="text"
            className="input-modern"
            value={customizationNote}
            onChange={(e) => setCustomizationNote(e.target.value)}
            placeholder={
              product.customizationOptions.textPlaceholder ||
              'Enter text, name, or printing preferences...'
            }
          />
          {product.customizationOptions.allowFileHint && (
            <div className="custom-file-row">
              <label className="file-chip-label">
                <input
                  type="file"
                  accept="image/*,.pdf,.ai,.svg"
                  onChange={(e) => setReferenceFileName(e.target.files?.[0]?.name || '')}
                  hidden
                />
                <span>{referenceFileName ? `Selected: ${referenceFileName}` : '+ Attach Artwork Reference (preview only)'}</span>
              </label>
              {referenceFileName && (
                <button
                  type="button"
                  className="file-clear-btn"
                  onClick={() => setReferenceFileName('')}
                >
                  Remove
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Quantity + Action Buttons */}
      <div className="pdp-actions-row">
        <div className="qty-stepper" aria-label="Quantity selector">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            <IconMinus size={15} />
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
          >
            <IconPlus size={15} />
          </button>
        </div>

        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAddToCart}
          className={`btn btn-lg flex-1 ${addedFeedback ? 'btn-success' : 'btn-primary'}`}
        >
          {addedFeedback ? (
            <>
              <IconCheck size={18} /> Added to Cart!
            </>
          ) : (
            <>
              <IconCart size={18} /> Add to Cart
            </>
          )}
        </button>

        <button
          type="button"
          disabled={outOfStock}
          onClick={handleBuyNow}
          className="btn btn-dark btn-lg flex-1"
        >
          <IconZap size={17} /> Buy Now
        </button>
      </div>

      {/* Trust Strip */}
      <div className="pdp-trust-strip">
        <div className="pdp-trust-item">
          <IconTruck size={18} />
          <div>
            <strong>Free Shipping Above ₹999</strong>
            <span>Estimated dispatch in 2–5 business days</span>
          </div>
        </div>
        <div className="pdp-trust-item">
          <IconShield size={18} />
          <div>
            <strong>Quality Inspected Print</strong>
            <span>Color-checked &amp; carefully packaged before shipping</span>
          </div>
        </div>
      </div>
    </div>
  );
}
