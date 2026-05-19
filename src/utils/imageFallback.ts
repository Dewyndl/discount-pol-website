import type { SyntheticEvent } from 'react';

export const fallbackImage = '/flooring-placeholder.svg';

export function handleImageFallback(event: SyntheticEvent<HTMLImageElement>) {
  if (event.currentTarget.src.endsWith(fallbackImage)) return;
  event.currentTarget.src = fallbackImage;
}
