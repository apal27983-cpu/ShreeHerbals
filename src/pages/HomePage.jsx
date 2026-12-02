import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ProductsSection from "../components/ProductsSection";
import WhyChooseUsSection from "../components/WhyChooseUsSection";
import ContactSection from "../components/ContactSection";
import GiftingSectionTeaser from "../components/GiftingSectionTeaser";
import { BRAND } from "../data/brand";

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = `${BRAND.name} — ${BRAND.tagline}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `${BRAND.name} by ${BRAND.owner} — ${BRAND.tagline} Discover handmade herbal products crafted with care.`
      );
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const target = document.getElementById(id);
      if (target) {
        const isProductCard = id.startsWith("product-card-");
        setTimeout(() => {
          target.scrollIntoView({
            behavior: isProductCard ? "instant" : "smooth",
            block: isProductCard ? "center" : "start",
          });
        }, 40);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [hash]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <GiftingSectionTeaser />
      <WhyChooseUsSection />
      <ContactSection />
    </>
  );
}
