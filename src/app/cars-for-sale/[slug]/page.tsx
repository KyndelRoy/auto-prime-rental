import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/common/Button";
import { PriceTag } from "@/components/common/PriceTag";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { SalesInquiryForm } from "@/components/forms/SalesInquiryForm";
import { VehicleGallery } from "@/components/vehicles/VehicleGallery";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { VehicleSpecs } from "@/components/vehicles/VehicleSpecs";
import { saleCars } from "@/data/saleCars";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return saleCars.map((vehicle) => ({ slug: vehicle.slug }));
}

export default async function SaleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = saleCars.find((item) => item.slug === slug);

  if (!vehicle) {
    notFound();
  }

  const similarVehicles = saleCars
    .filter((item) => item.slug !== vehicle.slug)
    .slice(0, 3);

  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-white">
        <Image
          alt={vehicle.name}
          className="object-cover"
          fill
          priority
          sizes="100vw"
          src={vehicle.image}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-carbon/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-between px-4 pb-12 pt-28 text-center md:pb-16 md:pt-32">
          <div>
            <StatusBadge label={vehicle.status} />
            <h1 className="mt-4 font-display text-[28px] font-medium leading-tight text-white md:text-[40px]">
              {vehicle.name}
            </h1>
            <div className="mt-4">
              <PriceTag amount={vehicle.price} className="text-white" />
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link className={buttonVariants({ className: "w-full sm:w-[200px]" })} href="#inquiry">
              Inquire to Buy
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary", className: "w-full sm:w-[200px]" })}
              href="/cars-for-sale"
            >
              Back to Cars
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="content-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            align="left"
            description={vehicle.description}
            eyebrow="Vehicle details"
            title="Clear specs before a viewing"
          />
          <VehicleSpecs vehicle={vehicle} />
        </div>
      </section>

      <section className="bg-ash py-20">
        <div className="content-shell">
          <SectionHeader
            description="Cinematic imagery keeps the product visible without extra interface decoration."
            eyebrow="Gallery"
            title="Inspect the unit"
          />
          <div className="mt-12">
            <VehicleGallery images={vehicle.gallery} name={vehicle.name} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="content-shell">
          <h2 className="font-display text-[28px] font-medium text-carbon">Features</h2>
          <ul className="mt-6 grid gap-3 text-sm text-graphite md:grid-cols-2">
            {vehicle.features.map((feature) => (
              <li className="border-t border-cloud pt-3" key={feature}>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ash py-20" id="inquiry">
        <div className="content-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            align="left"
            description="This form currently returns a mock success response and is ready for future sale inquiry tracking."
            eyebrow="Purchase inquiry"
            title="Schedule a viewing"
          />
          <SalesInquiryForm selectedVehicle={vehicle.name} />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="content-shell">
          <SectionHeader
            description="Other sale units available in the mock inventory."
            eyebrow="Similar vehicles"
            title="More cars for sale"
          />
          <div className="mt-12">
            <VehicleGrid mode="sale" vehicles={similarVehicles} />
          </div>
        </div>
      </section>
    </>
  );
}
