import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { formatPrice, getEffectivePrice, FALLBACK_IMAGE } from '../utils/formatPrice';
import Breadcrumb from '../components/common/Breadcrumb';
import { IconArrowRight, IconInfo, IconShield } from '../components/common/Icons';

/**
 * Frontend-only checkout preview.
 * Explicitly communicates that real payment processing & order backend are NOT connected.
 */
export default function CheckoutPreview() {
  const { cart, itemCount, subtotal, discountSavings, shipping, total } = useContext(CartContext);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
  });
  const [showNotice, setShowNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowNotice(true);
  };

  if (cart.length === 0) {
    return (
      <div className="container not-found-page">
        <h1>No Items for Checkout Preview</h1>
        <p>Add products to your cart first to preview the checkout experience.</p>
        <Link to="/store" className="btn btn-primary btn-lg">
          Explore Store
        </Link>
      </div>
    );
  }

  return (
    <div className="container checkout-page animate-fade-in">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Cart', to: '/cart' },
          { label: 'Checkout Preview' },
        ]}
      />

      <div className="demo-banner-top">
        <IconInfo size={20} />
        <div>
          <strong>Frontend Checkout Preview Only</strong>
          <p>
            Payment gateway, live order placement, and database persistence are not connected in
            this frontend build. No real order or charge will be created.
          </p>
        </div>
      </div>

      <div className="checkout-grid">
        {/* Shipping Preview Form */}
        <form className="checkout-form-card" onSubmit={handleSubmit}>
          <h2>Delivery Details (Preview)</h2>
          <p className="checkout-form-sub">
            Preview how your shipping details will be collected once backend integration is enabled.
          </p>

          <div className="form-grid-2">
            <label className="field-label">
              <span>Full Name</span>
              <input
                type="text"
                className="input-modern"
                placeholder="e.g., Rohan Sharma"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                required
              />
            </label>
            <label className="field-label">
              <span>Phone Number</span>
              <input
                type="tel"
                className="input-modern"
                placeholder="+91 97729 51498"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </label>
          </div>

          <label className="field-label">
            <span>Email Address</span>
            <input
              type="email"
              className="input-modern"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>

          <label className="field-label">
            <span>Street Address</span>
            <textarea
              className="input-modern"
              rows={3}
              placeholder="House/Flat No., Street, Landmark"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            />
          </label>

          <div className="form-grid-2">
            <label className="field-label">
              <span>City</span>
              <input
                type="text"
                className="input-modern"
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                required
              />
            </label>
            <label className="field-label">
              <span>PIN Code</span>
              <input
                type="text"
                className="input-modern"
                placeholder="e.g., 110001"
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                required
              />
            </label>
          </div>

          <div className="payment-placeholder-box">
            <h3>Payment Method</h3>
            <p>
              Online payment integration (UPI, Cards, Net Banking, COD) will be connected in the
              backend phase.
            </p>
            <span className="disabled-badge">Payment Gateway Not Connected</span>
          </div>

          {showNotice && (
            <div className="alert-info-box">
              <IconInfo size={18} />
              <span>
                This is a frontend-only preview — your details were <strong>not</strong> submitted
                to any server and no order was placed. Return to the Cart or Contact page for
                assistance.
              </span>
            </div>
          )}

          <div className="checkout-form-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              Preview Readiness Check
            </button>
            <Link to="/cart" className="btn btn-outline-subtle btn-lg">
              Back to Cart
            </Link>
          </div>
        </form>

        {/* Order Summary Snapshot */}
        <aside className="cart-summary-card">
          <h2 className="summary-title">Order Preview ({itemCount} items)</h2>
          <div className="checkout-items-mini">
            {cart.map((item) => (
              <div key={item.cartKey} className="mini-item-row">
                <img
                  src={item.image || FALLBACK_IMAGE}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <div className="mini-item-info">
                  <strong>{item.name}</strong>
                  <span>Qty {item.quantity}</span>
                </div>
                <span className="mini-item-price">
                  {formatPrice(getEffectivePrice(item) * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <dl className="summary-rows">
            <div className="summary-row">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            {discountSavings > 0 && (
              <div className="summary-row savings">
                <dt>Catalog Savings</dt>
                <dd>-{formatPrice(discountSavings)}</dd>
              </div>
            )}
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

          <Link to="/contact" className="btn btn-outline-subtle btn-full">
            Request Custom Quote Instead <IconArrowRight size={15} />
          </Link>

          <div className="summary-trust">
            <IconShield size={15} />
            <span>Demo preview only — zero payment processed</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
