import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, Mail, Instagram, MapPin } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BRAND } from "../data/brand";

const FOOTER_LINKS = [
  { label: "Home", sectionId: "home" },
  { label: "About Us", sectionId: "about" },
  { label: "Our Products", sectionId: "products" },
  { label: "Gifting", to: "/gifting" },
  { label: "Why Choose Us", sectionId: "why-choose-us" },
  { label: "Contact Us", sectionId: "contact" },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (sectionId) => {
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#344B38] text-[#F8F5EE]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <BrandLogo variant="footer" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F5EE]/80">
              {BRAND.philosophyTagline} Thoughtfully prepared handmade herbal
              products by {BRAND.owner}, inspired by nature and created with
              personal care.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-[#B89A62]">
              Explore
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to || item.sectionId}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="text-[#F8F5EE]/80 transition-colors hover:text-[#F8F5EE]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSectionClick(item.sectionId)}
                      className="cursor-pointer text-[#F8F5EE]/80 transition-colors hover:text-[#F8F5EE]"
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-[#B89A62]">
              Get in Touch
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-[#F8F5EE]/85">
              <li>
                <span className="block text-xs uppercase tracking-widest text-[#F8F5EE]/55">
                  Founder
                </span>
                <span>{BRAND.owner}</span>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B89A62]"
                >
                  <Phone className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-[#B89A62]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B89A62]" aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B89A62]"
                >
                  <Instagram className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                  <span>Instagram ({BRAND.instagramHandle})</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B89A62]" aria-hidden="true" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#F8F5EE]/15 pt-6 text-xs text-[#F8F5EE]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
