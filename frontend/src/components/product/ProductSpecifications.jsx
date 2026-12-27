import { useState } from 'react';
import { IconCheck, IconTruck, IconSparkles } from '../common/Icons';

const TABS = [
  { id: 'description', label: 'Detailed Description' },
  { id: 'specs', label: 'Specifications' },
  { id: 'customization', label: 'Customization Info' },
  { id: 'shipping', label: 'Shipping & Delivery' },
];

export default function ProductSpecifications({ product }) {
  const [activeTab, setActiveTab] = useState('description');
  const specEntries = Object.entries(product.specifications || {});

  return (
    <section className="pdp-tabs-section">
      <div className="pdp-tab-bar" role="tablist" aria-label="Product details tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`pdp-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="pdp-tab-panel" role="tabpanel">
        {activeTab === 'description' && (
          <div className="tab-prose animate-fade-in">
            <h3>About {product.name}</h3>
            <p>{product.description}</p>
            <ul className="tab-checklist">
              <li>
                <IconCheck size={16} /> Printed and finished with precision-calibrated color accuracy.
              </li>
              <li>
                <IconCheck size={16} /> Suitable for personal gifting, events, retail &amp; corporate branding.
              </li>
              <li>
                <IconCheck size={16} /> Multi-step quality check and protective moisture-safe packaging.
              </li>
            </ul>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="animate-fade-in">
            <h3>Technical Specifications</h3>
            {specEntries.length > 0 ? (
              <table className="specs-table">
                <tbody>
                  {specEntries.map(([key, val]) => (
                    <tr key={key}>
                      <th>{key}</th>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>Specifications will be confirmed with your custom print request.</p>
            )}
          </div>
        )}

        {activeTab === 'customization' && (
          <div className="tab-prose animate-fade-in">
            <h3>
              <IconSparkles size={18} /> How Customization Works
            </h3>
            <p>
              Every Mr.Designer product can be personalized with your name, logo, colors, event
              details, or custom artwork. Use the customization field above to leave a quick note
              before adding to cart.
            </p>
            <div className="custom-steps-grid">
              <div className="custom-step">
                <span className="step-num">1</span>
                <strong>Select Variants</strong>
                <p>Choose your preferred size, paper stock, finish, or pack size.</p>
              </div>
              <div className="custom-step">
                <span className="step-num">2</span>
                <strong>Share Print Details</strong>
                <p>Add text notes or select a local artwork reference file name.</p>
              </div>
              <div className="custom-step">
                <span className="step-num">3</span>
                <strong>Design Proofing</strong>
                <p>When live backend orders launch, our team confirms digital proofs prior to print.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="tab-prose animate-fade-in">
            <h3>
              <IconTruck size={18} /> Shipping &amp; Turnaround (Static Demo Info)
            </h3>
            <p className="shipping-note-banner">
              Note: Delivery timelines shown below are static placeholder estimates for the frontend
              preview. Live courier tracking and pin-code checks will connect in a future backend phase.
            </p>
            <table className="specs-table">
              <tbody>
                <tr>
                  <th>Standard Production</th>
                  <td>{product.specifications?.Turnaround || '2–5 Business Days'}</td>
                </tr>
                <tr>
                  <th>Free Shipping</th>
                  <td>Available on all orders of ₹999 and above</td>
                </tr>
                <tr>
                  <th>Standard Delivery Fee</th>
                  <td>₹79 flat rate on orders below ₹999</td>
                </tr>
                <tr>
                  <th>Transit Estimate</th>
                  <td>3–6 business days post-dispatch across India</td>
                </tr>
                <tr>
                  <th>Damaged in Transit</th>
                  <td>Replaceable within 48 hours of delivery with unboxing photo</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
