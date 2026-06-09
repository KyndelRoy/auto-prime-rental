import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/common/Button";
import { PriceTag } from "@/components/common/PriceTag";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ProductInquiryForm } from "@/components/forms/ProductInquiryForm";
import { ProductActionButtons } from "@/components/products/ProductActionButtons";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductSpecs } from "@/components/products/ProductSpecs";
import { products } from "@/data/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .slice(0, 3);
  const fallbackRelated = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="bg-white pb-20 pt-28">
        <div className="content-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ash">
            <Image
              alt={product.name}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              src={product.image}
            />
          </div>
          <div>
            <StatusBadge label={product.stockStatus} />
            <p className="mt-6 text-sm text-pewter">{product.category}</p>
            <h1 className="mt-2 font-display text-[28px] font-medium leading-tight text-carbon md:text-[40px]">
              {product.name}
            </h1>
            <p className="mt-5 text-sm leading-6 text-graphite md:text-base">
              {product.description}
            </p>
            <div className="mt-6">
              <PriceTag amount={product.price} />
            </div>
            <div className="mt-8">
              <ProductActionButtons productSlug={product.slug} />
            </div>
            <Link
              className={buttonVariants({ variant: "ghost", className: "mt-5" })}
              href="/products"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ash py-20">
        <div className="content-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            align="left"
            description="Specs stay structured so future product records can map cleanly from database fields."
            eyebrow="Product specs"
            title="Details for product inquiries"
          />
          <ProductSpecs specs={product.specs} />
        </div>
      </section>

      <section className="bg-white py-20" id="inquiry">
        <div className="content-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            align="left"
            description="This form currently returns a mock success response and is ready for future product inquiry tracking."
            eyebrow="Product inquiry"
            title="Ask about this product"
          />
          <ProductInquiryForm selectedProduct={product.name} />
        </div>
      </section>

      <section className="bg-ash py-20" id="related">
        <div className="content-shell">
          <SectionHeader
            description="Related products from the same category when available."
            eyebrow="Related products"
            title="More items to consider"
          />
          <div className="mt-12">
            <ProductGrid products={relatedProducts.length > 0 ? relatedProducts : fallbackRelated} />
          </div>
        </div>
      </section>
    </>
  );
}
