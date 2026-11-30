import { ArrowDown, Sparkles } from "lucide-react";
import { BRAND } from "../data/brand";
import { BotanicalCornerCorner } from "./BotanicalMotifs";

export default function HeroSection() {
  const scrollToProducts = () => {
    const el = document.getElementById("products");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F5EE] botanical-paper-texture"
    >
      {/* Seamless soft-transparency background using the real 5-product Shree Herbals photo */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 flex w-full justify-end overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative h-full w-full md:w-auto md:aspect-square">
          <img
            src="/images/about-craft.jpg"
            alt="Shree Herbals five handmade herbal products — Ojas After Bath Oil, Kesh Tailam Hair Oil, Nabhi Tailam, Mukh Tailam Face Oil, and Nikhar Ubtan Face Pack"
            className="h-full w-full object-cover md:object-contain object-center opacity-55"
            loading="eager"
            decoding="async"
          />
          {/* Feather left, top, and bottom edges 100% into #F8F5EE so no hard edge is ever visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5EE] via-[#F8F5EE]/55 via-35% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8F5EE] via-[#F8F5EE]/70 via-28% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8F5EE]/85 via-transparent via-22% to-transparent" />
          <div className="absolute inset-0 bg-[#F8F5EE]/75 md:hidden" />
        </div>
      </div>

      {/* Subtle botanical corner line art */}
      <BotanicalCornerCorner className="pointer-events-none absolute left-0 bottom-0 h-32 w-32 sm:h-44 sm:w-44 text-[#87947A]/25" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B89A62]/40 bg-[#F8F5EE]/95 px-3.5 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#344B38] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B89A62]" aria-hidden="true" />
            <span>{BRAND.tagline}</span>
          </div>

          <h1 className="mt-5 sm:mt-6 font-serif text-[2.25rem] font-semibold leading-[1.12] tracking-tight text-[#344B38] sm:text-5xl lg:text-6xl">
            {BRAND.heroHeading}
          </h1>

          <p className="mt-5 sm:mt-6 text-base leading-relaxed text-[#49392E]/85 sm:text-lg">
            {BRAND.heroIntro} Handcrafted in small batches by{" "}
            <span className="font-medium text-[#344B38]">{BRAND.owner}</span>{" "}
            at {BRAND.name}.
          </p>

          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={scrollToProducts}
              className="cursor-pointer inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#344B38] px-7 py-3.5 text-sm font-medium tracking-wide text-[#F8F5EE] shadow-sm transition-all hover:bg-[#49392E] hover:shadow-md"
            >
              <span>Explore Our Products</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#49392E]/25 bg-[#F8F5EE]/90 px-6 py-3.5 text-sm font-medium text-[#49392E] backdrop-blur-xs transition-colors hover:border-[#344B38] hover:text-[#344B38]"
            >
              Enquire Directly
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
