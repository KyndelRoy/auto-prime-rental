import Link from "next/link";
import { buttonVariants } from "@/components/common/Button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FeaturedRentals } from "@/components/home/FeaturedRentals";
import { FeaturedSales } from "@/components/home/FeaturedSales";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProductPreview } from "@/components/home/ProductPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { branches } from "@/data/branches";
import { faqs } from "@/data/faqs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedRentals />
      <FeaturedSales />
      <ProductPreview />
      <HowItWorks />
      <WhyChooseUs />
      <section className="showroom-section bg-ash py-20">
        <div className="content-shell">
          <SectionHeader
            description="Three mock branch locations show how the future system can support pickup points, showrooms, and service hubs."
            eyebrow="Branches"
            title="Find the closest AutoPrime location"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {branches.map((branch) => (
              <article className="bg-white p-6" key={branch.id}>
                <h3 className="font-display text-[17px] font-medium text-carbon">
                  {branch.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-graphite">{branch.address}</p>
                <p className="mt-4 text-sm text-pewter">{branch.phone}</p>
                <p className="mt-1 text-sm text-pewter">{branch.hours}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="showroom-section bg-white py-20">
        <div className="content-shell">
          <SectionHeader
            description="A short preview of common rental, purchase, product, payment, and pickup questions."
            eyebrow="FAQ"
            title="Answers before the inquiry"
          />
          <div className="mx-auto mt-12 max-w-3xl divide-y divide-cloud">
            {faqs.slice(0, 4).map((faq) => (
              <details className="py-5" key={faq.question}>
                <summary className="cursor-pointer font-medium text-carbon">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-graphite">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link className={buttonVariants({ variant: "secondary" })} href="/faq">
              View All FAQs
            </Link>
          </div>
        </div>
      </section>
      <section className="showroom-section bg-carbon py-20 text-white">
        <div className="content-shell text-center">
          <h2 className="mx-auto max-w-3xl font-display text-[28px] font-medium leading-tight md:text-[40px]">
            Ready to rent, buy, or maintain your next vehicle?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/80 md:text-base">
            Send a focused inquiry and AutoPrime will be ready for the full-stack version to handle follow-ups.
          </p>
          <Link className={buttonVariants({ className: "mt-8" })} href="/contact">
            Contact AutoPrime
          </Link>
        </div>
      </section>
    </>
  );
}
