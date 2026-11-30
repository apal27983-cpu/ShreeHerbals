import { HeartHandshake, Leaf, Sparkles, UserCheck } from "lucide-react";
import { BotanicalDivider } from "./BotanicalMotifs";

const PILLARS = [
  {
    title: "Handmade with Care",
    description:
      "Every batch is lovingly prepared by hand, ensuring sincerity, consistency, and warmth in each bottle and jar.",
    icon: HeartHandshake,
  },
  {
    title: "Nature-Inspired Products",
    description:
      "Rooted in botanical traditions and natural ingredients chosen for gentle, harmonious daily care.",
    icon: Leaf,
  },
  {
    title: "Thoughtfully Prepared",
    description:
      "Created in measured small batches without haste, preserving the integrity of traditional preparation.",
    icon: Sparkles,
  },
  {
    title: "Personal Attention",
    description:
      "Direct guidance and genuine care from founder Ranu Garg whenever you have questions about our products.",
    icon: UserCheck,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="bg-[#F8F5EE] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#87947A]">
            Our Promise
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#344B38] sm:text-4xl lg:text-[2.65rem]">
            Why Choose Shree Herbals
          </h2>
          <BotanicalDivider className="my-4" />
          <p className="text-base leading-relaxed text-[#49392E]/80">
            Crafted with patience, honesty, and respect for nature’s simple gifts.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col rounded-2xl border border-[#49392E]/10 bg-[#EFE8DC]/45 p-7 transition-all duration-300 hover:border-[#B89A62]/50 hover:bg-[#EFE8DC]/80"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#B89A62]/40 bg-[#F8F5EE] text-[#344B38]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#344B38]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#49392E]/80">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
