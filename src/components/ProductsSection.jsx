import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { BotanicalDivider } from "./BotanicalMotifs";

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="border-y border-[#49392E]/8 bg-[#EFE8DC]/60 py-20 sm:py-24 botanical-paper-texture"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#87947A]">
            Botanical Collection
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#344B38] sm:text-4xl lg:text-[2.65rem]">
            Our Handmade Products
          </h2>
          <BotanicalDivider className="my-4" />
          <p className="text-base leading-relaxed text-[#49392E]/80">
            Explore our five handmade herbal creations. Select any product below
            to view its gallery and complete product details.
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
