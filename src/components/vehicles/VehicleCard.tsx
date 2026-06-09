import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/common/Button";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatCurrency } from "@/lib/formatCurrency";
import type { RentalCar, SaleCar } from "@/types/vehicle";

type VehicleCardProps = {
  vehicle: RentalCar | SaleCar;
  mode: "rental" | "sale";
};

function isRental(vehicle: RentalCar | SaleCar): vehicle is RentalCar {
  return "pricePerDay" in vehicle;
}

export function VehicleCard({ vehicle, mode }: VehicleCardProps) {
  const href =
    mode === "rental" ? `/rentals/${vehicle.slug}` : `/cars-for-sale/${vehicle.slug}`;
  const primaryLabel = mode === "rental" ? "Reserve Now" : "Inquire to Buy";

  return (
    <article className="group bg-white">
      <Link
        aria-label={`View ${vehicle.name}`}
        className="block"
        href={href}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-ash">
          <Image
            alt={vehicle.name}
            className="object-cover transition-opacity duration-tesla ease-tesla group-hover:opacity-90"
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            src={vehicle.image}
          />
        </div>
      </Link>
      <div className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-[17px] font-medium leading-6 text-carbon">
              {vehicle.name}
            </h3>
            <p className="mt-1 text-sm text-pewter">{vehicle.type}</p>
          </div>
          <StatusBadge label={vehicle.status} />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-graphite">
          <span>{vehicle.transmission}</span>
          <span>{vehicle.fuelType}</span>
          {isRental(vehicle) ? (
            <>
              <span>{vehicle.seats} seats</span>
              <span>{formatCurrency(vehicle.pricePerDay)}/day</span>
            </>
          ) : (
            <>
              <span>{vehicle.year}</span>
              <span>{vehicle.mileage.toLocaleString()} km</span>
              <span>{vehicle.financingAvailable ? "Financing available" : "Cash inquiry"}</span>
              <span>{formatCurrency(vehicle.price)}</span>
            </>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Link className={buttonVariants({ variant: "secondary", className: "w-full" })} href={href}>
            View Details
          </Link>
          <Link className={buttonVariants({ className: "w-full" })} href={`${href}#inquiry`}>
            {primaryLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
