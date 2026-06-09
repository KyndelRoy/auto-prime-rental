"use client";

import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/common/Button";
import { PriceTag } from "@/components/common/PriceTag";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="bg-white">
      <Link aria-label={`View ${product.name}`} href={`/products/${product.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ash">
          <Image
            alt={product.name}
            className="object-cover transition-opacity duration-tesla ease-tesla hover:opacity-90"
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            src={product.image}
          />
        </div>
      </Link>
      <div className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-pewter">{product.category}</p>
            <h3 className="mt-1 font-display text-[17px] font-medium leading-6 text-carbon">
              {product.name}
            </h3>
          </div>
          <StatusBadge label={product.stockStatus} />
        </div>
        <div className="mt-4">
          <PriceTag amount={product.price} />
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          <Link
            className={buttonVariants({ variant: "secondary", className: "w-full min-w-0" })}
            href={`/products/${product.slug}`}
          >
            View Details
          </Link>
          <Link
            className={buttonVariants({ className: "w-full min-w-0" })}
            href={`/products/${product.slug}#inquiry`}
          >
            Inquire Product
          </Link>
          <Button
            className="w-full min-w-0"
            onClick={() =>
              window.alert("Cart system will be available in the full-stack version.")
            }
            variant="secondary"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
