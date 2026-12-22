/**
 * The product page needs a larger file than the grid. Until it arrives, the page shows the
 * one the visitor just clicked, so the photo never goes blank while it grows.
 */
const clicked = new Map<string, string>();

export function rememberPhoto(slug: string, image: HTMLImageElement | null | undefined): void {
  if (image?.currentSrc) clicked.set(slug, image.currentSrc);
}

export function recallPhoto(slug: string): string | undefined {
  return clicked.get(slug);
}
