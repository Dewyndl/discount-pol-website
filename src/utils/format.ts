export function formatPrice(value: number, unit: string) {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₽/${unit}`;
}

export function formatMoney(value: number) {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
}

export function buildProductContactText(productName: string) {
  return encodeURIComponent(`Здравствуйте! Подскажите, пожалуйста, по позиции: ${productName}`);
}

export function pluralizePackages(value: number) {
  const mod10 = value % 10;
  const mod100 = value % 100;

  if (mod10 === 1 && mod100 !== 11) return 'упаковка';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'упаковки';
  return 'упаковок';
}
