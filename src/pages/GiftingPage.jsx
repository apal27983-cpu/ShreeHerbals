import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Gift,
  HeartHandshake,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { BRAND } from "../data/brand";
import {
  CORPORATE_GIFTING,
  CUSTOM_HAMPERS,
  GIFTING_CTA,
  GIFTING_GALLERY,
  GIFTING_INFO,
  WEDDING_FAVOURS,
} from "../data/gifting";
import {
  BotanicalCornerCorner,
  BotanicalDivider,
} from "../components/BotanicalMotifs";
import {
  GiftingPhoto,
  GiftingVideoShowcase,
} from "../components/GiftingMedia";

const CATEGORY_ICONS = {
  "wedding-favours": HeartHandshake,
  "corporate-gifting": Briefcase,
  "custom-hampers": Gift,
};

const GIFTING_CARD_HOVER =
  "group transition-[transform,box-shadow,border-color] duration-[450ms] ease-out hover:border-[#87947A]/45 hover:shadow-[0_16px_34px_-12px_rgba(52,75,56,0.24)] motion-safe:hover:-translate-y-[5px] motion-reduce:transition-none motion-reduce:transform-none";

const GIFTING_IMG_HOVER =
  "origin-center transition-transform duration-[450ms] ease-out motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none";

export default function GiftingPage() {
  const galleryRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = galleryRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = `Thoughtful Gifting | ${BRAND.name}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `${GIFTING_INFO.eyebrow} — Wedding Return Favours, Corporate Gifting, and Customised Gift Hampers by ${BRAND.name}.`
      );
    }
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  const scrollGallery = (direction) => {
    const el = galleryRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 300;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToBlock = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/919811489204?text=${encodeURIComponent(
    GIFTING_CTA.whatsappMessage
  )}`;

  return (
    <div className="bg-[#F8F5EE] text-[#49392E]">
      {/* 1. Gifting Hero / Intro */}
      <section className="relative overflow-hidden border-b border-[#49392E]/10 bg-gradient-to-br from-[#F8F5EE] via-[#F4EEE3] to-[#EFE8DC] botanical-paper-texture">
        <BotanicalCornerCorner className="pointer-events-none absolute right-0 top-0 h-44 w-44 rotate-90 text-[#87947A]/20" />
        <BotanicalCornerCorner className="pointer-events-none absolute bottom-0 left-0 h-36 w-36 text-[#B89A62]/20" />

        <div className="relative mx-auto max-w-6xl px-4 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-16 lg:px-8 lg:pt-6 lg:pb-18">
          <nav aria-label="Breadcrumb" className="mb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#344B38] transition-colors hover:text-[#B89A62]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B89A62]/45 bg-[#F8F5EE]/95 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#344B38] shadow-2xs">
              <Gift className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
              <span>{GIFTING_INFO.eyebrow}</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] text-[#344B38] sm:text-5xl lg:text-[3.4rem]">
              {GIFTING_INFO.mainHeading}
            </h1>

            <p className="mt-4 font-serif italic text-xl text-[#49392E]/90 sm:text-2xl">
              {GIFTING_INFO.subheading}
            </p>

            <BotanicalDivider className="my-5" />

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#49392E]/85">
              {GIFTING_INFO.supportingDescription}
            </p>
          </div>

          {/* Three Service Categories */}
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {GIFTING_INFO.categories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Gift;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollToBlock(cat.id)}
                  className="cursor-pointer group flex flex-col items-start rounded-2xl border border-[#49392E]/10 bg-[#F8F5EE]/92 p-6 text-left shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#B89A62]/55 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B89A62]/45 bg-[#EFE8DC] text-[#344B38] transition-colors group-hover:bg-[#344B38] group-hover:text-[#F8F5EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-semibold text-[#344B38]">
                    {cat.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#49392E]/80">
                    {cat.shortText}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Wedding Return Favours */}
      <section
        id="wedding-favours"
        className="scroll-mt-24 bg-[#F8F5EE] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#87947A]">
                Celebrations & Milestones
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-semibold text-[#344B38] sm:text-4xl">
                {WEDDING_FAVOURS.heading}
              </h2>
              <BotanicalDivider className="!justify-start my-4" />
              <p className="text-base leading-relaxed text-[#49392E]/85">
                {WEDDING_FAVOURS.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {WEDDING_FAVOURS.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#49392E]/90"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[#344B38]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {WEDDING_FAVOURS.previewImages.map((img, index) => (
                  <div
                    key={img.src}
                    className={`overflow-hidden rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC] shadow-xs ${GIFTING_CARD_HOVER}`}
                  >
                    <div className="aspect-square w-full overflow-hidden">
                      <GiftingPhoto
                        src={img.src}
                        alt={img.alt}
                        title={`Wedding Favour ${index + 1}`}
                        subtitle="Upload Original Photo"
                        className="h-full w-full"
                        imgClassName={GIFTING_IMG_HOVER}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Corporate Gifting */}
      <section
        id="corporate-gifting"
        className="scroll-mt-24 border-y border-[#49392E]/10 bg-[#EFE8DC]/60 py-16 sm:py-22 botanical-paper-texture"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {CORPORATE_GIFTING.previewImages.map((img, index) => (
                  <div
                    key={img.src}
                    className={`overflow-hidden rounded-2xl border border-[#344B38]/15 bg-[#F8F5EE] shadow-sm ${GIFTING_CARD_HOVER}`}
                  >
                    <div className="aspect-square w-full overflow-hidden">
                      <GiftingPhoto
                        src={img.src}
                        alt={img.alt}
                        title={`Corporate Gift ${index + 1}`}
                        subtitle="Personalised Corporate Packaging"
                        className="h-full w-full"
                        imgClassName={GIFTING_IMG_HOVER}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#87947A]">
                Business & Client Appreciation
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-semibold text-[#344B38] sm:text-4xl">
                {CORPORATE_GIFTING.heading}
              </h2>
              <BotanicalDivider className="!justify-start my-4" />
              <p className="text-base leading-relaxed text-[#49392E]/85">
                {CORPORATE_GIFTING.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {CORPORATE_GIFTING.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-[#49392E]/10 bg-[#F8F5EE]/90 px-4 py-3 text-sm text-[#49392E]"
                  >
                    <Briefcase
                      className="h-4 w-4 shrink-0 text-[#B89A62]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Customised Gift Hampers — "Your Gifts, Your Choice." */}
      <section
        id="custom-hampers"
        className="scroll-mt-24 bg-[#F8F5EE] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#B89A62]/40 bg-gradient-to-br from-[#FBF7EF] via-[#F5EDE0] to-[#EFE5D4] p-7 shadow-xs sm:p-10 lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B89A62]/45 bg-[#F8F5EE] px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#344B38]">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[#B89A62]"
                    aria-hidden="true"
                  />
                  <span>{CUSTOM_HAMPERS.eyebrow}</span>
                </div>

                <h2 className="mt-4 font-serif text-4xl font-semibold text-[#344B38] sm:text-5xl">
                  {CUSTOM_HAMPERS.headline}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[#49392E]/85 sm:text-lg">
                  {CUSTOM_HAMPERS.description}
                </p>

                <p className="mt-4 rounded-2xl border border-[#49392E]/10 bg-[#F8F5EE]/80 px-4 py-3 text-sm leading-relaxed text-[#49392E]/80">
                  {CUSTOM_HAMPERS.availabilityNote}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => scrollToBlock("gifting-enquiry")}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#344B38] px-6 py-3 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#49392E]"
                  >
                    <span>Discuss Your Custom Hamper</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div
                  className={`overflow-hidden rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC] shadow-xs ${GIFTING_CARD_HOVER}`}
                >
                  <div className="aspect-square w-full overflow-hidden">
                    <GiftingPhoto
                      src={CUSTOM_HAMPERS.previewImage.src}
                      alt={CUSTOM_HAMPERS.previewImage.alt}
                      title="Your Gifts, Your Choice."
                      subtitle="Customised Gift Hamper Slot"
                      className="h-full w-full"
                      imgClassName={GIFTING_IMG_HOVER}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gifting Gallery — Photos & Video */}
      <section
        id="gifting-gallery"
        className="scroll-mt-24 border-t border-[#49392E]/10 bg-[#EFE8DC]/55 py-16 sm:py-22 botanical-paper-texture"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#87947A]">
              Photos & Video Showcase
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#344B38] sm:text-4xl">
              {GIFTING_GALLERY.heading}
            </h2>
            <BotanicalDivider className="my-4" />
            <p className="text-base leading-relaxed text-[#49392E]/80">
              {GIFTING_GALLERY.subheading}
            </p>
          </div>

          {/* Single-Row Horizontal Gallery (4 visible on desktop, scroll button on right) */}
          <div className="relative mt-12">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollGallery(-1)}
                aria-label="Scroll gifting creations left"
                className="cursor-pointer absolute -left-2 sm:-left-4 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#344B38]/20 bg-[#F8F5EE]/95 text-[#344B38] shadow-md backdrop-blur-xs transition-all hover:bg-[#344B38] hover:text-[#F8F5EE]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <div
              ref={galleryRef}
              onScroll={updateScrollButtons}
              className="flex flex-nowrap gap-5 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {GIFTING_GALLERY.photos.map((photo) => (
                <article
                  key={photo.id}
                  className={`flex w-[78%] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#49392E]/10 bg-[#F8F5EE] text-left shadow-xs sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)] ${GIFTING_CARD_HOVER}`}
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#EFE8DC]">
                    <GiftingPhoto
                      src={photo.src}
                      alt={photo.alt}
                      title={photo.title}
                      subtitle={photo.category}
                      className="h-full w-full"
                      imgClassName={GIFTING_IMG_HOVER}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#87947A]">
                      {photo.category}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#344B38]">
                      {photo.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>

            {canScrollRight && (
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                aria-label="Scroll gifting creations right"
                className="cursor-pointer absolute -right-2 sm:-right-4 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#344B38]/20 bg-[#344B38] text-[#F8F5EE] shadow-md transition-all hover:bg-[#49392E]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Dedicated Video Showcase */}
          <div className="mt-14 mx-auto max-w-4xl">
            <GiftingVideoShowcase video={GIFTING_GALLERY.video} />
          </div>
        </div>
      </section>

      {/* 6. Call to Action — Enquiry */}
      <section
        id="gifting-enquiry"
        className="scroll-mt-24 bg-[#F8F5EE] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#344B38]/15 bg-[#344B38] px-6 py-12 text-center text-[#F8F5EE] shadow-md sm:px-12 sm:py-16">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#B89A62]">
              Personalised Gifting Enquiries
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl lg:text-[2.65rem]">
              {GIFTING_CTA.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#F8F5EE]/85">
              {GIFTING_CTA.description}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#B89A62] px-7 py-3.5 text-sm font-medium text-[#233226] shadow-sm transition-colors hover:bg-[#cbb07b]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={BRAND.phoneHref}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#F8F5EE]/45 bg-[#F8F5EE] px-7 py-3.5 text-sm font-medium text-[#344B38] transition-colors hover:bg-[#EFE8DC]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Us ({BRAND.phoneDisplay})</span>
              </a>
            </div>

            {/* Email & Instagram */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#F8F5EE]/15 pt-7 text-sm text-[#F8F5EE]/85">
              <a
                href={BRAND.emailHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#B89A62]"
              >
                <Mail className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#B89A62]"
              >
                <Instagram
                  className="h-4 w-4 text-[#B89A62]"
                  aria-hidden="true"
                />
                <span>Instagram ({BRAND.instagramHandle})</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
