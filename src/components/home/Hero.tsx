import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/common/Button";
import { heroImage } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white">
      <Image
        alt="Cinematic premium vehicle on an open road"
        className="object-cover"
        fill
        priority
        sizes="100vw"
        src={heroImage}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-carbon/35" />
      <div className="absolute inset-0 flex flex-col items-center justify-between px-4 pb-12 pt-28 text-center md:pb-16 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-[28px] font-medium leading-tight text-white md:text-[40px]">
            Rent, Buy, and Maintain Your Car in One Trusted Place
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white md:text-base">
            Browse reliable rental cars, quality vehicles for sale, and essential auto products for everyday driving.
          </p>
        </div>
        <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <Link className={buttonVariants({ className: "w-full sm:w-[200px]" })} href="/rentals">
            Browse Rentals
          </Link>
          <Link
            className={buttonVariants({ variant: "secondary", className: "w-full sm:w-[200px]" })}
            href="/cars-for-sale"
          >
            View Cars for Sale
          </Link>
          <Link
            className={buttonVariants({ variant: "ghost", className: "text-white hover:text-white" })}
            href="/products"
          >
            Shop Auto Products
          </Link>
        </div>
      </div>
    </section>
  );
}
