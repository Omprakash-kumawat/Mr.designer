import { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  getEffectivePrice,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../utils/formatPrice';

export const CartContext = createContext();

const CART_STORAGE_KEY = 'mr_designer_cart_v2';
const LEGACY_CART_KEY = 'cart';

function buildCartKey(productId, selectedVariants = {}, customizationNote = '') {
  const variantSig = Object.keys(selectedVariants || {})
    .sort()
    .map((k) => `${k}:${selectedVariants[k]}`)
    .join('|');
  const noteSig = (customizationNote || '').trim().toLowerCase();
  return `${productId}__${variantSig}__${noteSig}`;
}

function normalizeCartItem(raw) {
  if (!raw) return null;
  const price = Number(raw.price) || 0;
  const discountPrice =
    raw.discountPrice !== undefined && raw.discountPrice !== null
      ? Number(raw.discountPrice)
      : null;
  const image = raw.image || (Array.isArray(raw.images) && raw.images[0]) || raw.imageUrl || '';
  const selectedVariants = raw.selectedVariants || {};
  const customizationNote = raw.customizationNote || '';
  const cartKey = raw.cartKey || buildCartKey(raw.id, selectedVariants, customizationNote);
  return {
    cartKey,
    id: raw.id,
    slug: raw.slug || '',
    name: raw.name || 'Product',
    category: raw.category || '',
    subcategory: raw.subcategory || '',
    price,
    discountPrice,
    image,
    stockStatus: raw.stockStatus || 'in-stock',
    selectedVariants,
    customizationNote,
    quantity: Math.max(1, Number(raw.quantity) || 1),
  };
}

function loadInitialCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY) || localStorage.getItem(LEGACY_CART_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeCartItem).filter(Boolean);
  } catch {
    return [];
  }
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(loadInitialCart);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* ignore storage quota errors */
    }
  }, [cart]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  /**
   * Add a product to cart. Supports optional quantity, selectedVariants, customizationNote.
   * Properly merges duplicates sharing the same product + variants + customization note.
   */
  const addToCart = useCallback(
    (product, options = {}) => {
      if (!product) return;
      const qty = Math.max(1, Number(options.quantity ?? 1) || 1);
      const selectedVariants = options.selectedVariants || {};
      const customizationNote = (options.customizationNote || '').trim();
      const cartKey = buildCartKey(product.id, selectedVariants, customizationNote);

      setCart((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: Math.min(99, item.quantity + qty) }
              : item
          );
        }
        const item = normalizeCartItem({
          ...product,
          cartKey,
          selectedVariants,
          customizationNote,
          quantity: qty,
        });
        return item ? [...prev, item] : prev;
      });

      if (!options.silent) {
        showToast(`${product.name} added to cart`);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (cartKeyOrId) => {
      setCart((prev) =>
        prev.filter((item) => item.cartKey !== cartKeyOrId && item.id !== cartKeyOrId)
      );
      showToast('Item removed from cart', 'info');
    },
    [showToast]
  );

  const updateQuantity = useCallback((cartKeyOrId, quantity) => {
    const nextQty = Number(quantity);
    if (nextQty <= 0) {
      setCart((prev) =>
        prev.filter((item) => item.cartKey !== cartKeyOrId && item.id !== cartKeyOrId)
      );
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.cartKey === cartKeyOrId || item.id === cartKeyOrId
          ? { ...item, quantity: Math.min(99, nextQty) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    showToast('Cart cleared', 'info');
  }, [showToast]);

  const totals = useMemo(() => {
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const originalSubtotal = cart.reduce(
      (acc, item) => acc + (Number(item.price) || 0) * item.quantity,
      0
    );
    const subtotal = cart.reduce(
      (acc, item) => acc + getEffectivePrice(item) * item.quantity,
      0
    );
    const discountSavings = Math.max(0, originalSubtotal - subtotal);
    const shipping =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shipping;
    const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

    return {
      itemCount,
      originalSubtotal,
      subtotal,
      discountSavings,
      shipping,
      total,
      freeShippingRemaining,
    };
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toast,
        dismissToast: () => setToast(null),
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
