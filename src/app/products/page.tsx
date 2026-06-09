import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <section className="bg-white pb-20 pt-28">
      <div className="content-shell">
        <SectionHeader
          description="Equipment, consumables, tools, and accessories with mock stock labels and future cart structure."
          eyebrow="Auto products"
          title="Maintenance essentials in one showroom"
        />
        <div className="mt-12">
          <ProductFilters />
        </div>
        <div className="mt-14">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
