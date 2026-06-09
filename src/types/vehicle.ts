export type VehicleStatus =
  | "Available"
  | "Reserved"
  | "Rented"
  | "Under Maintenance"
  | "For Sale"
  | "Sold"
  | "Coming Soon";

export type VehicleSpec = {
  label: string;
  value: string;
};

export type BaseVehicle = {
  id: string;
  slug: string;
  name: string;
  type: string;
  transmission: string;
  fuelType: string;
  status: VehicleStatus;
  image: string;
  gallery: string[];
  features: string[];
  description: string;
};

export type RentalCar = BaseVehicle & {
  seats: number;
  pricePerDay: number;
  requirements: string[];
};

export type SaleCar = BaseVehicle & {
  year: number;
  mileage: number;
  price: number;
  financingAvailable: boolean;
};
