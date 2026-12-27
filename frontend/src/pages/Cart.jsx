import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { CATEGORIES } from '../data/categories';
import Breadcrumb from '../components/common/Breadcrumb';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import { IconArrowRight, IconBag, IconTrash } from '../components/common/Icons';

export default function Cart() {
  const {
    cart,
    itemCount,
    originalSubtotal,
    subtotal,
    discountSavings,
    shipping,
    total,
    freeShippingRemaining,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  return (
    <div className="container cart-page animate-fade-in">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shopping Cart' }]} />

      <div className="cart-page-head">
        <div>
          <h1>Shopping Cart</h1>
          <p>
            {itemCount > 0
              ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} saved in your cart`
              : 'Your cart is currently empty'}
          </p>
        </div>

        {cart.length > 0 && (
          <button type="button" className="btn btn-outline-danger btn-sm" onClick={clearCart}>
            <IconTrash size={15} /> Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-box">
          <div className="empty-icon-circle large">
            <IconBag size={34} />
          </div>
          <h2>Your cart is waiting for something creative</h2>
          <p>
            Explore custom visiting cards, photo frames, laser-cut acrylic name plates, and UV
            printed gifts to get started.
          </p>
          <Link to="/store" className="btn btn-primary btn-lg">
            Start Shopping <IconArrowRight size={17} />
          </Link>

          <div className="empty-cart-cats">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/store?category=${cat.slug}`}
                className="empty-cat-tile"
                style={{ '--cat-accent': cat.accent }}
              >
                <span className="cat-dot" style={{ background: cat.accent }} />
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="cart-items-col">
            {cart.map((item) => (
              <CartItem
                key={item.cartKey}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <CartSummary
            itemCount={itemCount}
            originalSubtotal={originalSubtotal}
            subtotal={subtotal}
            discountSavings={discountSavings}
            shipping={shipping}
            total={total}
            freeShippingRemaining={freeShippingRemaining}
          />
        </div>
      )}
    </div>
  );
}
