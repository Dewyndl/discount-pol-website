import { MessageCircle, Phone, Send } from 'lucide-react';

import { useAppState } from '../state/AppStateContext';
import { buildProductContactText } from '../utils/format';

interface ContactLinksProps {
  productName?: string;
  compact?: boolean;
  className?: string;
}

export function ContactLinks({ productName, compact = false, className = '' }: ContactLinksProps) {
  const {
    state: { contacts },
  } = useAppState();
  const contactText = productName ? buildProductContactText(productName) : undefined;
  const whatsappHref = contactText ? `${contacts.whatsappLink}?text=${contactText}` : contacts.whatsappLink;
  const telegramHref = contactText ? `${contacts.telegramLink}?text=${contactText}` : contacts.telegramLink;

  return (
    <div className={`contact-links ${compact ? 'contact-links--compact' : ''} ${className}`.trim()} aria-label="Способы связи">
      <a className="contact-links__item contact-links__item--phone" href={contacts.phoneLink} aria-label={`Позвонить: ${contacts.phoneText}`}>
        <Phone aria-hidden="true" size={18} />
        <span>{compact ? 'Позвонить' : contacts.phoneText}</span>
      </a>
      <a
        className="contact-links__item contact-links__item--whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`${contacts.whatsappText}: открыть в новом окне`}
      >
        <MessageCircle aria-hidden="true" size={18} />
        <span>{contacts.whatsappText}</span>
      </a>
      <a
        className="contact-links__item contact-links__item--telegram"
        href={telegramHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`${contacts.telegramText}: открыть в новом окне`}
      >
        <Send aria-hidden="true" size={18} />
        <span>{contacts.telegramText}</span>
      </a>
    </div>
  );
}
