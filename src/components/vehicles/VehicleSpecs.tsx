import type { RentalCar, SaleCar, VehicleSpec } from "@/types/vehicle";

type VehicleSpecsProps = {
  vehicle: RentalCar | SaleCar;
};

function isRental(vehicle: RentalCar | SaleCar): vehicle is RentalCar {
  return "pricePerDay" in vehicle;
}

export function VehicleSpecs({ vehicle }: VehicleSpecsProps) {
  const specs: VehicleSpec[] = isRental(vehicle)
    ? [
        { label: "Type", value: vehicle.type },
        { label: "Transmission", value: vehicle.transmission },
        { label: "Fuel", value: vehicle.fuelType },
        { label: "Seats", value: `${vehicle.seats}` },
        { label: "Status", value: vehicle.status }
      ]
    : [
        { label: "Type", value: vehicle.type },
        { label: "Year", value: `${vehicle.year}` },
        { label: "Mileage", value: `${vehicle.mileage.toLocaleString()} km` },
        { label: "Transmission", value: vehicle.transmission },
        { label: "Fuel", value: vehicle.fuelType },
        { label: "Financing", value: vehicle.financingAvailable ? "Available" : "Ask us" },
        { label: "Status", value: vehicle.status }
      ];

  return (
    <div className="grid gap-px overflow-hidden rounded-[12px] bg-cloud md:grid-cols-2">
      {specs.map((spec) => (
        <div className="bg-white p-5" key={spec.label}>
          <p className="text-sm text-pewter">{spec.label}</p>
          <p className="mt-1 text-sm font-medium text-carbon">{spec.value}</p>
        </div>
      ))}
    </div>
  );
}
