import { useState } from "react";
import { BRAND } from "../data/brand";

/**
 * Renders the original brand logo without modifying its appearance (no filters,
 * cropping, or tinting). Falls back cleanly to a botanical monogram if the
 * logo image file has not yet been placed at BRAND.logoPath.
 */
export default function BrandLogo({
  variant = "header",
  showWordmarkWithImage = true,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const isFooter = variant === "footer";

  return (
    <span className="inline-flex items-center gap-3">
      {!imgFailed ? (
        <span
          className={
            isFooter
              ? "inline-flex items-center justify-center rounded-xl bg-[#FAF5ED] p-1.5 shadow-xs"
              : "inline-flex items-center justify-center rounded-lg overflow-hidden"
          }
        >
          <img
            src={BRAND.logoPath}
            alt={`${BRAND.name} logo`}
            onError={() => setImgFailed(true)}
            className={
              isFooter
                ? "h-14 w-auto object-contain"
                : "h-10 sm:h-12 w-auto object-contain"
            }
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-full border ${
            isFooter
              ? "h-11 w-11 border-[#B89A62]/60 bg-[#344B38] text-[#F8F5EE]"
              : "h-10 w-10 border-[#B89A62]/50 bg-[#EFE8DC] text-[#344B38]"
          }`}
          aria-hidden="true"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 5C12.5 5 7.5 9.5 7.5 16C7.5 17.1 7.7 18.1 8 19C8.9 19.3 9.9 19.5 11 19.5C17.5 19.5 22 14.5 22 8C22 6.9 21.8 5.9 21.5 5C20.7 5 19.8 5 19 5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 19C10.5 14 14 10.5 19 7.5"
              stroke="#B89A62"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      )}

      {(imgFailed || showWordmarkWithImage) && (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-serif text-lg sm:text-2xl font-semibold tracking-wide ${
              isFooter ? "text-[#F8F5EE]" : "text-[#344B38]"
            }`}
          >
            {BRAND.name}
          </span>
          <span
            className={`text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] ${
              isFooter ? "text-[#B89A62]" : "text-[#87947A]"
            }`}
          >
            Handmade Botanicals
          </span>
        </span>
      )}
    </span>
  );
}
