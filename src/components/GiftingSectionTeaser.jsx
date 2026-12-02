import { Link } from "react-router-dom";
import { ArrowRight, Gift } from "lucide-react";
import { GIFTING_INFO } from "../data/gifting";
import { BotanicalDivider } from "./BotanicalMotifs";

/**
 * Compact botanical announcement band on the homepage linking to /gifting,
 * preserving all existing homepage sections intact.
 */
export default function GiftingSectionTeaser() {
  return (
    <section
      aria-labelledby="gifting-teaser-heading"
      className="border-t border-[#49392E]/10 bg-[#EFE8DC]/45 py-16 sm:py-20 botanical-paper-texture"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#B89A62]/35 bg-[#F8F5EE] p-7 shadow-xs sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B89A62]/45 bg-[#EFE8DC]/80 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#344B38]">
                <Gift className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
                <span>{GIFTING_INFO.eyebrow}</span>
              </div>

              <h2
                id="gifting-teaser-heading"
                className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#344B38] sm:text-4xl"
              >
                {GIFTING_INFO.mainHeading}
              </h2>

              <BotanicalDivider className="!justify-start my-4" />

              <p className="text-base leading-relaxed text-[#49392E]/85">
                {GIFTING_INFO.supportingDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {GIFTING_INFO.categories.map((cat) => (
                  <span
                    key={cat.id}
                    className="rounded-full border border-[#49392E]/12 bg-[#EFE8DC]/70 px-3.5 py-1.5 text-xs font-medium text-[#344B38]"
                  >
                    {cat.title}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/gifting"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#344B38] px-7 py-3.5 text-sm font-medium tracking-wide text-[#F8F5EE] shadow-xs transition-colors hover:bg-[#49392E]"
              >
                <span>Explore Gifting Options</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
