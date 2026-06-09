import { SectionHeader } from "@/components/common/SectionHeader";
import { VehicleFilters } from "@/components/vehicles/VehicleFilters";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { saleCars } from "@/data/saleCars";

export default function CarsForSalePage() {
  return (
    <section className="bg-white pb-20 pt-28">
      <div className="content-shell">
        <SectionHeader
          description="Browse mock sale inventory with clean specs, financing labels, and inquiry-ready detail pages."
          eyebrow="Cars for sale"
          title="Quality vehicles, clearly presented"
        />
        <div className="mt-12">
          <VehicleFilters mode="sale" />
        </div>
        <div className="mt-14">
          <VehicleGrid mode="sale" vehicles={saleCars} />
        </div>
      </div>
    </section>
  );
}
