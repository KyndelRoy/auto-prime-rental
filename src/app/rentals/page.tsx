import { SectionHeader } from "@/components/common/SectionHeader";
import { VehicleFilters } from "@/components/vehicles/VehicleFilters";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { rentalCars } from "@/data/rentalCars";

export default function RentalsPage() {
  return (
    <section className="bg-white pb-20 pt-28">
      <div className="content-shell">
        <SectionHeader
          description="Filter placeholders are ready for future inventory queries while the current version renders mock rental data."
          eyebrow="Car rentals"
          title="Rental cars for every route"
        />
        <div className="mt-12">
          <VehicleFilters mode="rental" />
        </div>
        <div className="mt-14">
          <VehicleGrid mode="rental" vehicles={rentalCars} />
        </div>
      </div>
    </section>
  );
}
