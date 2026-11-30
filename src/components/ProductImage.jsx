import { useEffect, useState } from "react";
import { BotanicalSprig } from "./BotanicalMotifs";

/**
 * Displays a product photograph with lazy loading and an editorial botanical
 * placeholder fallback whenever an image file is missing or not yet provided.
 */
export default function ProductImage({
  src,
  alt,
  productName,
  slotLabel,
  className = "",
  imgClassName = "",
  eager = false,
  compact = false,
}) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || `${productName} image placeholder`}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFE8DC] via-[#F8F5EE] to-[#E6DDCC] text-center ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-2 rounded-[inherit] border border-[#B89A62]/25"
          aria-hidden="true"
        />
        <BotanicalSprig
          className={
            compact
              ? "w-6 h-6 text-[#87947A]/80"
              : "w-11 h-11 text-[#87947A]/85 mb-2"
          }
        />
        {!compact && (
          <div className="px-4 max-w-[220px]">
            <p className="font-serif text-base sm:text-lg font-medium text-[#344B38] leading-snug">
              {productName}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#87947A]">
              {slotLabel || "Photo Coming Soon"}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`block h-full w-full object-cover object-center ${className} ${imgClassName}`}
    />
  );
}
