/** Sends a copy of the product photo into the bag button, so it is clear where the item went. */
export function flyToBag(source: Element | null | undefined): void {
  const image = source?.querySelector("img");
  const target = document.querySelector("[data-bag-target]");
  if (!image || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const from = image.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const copy = image.cloneNode() as HTMLImageElement;
  copy.removeAttribute("id");
  copy.alt = "";
  Object.assign(copy.style, {
    position: "fixed",
    inset: "auto",
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    zIndex: "200",
    pointerEvents: "none",
    transformOrigin: "0 0",
    clipPath: "none",
  });
  document.body.append(copy);

  const scale = 28 / from.width;
  const x = to.left + to.width / 2 - from.left - 14;
  const y = to.top + to.height / 2 - from.top - (from.height * scale) / 2;

  copy
    .animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${x * 0.35}px, ${y * 0.15}px) scale(0.55)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0.6 },
      ],
      { duration: 750, easing: "cubic-bezier(0.76, 0, 0.18, 1)" },
    )
    .finished.finally(() => copy.remove());
}
