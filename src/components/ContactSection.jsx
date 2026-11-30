import { Phone, Mail, Instagram, ArrowUpRight } from "lucide-react";
import { BRAND } from "../data/brand";
import { BotanicalDivider } from "./BotanicalMotifs";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-[#49392E]/10 bg-[#EFE8DC]/75 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#87947A]">
            Connect With Us
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#344B38] sm:text-4xl lg:text-[2.65rem]">
            Contact {BRAND.name}
          </h2>
          <BotanicalDivider className="my-4" />
          <p className="text-base leading-relaxed text-[#49392E]/80">
            Have a question about our handmade herbal formulations or would like
            to enquire directly? Reach out to{" "}
            <span className="font-medium text-[#344B38]">{BRAND.owner}</span>{" "}
            via phone, email, or Instagram.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Phone */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#49392E]/10 bg-[#F8F5EE] p-6 lg:p-7 shadow-2xs">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE8DC] text-[#344B38]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#344B38]">
                Phone
              </h3>
              <p className="mt-1 text-xs uppercase tracking-widest text-[#87947A]">
                Speak with {BRAND.owner}
              </p>
              <p className="mt-3 text-lg font-medium text-[#49392E]">
                {BRAND.phoneDisplay}
              </p>
            </div>
            <a
              href={BRAND.phoneHref}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#344B38] px-5 py-3 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#49392E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Email */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#49392E]/10 bg-[#F8F5EE] p-6 lg:p-7 shadow-2xs">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE8DC] text-[#344B38]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#344B38]">
                Email
              </h3>
              <p className="mt-1 text-xs uppercase tracking-widest text-[#87947A]">
                Product Enquiries
              </p>
              <p className="mt-3 break-all text-base font-medium text-[#49392E]">
                {BRAND.email}
              </p>
            </div>
            <a
              href={BRAND.emailHref}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#344B38] px-5 py-3 text-sm font-medium text-[#344B38] transition-colors hover:bg-[#344B38] hover:text-[#F8F5EE]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Us</span>
            </a>
          </div>

          {/* Instagram */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#49392E]/10 bg-[#F8F5EE] p-6 sm:col-span-2 lg:col-span-1 lg:p-7 shadow-2xs">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE8DC] text-[#344B38]">
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#344B38]">
                Instagram
              </h3>
              <p className="mt-1 text-xs uppercase tracking-widest text-[#87947A]">
                Stories & Updates
              </p>
              <p className="mt-3 text-lg font-medium text-[#49392E]">
                {BRAND.instagramHandle}
              </p>
            </div>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#B89A62] bg-[#EFE8DC]/50 px-5 py-3 text-sm font-medium text-[#49392E] transition-colors hover:bg-[#B89A62] hover:text-[#F8F5EE]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow on Instagram</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
