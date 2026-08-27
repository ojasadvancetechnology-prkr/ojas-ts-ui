import { useEffect, useState } from "react";

// Inline dark placeholder shown when an image fails to load.
// Matches the OJAS navy so a broken tile still reads as intentional.
export const IMG_FALLBACK =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'>" +
      "<rect width='400' height='300' fill='#0d1a27'/>" +
      "<g fill='none' stroke='#20455a' stroke-width='2' stroke-linejoin='round'>" +
      "<rect x='150' y='112' width='100' height='76' rx='7'/>" +
      "<circle cx='176' cy='140' r='10'/>" +
      "<path d='M150 172l30-26 22 20 26-32 22 18v36z'/>" +
      "</g></svg>"
  );

/**
 * Drop-in replacement for <img> that falls back to a placeholder on error.
 * Same props as <img>; pass `fallback` to override the placeholder.
 */
export default function Img({ src, fallback = IMG_FALLBACK, alt = "", onError, ...rest }) {
  const [failed, setFailed] = useState(false);

  // Reset when the source changes (component reused across routes/items).
  useEffect(() => {
    setFailed(false);
  }, [src]);

  const handleError = (event) => {
    if (!failed) setFailed(true);
    onError?.(event);
  };

  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      onError={handleError}
      {...rest}
    />
  );
}
