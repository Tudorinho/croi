type LoaderArgs = { src: string; width: number; quality?: number };

/** Unsplash resizes on its own CDN, so every breakpoint is just a different query string. */
export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}auto=format&w=${width}&q=${quality ?? 75}`;
}
