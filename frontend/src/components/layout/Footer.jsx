import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { IconMail, IconPhone, IconMapPin, IconClock } from '../common/Icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo-wrap">
            <img src="/logo.jpg" alt="Mr.Designer" className="footer-logo" />
            <div>
              <div className="footer-brand-name">Mr.Designer</div>
              <div className="footer-brand-tag">Creativity is my passion</div>
            </div>
          </Link>
          <p className="footer-bio">
            Your trusted creative partner for high-precision printing, personalized photo gifts,
            laser-cut Acrylic CNC signage, and vibrant direct UV printed products.
          </p>
          <div className="cmyk-bar" aria-hidden="true">
            <span style={{ background: '#00a8e8' }} />
            <span style={{ background: '#e6007e' }} />
            <span style={{ background: '#ffd500' }} />
            <span style={{ background: '#475569' }} />
          </div>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link to={`/store?category=${cat.slug}`}>{cat.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Explore</h4>
          <ul className="footer-links">
            <li>
              <Link to="/store">All Products</Link>
            </li>
            <li>
              <Link to="/store?featured=true">Featured Picks</Link>
            </li>
            <li>
              <Link to="/about">About Mr.Designer</Link>
            </li>
            <li>
              <Link to="/bgremove">BG Remover Tool</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4 className="footer-heading"> Contact</h4>
          <ul className="footer-contact-list">
            <li>
              <IconMapPin size={16} />
              <span>Golden Tower, station road Kuchaman City, India</span>
            </li>
            <li>
              <IconPhone size={16} />
              <a href="tel:+919772951498">+91 97729 51498</a>
            </li>
            <li>
              <IconMail size={16} />
              <a href="mailto:kuchamam99@gmail.com">kuchamam99@gmail.com</a>
            </li>
            <li>
              <IconClock size={16} />
              <span>Mon – Sat: 9:30 AM – 8:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} Mr.Designer. All rights reserved.</p>
          <p className="footer-demo-note">
            Frontend Storefront Preview — Payments &amp; live backend integration coming soon.
          </p>
        </div>
      </div>
    </footer>
  );
}
