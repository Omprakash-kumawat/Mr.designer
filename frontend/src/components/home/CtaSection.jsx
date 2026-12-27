import { Link } from 'react-router-dom';
import { IconArrowRight } from '../common/Icons';

export default function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-box">
          <div className="cta-glow" aria-hidden="true" />
          <div className="cta-copy">
            <span className="cta-eyebrow">Ready to Create?</span>
            <h2>Bring Your Brand, Gift, or Space to Life</h2>
            <p>
              Browse our full catalog of customizable printing services, personalized gifts,
              Acrylic CNC designs, and UV printed products — or reach out for a custom bulk quote.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/store" className="btn btn-light btn-lg">
              Visit the Store <IconArrowRight size={17} />
            </Link>
            <Link to="/contact" className="btn btn-outline-light btn-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
