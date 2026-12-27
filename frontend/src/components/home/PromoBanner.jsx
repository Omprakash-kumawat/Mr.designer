import { Link } from 'react-router-dom';
import SmartImage from '../common/SmartImage';
import { IconArrowRight, IconSparkles } from '../common/Icons';

export default function PromoBanner() {
  return (
    <section className="promo-banner-section">
      <div className="container">
        <div className="promo-grid">
          {/* Primary wide feature banner */}
          <div className="promo-card promo-primary">
            <div className="promo-card-content">
              <span className="promo-chip">
                <IconSparkles size={14} /> Featured Craft
              </span>
              <h3>Acrylic CNC Signage &amp; Glowing LED Displays</h3>
              <p>
                Precision laser-cut home name plates, illuminated reception logos, and multi-layer
                MDF mandalas engineered to stand out.
              </p>
              <Link to="/store?category=acrylic-cnc" className="btn btn-light">
                Shop Acrylic &amp; CNC <IconArrowRight size={16} />
              </Link>
            </div>
            <div className="promo-card-media">
              <SmartImage
                src="/images/acrylic-name-design.jpg"
                alt="Custom mirror-gold acrylic name plate"
                aspectRatio="4 / 3"
              />
            </div>
          </div>

          {/* Side secondary banners */}
          <div className="promo-stack">
            <div className="promo-card promo-secondary tint-violet">
              <div>
                <span className="promo-mini-label">Direct Flatbed Ink</span>
                <h4>UV Printing Collection</h4>
                <p>Vivid, scratch-proof prints on crystal acrylic, photo panels &amp; keychains.</p>
                <Link to="/store?category=uv-printing" className="promo-text-link">
                  Browse UV Prints <IconArrowRight size={15} />
                </Link>
              </div>
              <img src="/images/uv-keychain.jpg" alt="UV printed keychains" className="promo-thumb" />
            </div>

            <div className="promo-card promo-secondary tint-sky">
              <div>
                <span className="promo-mini-label">Free Online Utility</span>
                <h4>Prepare Print-Ready Images</h4>
                <p>Remove photo backgrounds cleanly in seconds before ordering custom merchandise.</p>
                <Link to="/bgremove" className="promo-text-link">
                  Open BG Remover <IconArrowRight size={15} />
                </Link>
              </div>
              <img src="/printedTshirt.webp" alt="Custom printed apparel" className="promo-thumb" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
