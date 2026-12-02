import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Leaf,
  Sparkles,
  BookOpen,
  AlertCircle,
  Phone,
  Mail,
  Users,
} from "lucide-react";
import { getProductById, products } from "../data/products";
import { BRAND } from "../data/brand";
import ProductImage from "../components/ProductImage";
import { BotanicalDivider } from "../components/BotanicalMotifs";

const GALLERY_SLOT_COUNT = 4;

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
    window.scrollTo({ top: 0, behavior: "instant" });

    if (product) {
      document.title = `${product.name} | ${BRAND.name}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          "content",
          product.shortDescription ||
            `${product.name} — handmade herbal product by ${BRAND.name}.`
        );
      }
    } else {
      document.title = `Product Not Found | ${BRAND.name}`;
    }
  }, [id, product]);

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#87947A]">
          Catalogue
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-[#344B38]">
          Product Not Found
        </h1>
        <p className="mt-4 text-base text-[#49392E]/80">
          The product you are looking for could not be found in our current
          catalogue.
        </p>
        <Link
          to="/#products"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#344B38] px-6 py-3 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#49392E]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Products</span>
        </Link>
      </section>
    );
  }

  // Always present a 4-slot gallery: fill provided image URLs first, then clean placeholders
  const gallerySlots = Array.from({ length: GALLERY_SLOT_COUNT }, (_, idx) => ({
    src: product.images?.[idx] || "",
    label: `View ${idx + 1}`,
  }));

  const activeSlot = gallerySlots[selectedIndex] || gallerySlots[0];
  const hasIngredientsList =
    Array.isArray(product.ingredients) && product.ingredients.length > 0;
  const hasIngredientsText =
    typeof product.ingredientsDescription === "string" &&
    product.ingredientsDescription.trim().length > 0;
  const hasIngredients = hasIngredientsList || hasIngredientsText;
  const hasSuitableFor =
    typeof product.suitableFor === "string" &&
    product.suitableFor.trim().length > 0;
  const hasFeatures =
    Array.isArray(product.features) && product.features.length > 0;
  const hasHowToUse =
    typeof product.howToUse === "string" && product.howToUse.trim().length > 0;
  const hasPrecautions =
    typeof product.precautions === "string" &&
    product.precautions.trim().length > 0;

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  const enquirySubject = encodeURIComponent(
    `Product Enquiry: ${product.name} — ${BRAND.name}`
  );

  return (
    <div className="bg-[#F8F5EE]">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        {/* Breadcrumb / Back Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <Link
            to={`/#product-card-${product.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#344B38] transition-colors hover:text-[#B89A62]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Our Products</span>
          </Link>
        </nav>

        {/* Main 2-column Product Showcase */}
        <div className="grid gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left: 4-Image Gallery (sized to fit main image + 4 thumbnails in one screen) */}
          <div className="md:col-span-5 md:sticky md:top-24 md:self-start">
            <div className="mx-auto w-full max-w-[360px] xl:max-w-[390px]">
              <div className="overflow-hidden rounded-2xl border border-[#49392E]/10 bg-[#F3ECE2] shadow-xs">
                <div className="aspect-square w-full">
                  <ProductImage
                    src={activeSlot.src}
                    alt={`${product.name} — ${activeSlot.label}`}
                    productName={product.name}
                    slotLabel={`Photo ${selectedIndex + 1} of ${GALLERY_SLOT_COUNT}`}
                    className="h-full w-full"
                    eager
                  />
                </div>
              </div>

              {/* 4 Clickable Thumbnails */}
              <div
                className="mt-3 grid grid-cols-4 gap-2.5"
                role="group"
                aria-label={`${product.name} image thumbnails`}
              >
                {gallerySlots.map((slot, index) => {
                  const isActive = index === selectedIndex;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`View image ${index + 1} of ${product.name}`}
                      aria-pressed={isActive}
                      className={`cursor-pointer overflow-hidden rounded-xl border-2 aspect-square transition-all ${
                        isActive
                          ? "border-[#344B38] ring-2 ring-[#B89A62]/40"
                          : "border-[#49392E]/10 opacity-80 hover:opacity-100 hover:border-[#87947A]"
                      }`}
                    >
                      <ProductImage
                        src={slot.src}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        productName={product.name}
                        slotLabel={`${index + 1}`}
                        className="h-full w-full"
                        compact
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Product Information */}
          <div className="md:col-span-7 flex flex-col">
            {product.category && (
              <span className="inline-block self-start rounded-full border border-[#B89A62]/45 bg-[#EFE8DC] px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#344B38]">
                {product.category}
              </span>
            )}

            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#344B38] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {product.tagline && (
              <p className="mt-2 font-serif italic text-xl sm:text-2xl text-[#87947A]">
                “{product.tagline}”
              </p>
            )}

            {product.price != null && (
              <p className="mt-3 font-sans text-left">
                <span className="text-xl sm:text-2xl font-semibold text-[#344B38]">
                  ₹{product.price}
                </span>
                {product.quantity && (
                  <span className="ml-1.5 text-sm sm:text-base font-normal text-[#49392E]/75">
                    / {product.quantity}
                  </span>
                )}
              </p>
            )}

            <p className="mt-4 text-base leading-relaxed text-[#49392E]/85 sm:text-lg">
              {product.description || product.shortDescription}
            </p>

            <BotanicalDivider className="!justify-start my-6" />

            {/* Structured Product Details (each section shown only when provided) */}
            <div className="space-y-5">
              {hasIngredients && (
                <section
                  aria-labelledby="ingredients-heading"
                  className="rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC]/50 p-5"
                >
                  <div className="flex items-center gap-2.5 text-[#344B38]">
                    <Leaf className="h-5 w-5 text-[#87947A]" aria-hidden="true" />
                    <h2
                      id="ingredients-heading"
                      className="font-serif text-2xl font-semibold"
                    >
                      Ingredients
                    </h2>
                  </div>
                  {hasIngredientsText && (
                    <p className="mt-2.5 text-sm leading-relaxed text-[#49392E]/90">
                      {product.ingredientsDescription}
                    </p>
                  )}
                  {hasIngredientsList && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {product.ingredients.map((item, idx) => (
                        <li
                          key={idx}
                          className="rounded-full border border-[#49392E]/15 bg-[#F8F5EE] px-3.5 py-1 text-sm text-[#49392E]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {hasSuitableFor && (
                <section
                  aria-labelledby="suitable-for-heading"
                  className="rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC]/50 p-5"
                >
                  <div className="flex items-center gap-2.5 text-[#344B38]">
                    <Users
                      className="h-5 w-5 text-[#87947A]"
                      aria-hidden="true"
                    />
                    <h2
                      id="suitable-for-heading"
                      className="font-serif text-2xl font-semibold"
                    >
                      Suitable For
                    </h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#49392E]/90">
                    {product.suitableFor}
                  </p>
                </section>
              )}

              {hasFeatures && (
                <section
                  aria-labelledby="features-heading"
                  className="rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC]/50 p-5"
                >
                  <div className="flex items-center gap-2.5 text-[#344B38]">
                    <Sparkles
                      className="h-5 w-5 text-[#B89A62]"
                      aria-hidden="true"
                    />
                    <h2
                      id="features-heading"
                      className="font-serif text-2xl font-semibold"
                    >
                      Key Features
                    </h2>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {product.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#49392E]/90"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#344B38]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {hasHowToUse && (
                <section
                  aria-labelledby="how-to-use-heading"
                  className="rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC]/50 p-5"
                >
                  <div className="flex items-center gap-2.5 text-[#344B38]">
                    <BookOpen
                      className="h-5 w-5 text-[#87947A]"
                      aria-hidden="true"
                    />
                    <h2
                      id="how-to-use-heading"
                      className="font-serif text-2xl font-semibold"
                    >
                      How to Use
                    </h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#49392E]/90">
                    {product.howToUse}
                  </p>
                </section>
              )}

              {hasPrecautions && (
                <section
                  aria-labelledby="precautions-heading"
                  className="rounded-2xl border border-[#B89A62]/40 bg-[#EFE8DC]/75 p-5"
                >
                  <div className="flex items-center gap-2.5 text-[#49392E]">
                    <AlertCircle
                      className="h-5 w-5 text-[#B89A62]"
                      aria-hidden="true"
                    />
                    <h2
                      id="precautions-heading"
                      className="font-serif text-2xl font-semibold text-[#344B38]"
                    >
                      Precautions
                    </h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#49392E]/90">
                    {product.precautions}
                  </p>
                </section>
              )}
            </div>

            {/* Direct Enquiry Box (no cart / no ecommerce) */}
            <div className="mt-8 rounded-2xl border border-[#344B38]/20 bg-[#344B38] p-6 text-[#F8F5EE]">
              <h2 className="font-serif text-2xl font-semibold">
                Enquire About This Product
              </h2>
              <p className="mt-1.5 text-sm text-[#F8F5EE]/80">
                For questions, availability, or personal guidance from{" "}
                {BRAND.owner}, contact us directly.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F8F5EE] px-5 py-2.5 text-sm font-medium text-[#344B38] transition-colors hover:bg-[#EFE8DC]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={`${BRAND.emailHref}?subject=${enquirySubject}`}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#F8F5EE]/40 px-5 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:border-[#B89A62] hover:bg-[#B89A62] hover:text-[#344B38]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* More Products Strip */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 border-t border-[#49392E]/10 pt-14">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-3xl font-semibold text-[#344B38]">
                More From Our Collection
              </h2>
              <Link
                to="/#products"
                className="text-sm font-medium text-[#344B38] underline decoration-[#B89A62] underline-offset-4 hover:text-[#B89A62]"
              >
                View All
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC]/45 transition-all hover:-translate-y-0.5 hover:border-[#B89A62]/50"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#F3ECE2]">
                    <ProductImage
                      src={item.images?.[0] || ""}
                      alt={item.name}
                      productName={item.name}
                      slotLabel={item.category}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-xl font-semibold text-[#344B38] group-hover:text-[#B89A62]">
                      {item.name}
                    </h3>
                    {item.price != null && (
                      <p className="mt-1 font-sans">
                        <span className="text-sm font-semibold text-[#344B38]">
                          ₹{item.price}
                        </span>
                        {item.quantity && (
                          <span className="ml-1 text-xs font-normal text-[#49392E]/75">
                            / {item.quantity}
                          </span>
                        )}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-[#49392E]/75 line-clamp-2">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
