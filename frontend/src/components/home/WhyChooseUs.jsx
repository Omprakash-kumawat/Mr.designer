import {
  IconPrinter,
  IconClock,
  IconLayers,
  IconTag,
  IconShield,
  IconTruck,
} from '../common/Icons';

const PILLARS = [
  {
    icon: IconPrinter,
    title: 'Color-Accurate Production',
    desc: 'Calibrated digital offset, eco-solvent, and direct UV flatbed presses deliver crisp detail every time.',
    color: '#0284c7',
    bg: '#e0f2fe',
  },
  {
    icon: IconLayers,
    title: 'Precision CNC & Laser Cutting',
    desc: 'Clean flame-polished acrylic edges, layered 3D lettering, and intricate MDF woodwork crafted in-house.',
    color: '#d97706',
    bg: '#fef3c7',
  },
  {
    icon: IconClock,
    title: 'Fast Turnaround Times',
    desc: 'Express dispatch on stamps, ID cards, digital prints, and standard custom orders with clear ETAs.',
    color: '#7c3aed',
    bg: '#ede9fe',
  },
  {
    icon: IconTag,
    title: 'Transparent Value Pricing',
    desc: 'Honest upfront prices with built-in savings and bulk-friendly packs for teams, events & businesses.',
    color: '#db2777',
    bg: '#fce7f3',
  },
  {
    icon: IconShield,
    title: 'Quality-Checked Packaging',
    desc: 'Every frame, acrylic plate, and print run is inspected and cushioned in protective packaging.',
    color: '#059669',
    bg: '#d1fae5',
  },
  {
    icon: IconTruck,
    title: 'Reliable Doorstep Delivery',
    desc: 'Careful shipping across India with free delivery automatically applied on orders above ₹999.',
    color: '#0f172a',
    bg: '#e2e8f0',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="container">
        <div className="section-head-center">
          <span className="section-badge neutral">Why Choose Mr.Designer</span>
          <h2 className="section-title">Craftsmanship You Can See &amp; Feel</h2>
          <p className="section-subtitle">
            Combining modern printing technology with creative attention to detail so every piece
            represents you at its best.
          </p>
        </div>

        <div className="why-grid">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="why-card">
                <div className="why-icon" style={{ color: item.color, background: item.bg }}>
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
