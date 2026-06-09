import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/common/Button";
import { PriceTag } from "@/components/common/PriceTag";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { RentalInquiryForm } from "@/components/forms/RentalInquiryForm";
import { VehicleGallery } from "@/components/vehicles/VehicleGallery";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { VehicleSpecs } from "@/components/vehicles/VehicleSpecs";
import { rentalCars } from "@/data/rentalCars";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return rentalCars.map((vehicle) => ({ slug: vehicle.slug }));
}

export default async function RentalDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = rentalCars.find((item) => item.slug === slug);

  if (!vehicle) {
    notFound();
  }

  const similarVehicles = rentalCars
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
              <PriceTag amount={vehicle.pricePerDay} className="text-white" suffix="/day" />
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link className={buttonVariants({ className: "w-full sm:w-[200px]" })} href="#inquiry">
              Reserve Now
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary", className: "w-full sm:w-[200px]" })}
              href="/rentals"
            >
              Back to Rentals
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="content-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader
              align="left"
              description={vehicle.description}
              eyebrow="Rental details"
              title="Prepared for clean, confident trips"
            />
          </div>
          <VehicleSpecs vehicle={vehicle} />
        </div>
      </section>

      <section className="bg-ash py-20">
        <div className="content-shell">
          <SectionHeader
            description="Large-format images keep the vehicle as the focus while the UI stays quiet."
            eyebrow="Gallery"
            title="View the vehicle"
          />
          <div className="mt-12">
            <VehicleGallery images={vehicle.gallery} name={vehicle.name} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="content-shell grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[28px] font-medium text-carbon">Features</h2>
            <ul className="mt-6 grid gap-3 text-sm text-graphite">
              {vehicle.features.map((feature) => (
                <li className="border-t border-cloud pt-3" key={feature}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-[28px] font-medium text-carbon">Requirements</h2>
            <ul className="mt-6 grid gap-3 text-sm text-graphite">
              {vehicle.requirements.map((requirement) => (
                <li className="border-t border-cloud pt-3" key={requirement}>
                  {requirement}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ash py-20" id="inquiry">
        <div className="content-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            align="left"
            description="This form currently returns a mock success response and is ready for future booking records."
            eyebrow="Rental inquiry"
            title="Reserve this rental"
          />
          <RentalInquiryForm selectedVehicle={vehicle.name} />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="content-shell">
          <SectionHeader
            description="Other rental units available in the mock inventory."
            eyebrow="Similar vehicles"
            title="More rental options"
          />
          <div className="mt-12">
            <VehicleGrid mode="rental" vehicles={similarVehicles} />
          </div>
        </div>
      </section>
    </>
  );
}
