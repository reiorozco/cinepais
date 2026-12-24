/**
 * True when `src` points at an SVG file (query string ignored).
 *
 * SVG must never go through the Next.js image optimizer: it can carry script,
 * and serving it from `/_next/image` is what `images.dangerouslyAllowSVG`
 * enables (see GHSA-2464-fhr4-w9xw). Pass the result as `unoptimized` on
 * `next/image` so the browser loads the file as-is from `public/`. Next.js does
 * the same on its own while `dangerouslyAllowSVG` is off; saying it at the call
 * site keeps SVG out of the optimizer even if that flag ever comes back.
 */
export function isSvgSrc(src: string): boolean {
  return src.split("?", 1)[0].toLowerCase().endsWith(".svg");
}
