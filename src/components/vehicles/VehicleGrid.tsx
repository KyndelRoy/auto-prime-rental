import { VehicleCard } from "@/components/vehicles/VehicleCard";
import type { RentalCar, SaleCar } from "@/types/vehicle";

type VehicleGridProps =
  | {
      vehicles: RentalCar[];
      mode: "rental";
    }
  | {
      vehicles: SaleCar[];
      mode: "sale";
    };

export function VehicleGrid({ vehicles, mode }: VehicleGridProps) {
  return (
    <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} mode={mode} vehicle={vehicle} />
      ))}
    </div>
  );
}
