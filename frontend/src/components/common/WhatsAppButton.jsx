import { IconWhatsApp } from './Icons';

const WHATSAPP_NUMBER = '919772951498';
const DEFAULT_MESSAGE = 'Hi Mr.Designer! I would like to inquire about custom printing products.';

/**
 * Floating bottom-right WhatsApp button to directly start a chat.
 */
export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat on WhatsApp with Mr.Designer (+91 97729 51498)"
      title="Chat on WhatsApp"
    >
      <IconWhatsApp size={26} />
    </a>
  );
}
