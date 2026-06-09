const categories = [
  "Engine Oil",
  "Car Batteries",
  "Tires",
  "Wipers",
  "Coolant",
  "Brake Fluid",
  "Cleaning Products",
  "Detailing Products",
  "Tools",
  "Accessories",
  "Emergency Kits"
];

export function ProductFilters() {
  return (
    <form className="grid gap-3 md:grid-cols-3" aria-label="Product filters">
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Category</span>
        <select className="field" defaultValue="">
          <option value="">Any category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Stock status</span>
        <select className="field" defaultValue="">
          <option value="">Any stock status</option>
        </select>
      </label>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Price range</span>
        <select className="field" defaultValue="">
          <option value="">Any price range</option>
        </select>
      </label>
    </form>
  );
}
