"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/common/Button";

type ProductActionButtonsProps = {
  productSlug: string;
};

export function ProductActionButtons({ productSlug }: ProductActionButtonsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Link className={buttonVariants({ className: "w-full sm:w-[200px]" })} href="#inquiry">
        Inquire Product
      </Link>
      <Button
        className="w-full sm:w-[200px]"
        onClick={() => window.alert("Cart system will be available in the full-stack version.")}
        variant="secondary"
      >
        Add to Cart
      </Button>
      <Link
        className={buttonVariants({ variant: "ghost", className: "w-full sm:w-auto" })}
        href={`/products/${productSlug}#related`}
      >
        Related Products
      </Link>
    </div>
  );
}
