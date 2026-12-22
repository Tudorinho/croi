import data from "@/data/photos.json";

export type PhotoKey = keyof typeof data;

export type Photo = {
  id: string;
  src: string;
  width: number;
  height: number;
  color: string;
  photographer: string;
  profile: string;
  page: string;
};

/** Where to look inside a photo: a focal point (0–1) and how far to zoom towards it. */
export type Shot = { photo: PhotoKey; x?: number; y?: number; zoom?: number };

export const photos = data as Record<PhotoKey, Photo>;

/** Unsplash asks for these two parameters on every link back to a photographer. */
export function creditUrl(url: string): string {
  return `${url}?utm_source=croi_demo_store&utm_medium=referral`;
}

/** Crops on the CDN, so a zoomed detail is still sharp instead of an enlarged thumbnail. */
export function shotSrc({ photo, x = 0.5, y = 0.5, zoom = 1 }: Shot, ratio: string): string {
  const focus = `&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}`;
  return `${photos[photo].src}&fit=crop&ar=${ratio}${focus}`;
}
