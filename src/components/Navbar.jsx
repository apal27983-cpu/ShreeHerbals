import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BRAND } from "../data/brand";

const NAV_LINKS = [
  { label: "Home", sectionId: "home" },
  { label: "About", sectionId: "about" },
  { label: "Products", sectionId: "products" },
  { label: "Gifting", to: "/gifting" },
  { label: "Why Choose Us", sectionId: "why-choose-us" },
  { label: "Contact", sectionId: "contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionNav = (sectionId) => {
    setMobileOpen(false);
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
    <header className="sticky top-0 z-50 border-b border-[#49392E]/10 bg-[#F8F5EE]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => handleSectionNav("home")}
          className="rounded-md focus-visible:outline-[#344B38]"
          aria-label={`${BRAND.name} Home`}
        >
          <BrandLogo variant="header" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((link) =>
            link.to ? (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`whitespace-nowrap text-sm font-medium tracking-wide transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#B89A62] after:transition-all ${
                  location.pathname === link.to
                    ? "text-[#344B38] after:w-full"
                    : "text-[#49392E]/85 hover:text-[#344B38] after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => handleSectionNav(link.sectionId)}
                className="cursor-pointer whitespace-nowrap text-sm font-medium tracking-wide text-[#49392E]/85 transition-colors hover:text-[#344B38] relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#B89A62] after:transition-all hover:after:w-full"
              >
                {link.label}
              </button>
            )
          )}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-[#49392E]/15 p-2 text-[#344B38] lg:hidden hover:bg-[#EFE8DC]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#49392E]/10 bg-[#F8F5EE] px-4 pb-5 pt-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to || link.sectionId}>
                {link.to ? (
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block w-full rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors hover:bg-[#EFE8DC] hover:text-[#344B38] ${
                      location.pathname === link.to
                        ? "bg-[#EFE8DC]/70 text-[#344B38]"
                        : "text-[#49392E]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSectionNav(link.sectionId)}
                    className="w-full rounded-lg px-3 py-2.5 text-left text-base font-medium text-[#49392E] transition-colors hover:bg-[#EFE8DC] hover:text-[#344B38]"
                  >
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
