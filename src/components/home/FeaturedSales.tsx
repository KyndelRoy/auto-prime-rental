import Link from "next/link";
import { buttonVariants } from "@/components/common/Button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { saleCars } from "@/data/saleCars";

export function FeaturedSales() {
  return (
    <section className="showroom-section bg-ash py-20">
      <div className="content-shell">
        <SectionHeader
          description="Quality pre-owned units with clear specs, viewing inquiries, and financing placeholders."
          eyebrow="Cars for sale"
          title="A cleaner way to browse available units"
        />
        <div className="mt-12">
          <VehicleGrid mode="sale" vehicles={saleCars.slice(0, 3)} />
        </div>
        <div className="mt-12 text-center">
          <Link className={buttonVariants({ variant: "secondary" })} href="/cars-for-sale">
            View Cars for Sale
          </Link>
        </div>
      </div>
    </section>
  );
}
