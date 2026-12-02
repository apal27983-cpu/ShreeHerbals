import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductImage from "./ProductImage";

/**
 * Per-product visual presentation themes matching each product's identity
 * and creative direction while preserving the untouched original photograph.
 */
const PRODUCT_PRESENTATIONS = {
  // 1. Ojas – Herbal Body Elixir (warm cream/beige, soft golden lighting, spa-inspired)
  1: {
    cardSurface:
      "bg-gradient-to-b from-[#FBF7EF] via-[#F7EFE1] to-[#EFE2CE] border-[#B89A62]/30 hover:border-[#B89A62]/70 hover:shadow-[0_18px_38px_-16px_rgba(184,154,98,0.45)]",
    imageGlow:
      "ring-1 ring-inset ring-[#B89A62]/25 bg-gradient-to-tr from-[#F5E6CC]/45 via-transparent to-[#FFF9EE]/40",
    badge:
      "border-[#B89A62]/50 bg-[#FAF4E8]/95 text-[#49392E]",
    divider: "border-[#B89A62]/25",
    accentIconColor: "text-[#B89A62]/45",
    button:
      "border-[#344B38] text-[#344B38] group-hover:bg-[#344B38] group-hover:text-[#F8F5EE]",
    motif: "spa",
  },
  // 2. Kesh Tailam Hair Oil (botanical green accents, fresh leaves, warm golden lighting)
  2: {
    cardSurface:
      "bg-gradient-to-b from-[#F3F6EF] via-[#E9EFE3] to-[#DCE6D4] border-[#87947A]/35 hover:border-[#344B38]/60 hover:shadow-[0_18px_38px_-16px_rgba(52,75,56,0.32)]",
    imageGlow:
      "ring-1 ring-inset ring-[#344B38]/20 bg-gradient-to-tr from-[#344B38]/10 via-transparent to-[#B89A62]/15",
    badge:
      "border-[#344B38]/20 bg-[#344B38]/92 text-[#F8F5EE]",
    divider: "border-[#344B38]/15",
    accentIconColor: "text-[#344B38]/30",
    button:
      "border-[#344B38] text-[#344B38] group-hover:bg-[#344B38] group-hover:text-[#F8F5EE]",
    motif: "leaves",
  },
  // 3. Nabhi Tailam Navel Oil (traditional wellness, warm ivory & subtle crimson-gold accents)
  3: {
    cardSurface:
      "bg-gradient-to-b from-[#FCF6F2] via-[#F5EAE2] to-[#EBDAD0] border-[#B89A62]/30 hover:border-[#8C5E4D]/55 hover:shadow-[0_18px_38px_-16px_rgba(73,57,46,0.28)]",
    imageGlow:
      "ring-1 ring-inset ring-[#B89A62]/20 bg-gradient-to-tr from-[#E6C7BA]/25 via-transparent to-[#FFF7F0]/35",
    badge:
      "border-[#B89A62]/45 bg-[#FBF4EE]/95 text-[#49392E]",
    divider: "border-[#49392E]/12",
    accentIconColor: "text-[#B89A62]/40",
    button:
      "border-[#49392E] text-[#49392E] group-hover:bg-[#49392E] group-hover:text-[#F8F5EE]",
    motif: "wellness",
  },
  // 4. Mukh Tailam Face Oil (clean herbal skincare aesthetic, rose-petal linen tones)
  4: {
    cardSurface:
      "bg-gradient-to-b from-[#FDF9F6] via-[#F7EEE8] to-[#EFE1D8] border-[#87947A]/25 hover:border-[#B89A62]/65 hover:shadow-[0_18px_38px_-16px_rgba(135,148,122,0.32)]",
    imageGlow:
      "ring-1 ring-inset ring-[#87947A]/20 bg-gradient-to-tr from-[#F2DCD6]/30 via-transparent to-[#FFFFFF]/40",
    badge:
      "border-[#87947A]/40 bg-[#F8F5EE]/95 text-[#344B38]",
    divider: "border-[#87947A]/20",
    accentIconColor: "text-[#87947A]/35",
    button:
      "border-[#344B38] text-[#344B38] group-hover:bg-[#344B38] group-hover:text-[#F8F5EE]",
    motif: "petals",
  },
  // 5. Nikhar Ubtan Herbal Face Pack (soft beige & earthy powder texture, traditional skincare)
  5: {
    cardSurface:
      "bg-gradient-to-b from-[#F6EFE4] via-[#EDE1CF] to-[#E3D2BA] border-[#49392E]/15 hover:border-[#B89A62]/70 hover:shadow-[0_18px_38px_-16px_rgba(73,57,46,0.3)] botanical-paper-texture",
    imageGlow:
      "ring-1 ring-inset ring-[#49392E]/15 bg-gradient-to-tr from-[#D9C3A3]/30 via-transparent to-[#F8F2E7]/35",
    badge:
      "border-[#49392E]/20 bg-[#49392E]/92 text-[#F8F5EE]",
    divider: "border-[#49392E]/15",
    accentIconColor: "text-[#49392E]/25",
    button:
      "border-[#49392E] text-[#49392E] group-hover:bg-[#49392E] group-hover:text-[#F8F5EE]",
    motif: "earthy",
  },
};

function CardCornerMotif({ motif, className }) {
  if (motif === "leaves") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M12 68C28 46 46 28 68 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M30 48C22 44 18 35 18 26C27 28 33 36 30 48Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M46 34C38 30 35 21 36 13C44 16 49 23 46 34Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M42 42C52 44 62 39 68 30C59 27 49 32 42 42Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (motif === "spa") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <circle cx="52" cy="52" r="18" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 4" />
        <path d="M52 38C48 45 48 53 52 60C56 53 56 45 52 38Z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="28" cy="58" r="3" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="62" cy="28" r="2.5" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }
  if (motif === "wellness") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M48 16C48 16 64 34 64 46C64 55 57 62 48 62C39 62 32 55 32 46C32 34 48 16 48 16Z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="48" cy="46" r="5" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }
  if (motif === "petals") {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M46 64C46 50 56 38 66 32C64 46 56 58 46 64Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M46 64C34 58 26 46 24 34C36 38 44 50 46 64Z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="46" cy="24" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M22 60C32 44 48 32 66 26" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M38 46C32 38 33 28 39 21C46 27 46 37 38 46Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="56" cy="54" r="2" fill="currentColor" />
      <circle cx="63" cy="47" r="1.5" fill="currentColor" />
    </svg>
  );
}

export default function ProductCard({ product }) {
  const primaryImage = product.images?.[0] || "";
  const theme = PRODUCT_PRESENTATIONS[product.id] || PRODUCT_PRESENTATIONS[1];

  return (
    <article
      id={`product-card-${product.id}`}
      className={`group relative flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border shadow-xs transition-all duration-300 hover:-translate-y-1.5 ${theme.cardSurface}`}
    >
      {/* 1:1 Authentic Product Photograph (zero distortion or label alteration) */}
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-square w-full overflow-hidden bg-[#F3ECE2]"
        aria-label={`View details for ${product.name}`}
      >
        <ProductImage
          src={primaryImage}
          alt={`${product.name} — handmade herbal product by Shri Herbals`}
          productName={product.name}
          slotLabel={product.category || "Photo Coming Soon"}
          className="h-full w-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {/* Subtle lighting/frame tint that never obscures the bottle or jar */}
        <div
          className={`pointer-events-none absolute inset-0 ${theme.imageGlow}`}
          aria-hidden="true"
        />
        {product.category && (
          <span
            className={`absolute left-3.5 top-3.5 z-20 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wider backdrop-blur-xs ${theme.badge}`}
          >
            {product.category}
          </span>
        )}
      </Link>

      {/* Card Body with Product-Specific Botanical Accent */}
      <div className="relative flex flex-1 flex-col p-6">
        <CardCornerMotif
          motif={theme.motif}
          className={`pointer-events-none absolute right-2 bottom-14 h-20 w-20 ${theme.accentIconColor}`}
        />

        <h3 className="relative font-serif text-[1.45rem] font-semibold text-[#344B38] leading-snug">
          <Link
            to={`/product/${product.id}`}
            className="transition-colors hover:text-[#B89A62]"
          >
            {product.name}
          </Link>
        </h3>

        {product.tagline && (
          <p className="relative mt-1 font-serif italic text-[0.98rem] text-[#87947A]">
            {product.tagline}
          </p>
        )}

        <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-[#49392E]/85 line-clamp-3">
          {product.description || product.shortDescription}
        </p>

        {product.price != null && (
          <p className="relative mt-4 font-sans text-left leading-none">
            <span className="text-lg font-semibold text-[#344B38]">
              ₹{product.price}
            </span>
            {product.quantity && (
              <span className="ml-1 text-sm font-normal text-[#49392E]/75">
                / {product.quantity}
              </span>
            )}
          </p>
        )}

        <div className={`relative mt-4 pt-4 border-t ${theme.divider}`}>
          <Link
            to={`/product/${product.id}`}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full border bg-transparent px-5 py-2.5 text-sm font-medium transition-colors ${theme.button}`}
          >
            <span>View Details</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
