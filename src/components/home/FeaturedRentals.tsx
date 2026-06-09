import Link from "next/link";
import { buttonVariants } from "@/components/common/Button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { rentalCars } from "@/data/rentalCars";

export function FeaturedRentals() {
  return (
    <section className="showroom-section bg-white py-20">
      <div className="content-shell">
        <SectionHeader
          description="Reliable rental cars for city errands, business days, family trips, and long drives."
          eyebrow="Rentals"
          title="Drive what the day requires"
        />
        <div className="mt-12">
          <VehicleGrid mode="rental" vehicles={rentalCars.slice(0, 3)} />
        </div>
        <div className="mt-12 text-center">
          <Link className={buttonVariants({ variant: "secondary" })} href="/rentals">
            View All Rentals
          </Link>
        </div>
      </div>
    </section>
  );
}
