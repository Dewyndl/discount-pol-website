import type { ContactSettings } from '../types';

function digits(value: string) {
  return value.replace(/\D/g, '');
}

function phoneForExternalLink(value: string) {
  const normalized = digits(value);
  if (normalized.length === 11 && normalized.startsWith('8')) return `7${normalized.slice(1)}`;
  return normalized;
}

export function getPhoneHref(contacts: ContactSettings) {
  return `tel:+${phoneForExternalLink(contacts.phoneText)}`;
}

export function getWhatsappHref(contacts: ContactSettings) {
  return `https://wa.me/${phoneForExternalLink(contacts.whatsappText || contacts.phoneText)}`;
}

export function getTelegramHref(contacts: ContactSettings) {
  const username = contacts.telegramText.trim().replace(/^@/, '').replace(/^https?:\/\/t\.me\//, '').replace(/^t\.me\//, '');
  return username ? `https://t.me/${username}` : contacts.telegramLink;
}
