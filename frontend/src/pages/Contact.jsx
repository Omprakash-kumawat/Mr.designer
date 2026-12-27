import { useState } from 'react';
import Breadcrumb from '../components/common/Breadcrumb';
import { IconClock, IconInfo, IconMail, IconMapPin, IconPhone } from '../components/common/Icons';

const FAQS = [
  {
    q: 'Can I request custom sizes for Acrylic Name Plates or Flex Banners?',
    a: 'Yes! Most signage, CNC cuts, and banners can be fabricated in custom dimensions. Mention your desired size in the inquiry note.',
  },
  {
    q: 'Do you offer bulk pricing for schools, weddings, or corporate teams?',
    a: 'Yes, bulk orders on visiting cards, ID cards, T-shirts, UV keychains, and promotional kits qualify for special pack rates.',
  },
  {
    q: 'How should I share my logo or design files?',
    a: 'Vector files (PDF, AI, SVG) or high-resolution PNG/JPG images give the sharpest print results. You can also prep transparent PNGs using our built-in BG Remover tool.',
  },
  {
    q: 'Is online payment active right now?',
    a: 'This version of Mr.Designer is a frontend storefront preview. Online checkout and live inquiry submission will connect in the backend phase.',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'Custom Print Quote', message: '' });
  const [submittedPreview, setSubmittedPreview] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedPreview(true);
  };

  return (
    <div className="info-page animate-fade-in">
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

        <div className="section-head-center">
          <span className="section-badge neutral">Get in Touch</span>
          <h1 className="section-title">Talk to Mr.Designer</h1>
          <p className="section-subtitle">
            Have questions about custom sizes, bulk business prints, or Acrylic CNC signage? Reach
            out to our team.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Cards */}
          <div className="contact-info-col">
            <div className="contact-card">
              <div className="contact-icon"><IconMapPin size={20} /></div>
              <div>
                <h3>Visit Us</h3>
                <p>Golden Tower, station road Kuchaman City, India</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon"><IconPhone size={20} /></div>
              <div>
                <h3>Call / WhatsApp</h3>
                <a href="tel:+919772951498">+91 97729 51498</a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon"><IconMail size={20} /></div>
              <div>
                <h3>Email Us</h3>
                <a href="mailto:kuchamam99@gmail.com">kuchamam99@gmail.com</a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon"><IconClock size={20} /></div>
              <div>
                <h3>Working Hours</h3>
                <p>Monday – Saturday: 9:30 AM – 8:00 PM</p>
              </div>
            </div>
          </div>

          {/* Frontend-Only Inquiry Form */}
          <form className="contact-form-card" onSubmit={handleSubmit}>
            <h2>Send an Inquiry</h2>
            <p className="checkout-form-sub">
              Frontend demo form — messages are validated locally and not sent to a server yet.
            </p>

            <div className="form-grid-2">
              <label className="field-label">
                <span>Your Name</span>
                <input
                  type="text"
                  className="input-modern"
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                />
              </label>
            </div>

            <div className="form-grid-2">
              <label className="field-label">
                <span>Email Address</span>
                <input
                  type="email"
                  className="input-modern"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label className="field-label">
                <span>Topic</span>
                <select
                  className="input-modern"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                >
                  <option>Custom Print Quote</option>
                  <option>Acrylic CNC &amp; LED Signs</option>
                  <option>UV Printing Bulk Order</option>
                  <option>Photo &amp; Personalized Gifts</option>
                  <option>General Support</option>
                </select>
              </label>
            </div>

            <label className="field-label">
              <span>Project Details</span>
              <textarea
                rows={4}
                required
                className="input-modern"
                placeholder="Tell us the product, size, quantity, and any customization ideas..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>

            {submittedPreview && (
              <div className="alert-info-box">
                <IconInfo size={18} />
                <span>
                  Inquiry form validated! Because this project is frontend-only, no message was
                  dispatched to a backend server. Connect an email/API endpoint when going live.
                </span>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg">
              Preview Message Submission
            </button>
          </form>
        </div>

        {/* FAQ */}
        <section className="faq-section">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            Frequently Asked Questions
          </h2>
          <div className="faq-grid">
            {FAQS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
