import { BRAND } from "../data/brand";
import { BotanicalDivider } from "./BotanicalMotifs";

export default function AboutSection() {
  return (
    <section id="about" className="overflow-hidden bg-[#F8F5EE] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Botanical craft image */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[480px] lg:max-w-none">
              <div
                className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-3xl border border-[#B89A62]/35"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl bg-[#EFE8DC] shadow-sm">
                <img
                  src="/images/about-craft.jpg"
                  alt="Shri Herbals handmade botanical collection featuring Ojas After Bath Oil, Nabhi Tailam, Mukh Tailam, Kesh Tailam, and Nikhar Ubtan"
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover object-center"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#49392E]/10 bg-[#EFE8DC]/75 px-4 py-3 text-xs tracking-wider text-[#49392E]/85 sm:px-5">
                <span className="uppercase font-medium text-[#344B38]">
                  Founded by {BRAND.owner}
                </span>
                <span className="italic font-serif text-sm text-[#49392E]">
                  Small-Batch Craft
                </span>
              </div>
            </div>
          </div>

          {/* Story copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#87947A]">
              About {BRAND.name}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#344B38] sm:text-4xl lg:text-[2.65rem]">
              {BRAND.aboutHeading}
            </h2>
            <BotanicalDivider className="!justify-start my-5" />

            <div className="space-y-4 text-base leading-relaxed text-[#49392E]/85">
              <p>
                <strong className="font-semibold text-[#344B38]">
                  {BRAND.name}
                </strong>{" "}
                is a handmade herbal products brand founded by{" "}
                <strong className="font-semibold text-[#344B38]">
                  {BRAND.owner}
                </strong>
                , born out of a deep appreciation for natural ingredients and
                unhurried, mindful preparation.
              </p>
              <p>
                Guided by our philosophy —{" "}
                <em className="font-serif text-lg text-[#344B38]">
                  “{BRAND.philosophyTagline}”
                </em>{" "}
                — every formulation is prepared with sincere attention to detail,
                respecting traditional botanical wisdom and gentle everyday care.
              </p>
              <p>
                Whether it&apos;s a thoughtful gift for someone special or a
                large-scale celebration, we bring the same care and attention to
                every creation. From individual orders to customised wedding
                return favours and corporate gifting, we&apos;re happy to craft
                meaningful experiences tailored to your needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
