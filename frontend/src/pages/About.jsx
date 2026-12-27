import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import SmartImage from '../components/common/SmartImage';
import Breadcrumb from '../components/common/Breadcrumb';
import { IconArrowRight, IconLayers, IconPrinter, IconSparkles, IconGift } from '../components/common/Icons';

const STATS = [
  { value: '10,000+', label: 'Custom Orders Crafted' },
  { value: '30+', label: 'Print & Craft Categories' },
  { value: '99%', label: 'Color Accuracy Check' },
  { value: '2–5 Days', label: 'Typical Dispatch Time' },
];

const CAPABILITIES = [
  {
    icon: IconPrinter,
    title: 'Digital & Large-Format Printing',
    desc: 'Offset-grade business cards, booklets, outdoor flex banners, menu cards, stickers, and precision CAD layouts.',
  },
  {
    icon: IconGift,
    title: 'Photo & Personalized Gifting',
    desc: 'Archival canvas prints, custom photo frames, bio-washed printed T-shirts, and stainless steel flasks.',
  },
  {
    icon: IconLayers,
    title: 'Acrylic CNC & Laser Craft',
    desc: 'Mirror-finish name plates, glowing LED reception signs, architectural CNC panels, and layered MDF mandalas.',
  },
  {
    icon: IconSparkles,
    title: 'Direct Flatbed UV Printing',
    desc: 'Vibrant raised-ink UV prints cured straight onto crystal acrylic blocks, keychains, awards, and photo panels.',
  },
];

export default function About() {
  return (
    <div className="info-page animate-fade-in">
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

        <div className="about-hero">
          <div className="about-hero-copy">
            <span className="section-badge neutral">About Mr.Designer</span>
            <h1>Where Design Meets Precision Print &amp; Craft</h1>
            <p>
              Mr.Designer is a creative printing and custom fabrication brand built around one
              simple belief: <em>“Creativity is my passion.”</em> Whether you’re a growing business
              refreshing your brand collateral, a family celebrating a milestone, or a designer
              needing CNC-cut acrylic signage, we bring modern production quality to every project.
            </p>
            <div className="hero-cta-row">
              <Link to="/store" className="btn btn-primary btn-sm">
                Browse Our Store <IconArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-outline-dark btn-sm">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="about-hero-media">
            <SmartImage
              src="/images/digital-printing.jpg"
              alt="Mr.Designer CMYK color proof printing"
              aspectRatio="4 / 3"
            />
          </div>
        </div>

        <div className="stats-strip">
          {STATS.map((s) => (
            <div key={s.label} className="stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <section className="about-capabilities">
          <div className="section-head-center">
            <span className="section-badge neutral">What We Craft</span>
            <h2 className="section-title">Four Specialized Production Pillars</h2>
          </div>

          <div className="cap-grid">
            {CAPABILITIES.map((c, idx) => {
              const Icon = c.icon;
              const cat = CATEGORIES[idx];
              return (
                <Link
                  key={c.title}
                  to={cat ? `/store?category=${cat.slug}` : '/store'}
                  className="cap-card"
                >
                  <div
                    className="why-icon"
                    style={{
                      color: cat?.accent || '#0284c7',
                      background: cat?.accentSoft || '#e0f2fe',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <span className="cat-card-cta" style={{ color: cat?.accent || '#0284c7' }}>
                    Explore Collection <IconArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
