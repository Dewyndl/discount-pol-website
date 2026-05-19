import { MessageCircle, Phone, Send } from 'lucide-react';

import { useAppState } from '../state/AppStateContext';
import { getPhoneHref, getTelegramHref, getWhatsappHref } from '../utils/contactLinks';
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
  const phoneHref = getPhoneHref(contacts);
  const whatsappLink = getWhatsappHref(contacts);
  const telegramLink = getTelegramHref(contacts);
  const whatsappHref = contactText ? `${whatsappLink}?text=${contactText}` : whatsappLink;
  const telegramHref = contactText ? `${telegramLink}?text=${contactText}` : telegramLink;

  return (
    <div className={`contact-links ${compact ? 'contact-links--compact' : ''} ${className}`.trim()} aria-label="Способы связи">
      <a className="contact-links__item contact-links__item--phone" href={phoneHref} aria-label={`Позвонить: ${contacts.phoneText}`}>
        <Phone aria-hidden="true" size={18} />
      </a>
      <a
        className="contact-links__item contact-links__item--whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`${contacts.whatsappText}: открыть в новом окне`}
      >
        <MessageCircle aria-hidden="true" size={18} />
      </a>
      <a
        className="contact-links__item contact-links__item--telegram"
        href={telegramHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`${contacts.telegramText}: открыть в новом окне`}
      >
        <Send aria-hidden="true" size={18} />
      </a>
    </div>
  );
}
