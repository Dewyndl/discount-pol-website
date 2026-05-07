import { MessageCircle, Phone, Send } from 'lucide-react';

import { contactSettings } from '../data/settings';
import { buildProductContactText } from '../utils/format';

interface ContactLinksProps {
  productName?: string;
  compact?: boolean;
  className?: string;
}

export function ContactLinks({ productName, compact = false, className = '' }: ContactLinksProps) {
  const contactText = productName ? buildProductContactText(productName) : undefined;
  const whatsappHref = contactText ? `${contactSettings.whatsappLink}?text=${contactText}` : contactSettings.whatsappLink;
  const telegramHref = contactText ? `${contactSettings.telegramLink}?text=${contactText}` : contactSettings.telegramLink;

  return (
    <div className={`contact-links ${compact ? 'contact-links--compact' : ''} ${className}`.trim()}>
      <a className="contact-links__item contact-links__item--phone" href={contactSettings.phoneLink}>
        <Phone aria-hidden="true" size={18} />
        <span>{compact ? 'Позвонить' : contactSettings.phoneText}</span>
      </a>
      <a className="contact-links__item contact-links__item--whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
        <MessageCircle aria-hidden="true" size={18} />
        <span>{contactSettings.whatsappText}</span>
      </a>
      <a className="contact-links__item contact-links__item--telegram" href={telegramHref} target="_blank" rel="noreferrer">
        <Send aria-hidden="true" size={18} />
        <span>{contactSettings.telegramText}</span>
      </a>
    </div>
  );
}
