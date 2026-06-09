import Image from "next/image";
import { SectionHeader } from "@/components/common/SectionHeader";
import { branches } from "@/data/branches";

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-white">
        <Image
          alt="Minimal car showroom with polished floor"
          className="object-cover"
          fill
          priority
          sizes="100vw"
          src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=2400&q=85"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-carbon/35" />
        <div className="absolute inset-0 flex items-end justify-center px-4 pb-16 text-center">
          <div className="max-w-3xl">
            <p className="text-sm text-white">About AutoPrime</p>
            <h1 className="mt-3 font-display text-[28px] font-medium leading-tight text-white md:text-[40px]">
              A static showroom designed for a future operating system
            </h1>
          </div>
        </div>
      </section>
      <section className="showroom-section bg-white py-20">
        <div className="content-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeader
            align="left"
            description="AutoPrime Rentals & Motors brings rentals, quality vehicles for sale, and everyday auto products into one focused digital experience."
            eyebrow="What we do"
            title="Rent, buy, and maintain with less friction"
          />
          <div className="grid gap-6 md:grid-cols-3">
            <article>
              <p className="font-display text-[28px] font-medium text-carbon">6+</p>
              <p className="mt-2 text-sm text-graphite">Rental vehicles</p>
            </article>
            <article>
              <p className="font-display text-[28px] font-medium text-carbon">6+</p>
              <p className="mt-2 text-sm text-graphite">Sale units</p>
            </article>
            <article>
              <p className="font-display text-[28px] font-medium text-carbon">12+</p>
              <p className="mt-2 text-sm text-graphite">Auto products</p>
            </article>
          </div>
        </div>
      </section>
      <section className="showroom-section bg-ash py-20">
        <div className="content-shell">
          <SectionHeader
            description="Mock branch data is ready to become real pickup, viewing, and service locations later."
            eyebrow="Branches"
            title="Built around reachable locations"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {branches.map((branch) => (
              <article className="bg-white p-6" key={branch.id}>
                <h2 className="font-display text-[17px] font-medium text-carbon">
                  {branch.name}
                </h2>
                <p className="mt-3 text-sm leading-6 text-graphite">{branch.address}</p>
                <p className="mt-4 text-sm text-pewter">{branch.hours}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
