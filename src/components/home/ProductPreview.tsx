import Link from "next/link";
import { buttonVariants } from "@/components/common/Button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";

export function ProductPreview() {
  return (
    <section className="showroom-section bg-white py-20">
      <div className="content-shell">
        <SectionHeader
          description="Maintenance essentials, consumables, and clean everyday accessories for drivers and fleet owners."
          eyebrow="Auto products"
          title="Keep every drive prepared"
        />
        <div className="mt-12">
          <ProductGrid products={products.slice(0, 3)} />
        </div>
        <div className="mt-12 text-center">
          <Link className={buttonVariants({ variant: "secondary" })} href="/products">
            Shop Auto Products
          </Link>
        </div>
      </div>
    </section>
  );
}
