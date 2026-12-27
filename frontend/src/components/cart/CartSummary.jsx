import { Link } from 'react-router-dom';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from '../../utils/formatPrice';
import { IconArrowRight, IconInfo, IconShield, IconTruck } from '../common/Icons';

export default function CartSummary({
  itemCount,
  originalSubtotal,
  subtotal,
  discountSavings,
  shipping,
  total,
  freeShippingRemaining,
}) {
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <aside className="cart-summary-card">
      <h2 className="summary-title">Order Summary</h2>

      {/* Free Shipping Meter */}
      <div className="shipping-meter">
        <div className="shipping-meter-text">
          <IconTruck size={16} />
          {freeShippingRemaining > 0 ? (
            <span>
              Add <strong>{formatPrice(freeShippingRemaining)}</strong> more for{' '}
              <strong>FREE shipping</strong>
            </span>
          ) : (
            <span className="unlocked">You unlocked <strong>FREE standard shipping!</strong></span>
          )}
        </div>
        <div className="shipping-meter-track">
          <div className="shipping-meter-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <dl className="summary-rows">
        <div className="summary-row">
          <dt>Items ({itemCount})</dt>
          <dd>{formatPrice(originalSubtotal)}</dd>
        </div>

        {discountSavings > 0 && (
          <div className="summary-row savings">
            <dt>Catalog Discount</dt>
            <dd>-{formatPrice(discountSavings)}</dd>
          </div>
        )}

        <div className="summary-row">
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>

        <div className="summary-row">
          <dt>Estimated Shipping</dt>
          <dd>{shipping === 0 ? <span className="free-tag">FREE</span> : formatPrice(shipping)}</dd>
        </div>

        <div className="summary-divider" />

        <div className="summary-row total">
          <dt>Estimated Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      <Link to="/checkout" className="btn btn-primary btn-lg btn-full">
        Proceed to Checkout Preview <IconArrowRight size={17} />
      </Link>

      <Link to="/store" className="btn btn-outline-subtle btn-full summary-continue">
        Continue Shopping
      </Link>

      <div className="demo-callout">
        <IconInfo size={16} />
        <p>
          <strong>Frontend Demo Cart:</strong> Saved locally in your browser. Real payments and
          order processing are not connected yet.
        </p>
      </div>

      <div className="summary-trust">
        <IconShield size={15} />
        <span>Safe frontend preview • Zero payment charged</span>
      </div>
    </aside>
  );
}
