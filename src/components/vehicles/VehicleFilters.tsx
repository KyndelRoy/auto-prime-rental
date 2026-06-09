type VehicleFiltersProps = {
  mode: "rental" | "sale";
};

export function VehicleFilters({ mode }: VehicleFiltersProps) {
  const rentalFilters = [
    "Vehicle type",
    "Transmission",
    "Fuel type",
    "Seats",
    "Price range",
    "Availability"
  ];
  const saleFilters = [
    "Vehicle type",
    "Year",
    "Mileage",
    "Transmission",
    "Fuel type",
    "Price range",
    "Financing availability"
  ];
  const filters = mode === "rental" ? rentalFilters : saleFilters;

  return (
    <form className="grid gap-3 md:grid-cols-2 lg:grid-cols-3" aria-label={`${mode} filters`}>
      {filters.map((filter) => (
        <label className="text-sm text-pewter" key={filter}>
          <span className="mb-2 block">{filter}</span>
          <select className="field" defaultValue="">
            <option value="">Any {filter.toLowerCase()}</option>
          </select>
        </label>
      ))}
    </form>
  );
}
