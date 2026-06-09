import Link from "next/link";
import { buttonVariants } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="showroom-section bg-white pt-24">
      <div className="content-shell text-center">
        <p className="text-sm text-pewter">404</p>
        <h1 className="mt-3 font-display text-[32px] font-medium leading-tight text-carbon md:text-[40px]">
          This page is not available
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-graphite">
          The vehicle or product may have moved, or the page may not exist yet.
        </p>
        <Link className={buttonVariants({ className: "mt-8" })} href="/">
          Return Home
        </Link>
      </div>
    </section>
  );
}
