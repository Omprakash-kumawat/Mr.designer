import { useState, useEffect, useContext, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import { CATEGORIES } from '../../data/categories';
import {
  IconSearch,
  IconCart,
  IconChevronDown,
  IconMenu,
  IconClose,
  IconUser,
  IconArrowRight,
} from '../common/Icons';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { itemCount } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const catRef = useRef(null);
  const userRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [prevLocationKey, setPrevLocationKey] = useState(`${location.pathname}${location.search}`);
  const currentLocationKey = `${location.pathname}${location.search}`;
  if (prevLocationKey !== currentLocationKey) {
    setPrevLocationKey(currentLocationKey);
    setMobileOpen(false);
    setCatMenuOpen(false);
    setSearchOpen(false);
    setUserMenuOpen(false);
  }

  // Outside click handler
  useEffect(() => {
    const handleClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatMenuOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setCatMenuOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      navigate('/store');
    } else {
      navigate(`/store?q=${encodeURIComponent(q)}`);
    }
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" aria-label="Mr.Designer Home">
          <img src="/logo.jpg" alt="Mr.Designer" className="brand-logo-img" />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Home
          </NavLink>

          <NavLink
            to="/store"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Store
          </NavLink>

          {/* Categories Mega Menu */}
          <div
            className="nav-dropdown-wrap"
            ref={catRef}
            onMouseEnter={() => setCatMenuOpen(true)}
            onMouseLeave={() => setCatMenuOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${catMenuOpen ? 'is-active' : ''}`}
              aria-expanded={catMenuOpen}
              onClick={() => setCatMenuOpen((prev) => !prev)}
            >
              Categories
              <IconChevronDown size={15} className={`chevron-rot ${catMenuOpen ? 'open' : ''}`} />
            </button>

            {catMenuOpen && (
              <div className="mega-menu" role="menu">
                <div className="mega-menu-grid">
                  {CATEGORIES.map((cat) => (
                    <div key={cat.slug} className="mega-col">
                      <Link
                        to={`/store?category=${cat.slug}`}
                        className="mega-col-title"
                        style={{ color: cat.accent }}
                        onClick={() => setCatMenuOpen(false)}
                      >
                        {cat.name}
                      </Link>
                      <ul className="mega-list">
                        {cat.subcategories.slice(0, 6).map((sub) => (
                          <li key={sub.slug}>
                            <Link
                              to={`/store?category=${cat.slug}&sub=${sub.slug}`}
                              className="mega-link"
                              onClick={() => setCatMenuOpen(false)}
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                        {cat.subcategories.length > 6 && (
                          <li>
                            <Link
                              to={`/store?category=${cat.slug}`}
                              className="mega-link mega-more"
                              onClick={() => setCatMenuOpen(false)}
                            >
                              View all ({cat.subcategories.length}) <IconArrowRight size={13} />
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mega-footer">
                  <Link
                    to="/bgremove"
                    className="mega-tool-link"
                    onClick={() => setCatMenuOpen(false)}
                  >
                    Free BG Remover Tool
                  </Link>
                  <Link
                    to="/store"
                    className="mega-view-all"
                    onClick={() => setCatMenuOpen(false)}
                  >
                    Explore Full Store <IconArrowRight size={14} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink
            to="/about"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Contact
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon-btn"
            aria-label="Search products"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <IconSearch size={19} />
          </button>

          <Link to="/cart" className="nav-icon-btn nav-cart-btn" aria-label={`Shopping cart (${itemCount} items)`}>
            <IconCart size={20} />
            {itemCount > 0 && <span className="cart-badge">{itemCount > 99 ? '99+' : itemCount}</span>}
          </Link>

          {/* Show account control only when an existing frontend AuthContext session exists */}
          {user && (
            <div className="nav-user-wrap" ref={userRef}>
              <button
                type="button"
                className="nav-user-btn"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-label="User account menu"
              >
                <IconUser size={18} />
                <span className="nav-user-name">{user.name?.split(' ')[0]}</span>
              </button>
              {userMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-head">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                  <button type="button" className="user-dropdown-logout" onClick={handleLogout}>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            className="nav-icon-btn mobile-menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="nav-search-bar">
          <form onSubmit={handleSearchSubmit} className="nav-search-form" role="search">
            <IconSearch size={18} className="nav-search-icon" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search visiting cards, acrylic name plates, UV keychains, canvas..."
              aria-label="Search products"
              className="nav-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="nav-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <IconClose size={16} />
              </button>
            )}
            <button type="submit" className="btn btn-primary btn-sm">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <form onSubmit={handleSearchSubmit} className="mobile-search-form">
            <IconSearch size={17} className="nav-search-icon" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
            />
          </form>

          <nav className="mobile-nav-list">
            <NavLink to="/" end className="mobile-nav-link">
              Home
            </NavLink>
            <NavLink to="/store" className="mobile-nav-link">
              Store
            </NavLink>

            <button
              type="button"
              className="mobile-nav-link mobile-cat-toggle"
              aria-expanded={mobileCatsOpen}
              onClick={() => setMobileCatsOpen((prev) => !prev)}
            >
              <span>Categories</span>
              <IconChevronDown size={17} className={`chevron-rot ${mobileCatsOpen ? 'open' : ''}`} />
            </button>

            {mobileCatsOpen && (
              <div className="mobile-cat-group">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/store?category=${cat.slug}`}
                    className="mobile-cat-link"
                  >
                    <span className="cat-dot" style={{ background: cat.accent }} />
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}

            <NavLink to="/about" className="mobile-nav-link">
              About Us
            </NavLink>
            <NavLink to="/contact" className="mobile-nav-link">
              Contact Us
            </NavLink>
            <NavLink to="/bgremove" className="mobile-nav-link">
              BG Remover Tool
            </NavLink>
            <NavLink to="/cart" className="mobile-nav-link mobile-cart-row">
              <span>Shopping Cart</span>
              {itemCount > 0 && <span className="cart-badge static">{itemCount}</span>}
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
