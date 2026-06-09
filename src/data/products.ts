import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "product-001",
    slug: "fully-synthetic-engine-oil",
    name: "Fully Synthetic Engine Oil",
    category: "Engine Oil",
    price: 1850,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1400&q=80",
    description:
      "Premium synthetic oil for smoother operation and routine preventive maintenance.",
    specs: [
      { label: "Volume", value: "4 liters" },
      { label: "Grade", value: "5W-40" },
      { label: "Use", value: "Gasoline and light diesel engines" }
    ]
  },
  {
    id: "product-002",
    slug: "all-weather-car-wipers",
    name: "All-Weather Car Wipers",
    category: "Wipers",
    price: 780,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1400&q=80",
    description:
      "Quiet replacement wipers for clear visibility during city rain and highway drives.",
    specs: [
      { label: "Sizes", value: "14 to 26 inches" },
      { label: "Material", value: "Flexible rubber" },
      { label: "Fit", value: "Universal hook adapter" }
    ]
  },
  {
    id: "product-003",
    slug: "heavy-duty-car-battery",
    name: "Heavy-Duty Car Battery",
    category: "Car Batteries",
    price: 5200,
    stockStatus: "Limited Stock",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=80",
    description:
      "Reliable starting power for daily vehicles, vans, and frequently used fleet units.",
    specs: [
      { label: "Type", value: "Maintenance-free" },
      { label: "Warranty", value: "12 months placeholder" },
      { label: "Service", value: "Branch pickup or assisted install" }
    ]
  },
  {
    id: "product-004",
    slug: "portable-tire-inflator",
    name: "Portable Tire Inflator",
    category: "Tools",
    price: 2450,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1400&q=80",
    description:
      "Compact inflator for emergency tire pressure checks and roadside preparedness.",
    specs: [
      { label: "Power", value: "12V outlet" },
      { label: "Display", value: "Digital pressure readout" },
      { label: "Includes", value: "Needle and nozzle adapters" }
    ]
  },
  {
    id: "product-005",
    slug: "premium-microfiber-cleaning-kit",
    name: "Premium Microfiber Cleaning Kit",
    category: "Cleaning Products",
    price: 1280,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1400&q=80",
    description:
      "Soft microfiber cloths and applicators for careful interior and exterior cleaning.",
    specs: [
      { label: "Pieces", value: "12-piece kit" },
      { label: "Use", value: "Exterior, glass, and cabin surfaces" },
      { label: "Care", value: "Machine washable" }
    ]
  },
  {
    id: "product-006",
    slug: "long-life-coolant",
    name: "Long-Life Coolant",
    category: "Coolant",
    price: 690,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1606577924006-27d39b132ae2?auto=format&fit=crop&w=1400&q=80",
    description:
      "Engine coolant for regular maintenance and heat management in everyday traffic.",
    specs: [
      { label: "Volume", value: "1 liter" },
      { label: "Type", value: "Pre-mixed" },
      { label: "Use", value: "Cooling system top-up" }
    ]
  },
  {
    id: "product-007",
    slug: "brake-fluid-dot-4",
    name: "Brake Fluid DOT 4",
    category: "Brake Fluid",
    price: 520,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1400&q=80",
    description:
      "DOT 4 brake fluid for routine brake service and safe hydraulic performance.",
    specs: [
      { label: "Volume", value: "500 ml" },
      { label: "Standard", value: "DOT 4" },
      { label: "Use", value: "Brake hydraulic systems" }
    ]
  },
  {
    id: "product-008",
    slug: "emergency-roadside-kit",
    name: "Emergency Roadside Kit",
    category: "Emergency Kits",
    price: 2980,
    stockStatus: "Limited Stock",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1400&q=80",
    description:
      "A compact kit for safer roadside stops, basic visibility, and emergency readiness.",
    specs: [
      { label: "Includes", value: "Warning triangle, light, gloves, cables" },
      { label: "Storage", value: "Soft carry case" },
      { label: "Use", value: "Private and fleet vehicles" }
    ]
  },
  {
    id: "product-009",
    slug: "all-season-tire-set",
    name: "All-Season Tire Set",
    category: "Tires",
    price: 16800,
    stockStatus: "Pre-order",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
    description:
      "Balanced tire set for city driving, highway routes, and regular replacement cycles.",
    specs: [
      { label: "Set", value: "Four tires" },
      { label: "Sizes", value: "By vehicle fitment" },
      { label: "Availability", value: "Pre-order" }
    ]
  },
  {
    id: "product-010",
    slug: "interior-detailing-spray",
    name: "Interior Detailing Spray",
    category: "Detailing Products",
    price: 620,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1400&q=80",
    description:
      "A simple cabin detailer for dashboards, trims, and regular showroom upkeep.",
    specs: [
      { label: "Volume", value: "500 ml" },
      { label: "Finish", value: "Low gloss" },
      { label: "Use", value: "Interior trims" }
    ]
  },
  {
    id: "product-011",
    slug: "compact-tool-roll",
    name: "Compact Tool Roll",
    category: "Tools",
    price: 2150,
    stockStatus: "In Stock",
    image:
      "https://images.unsplash.com/photo-1581698916659-c2de2c41d7d5?auto=format&fit=crop&w=1400&q=80",
    description:
      "A basic tool roll for drivers who want clean storage for essential hand tools.",
    specs: [
      { label: "Pieces", value: "10-piece starter set" },
      { label: "Storage", value: "Roll-up pouch" },
      { label: "Use", value: "Basic roadside adjustments" }
    ]
  },
  {
    id: "product-012",
    slug: "magnetic-phone-mount",
    name: "Magnetic Phone Mount",
    category: "Accessories",
    price: 890,
    stockStatus: "Out of Stock",
    image:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1400&q=80",
    description:
      "A clean dashboard mount for safer navigation visibility and everyday convenience.",
    specs: [
      { label: "Mount", value: "Magnetic" },
      { label: "Fit", value: "Dashboard or vent placeholder" },
      { label: "Status", value: "Restock pending" }
    ]
  }
];
