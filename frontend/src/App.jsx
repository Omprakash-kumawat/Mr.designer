import { useContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Store from './pages/Store';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import CheckoutPreview from './pages/CheckoutPreview';
import About from './pages/About';
import Contact from './pages/Contact';
import BgRemove from './pages/BgRemove';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, CartContext } from './context/CartContext';
import { IconCheck, IconInfo, IconClose } from './components/common/Icons';
import WhatsAppButton from './components/common/WhatsAppButton';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function GlobalToast() {
  const { toast, dismissToast } = useContext(CartContext);
  if (!toast) return null;

  return (
    <div className={`toast-banner ${toast.type || 'success'}`} role="status" aria-live="polite">
      {toast.type === 'info' ? <IconInfo size={18} /> : <IconCheck size={18} />}
      <span>{toast.message}</span>
      <button type="button" onClick={dismissToast} aria-label="Dismiss notification">
        <IconClose size={15} />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <div className="page">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/store" element={<Store />} />
                <Route path="/product/:slug" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<CheckoutPreview />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/bgremove" element={<BgRemove />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
            <WhatsAppButton />
            <GlobalToast />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
