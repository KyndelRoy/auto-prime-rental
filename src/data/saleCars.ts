import type { SaleCar } from "@/types/vehicle";

export const saleCars: SaleCar[] = [
  {
    id: "sale-001",
    slug: "executive-sedan-2022",
    name: "Executive Sedan 2022",
    type: "Sedan",
    year: 2022,
    mileage: 26000,
    transmission: "Automatic",
    fuelType: "Hybrid",
    price: 1180000,
    financingAvailable: true,
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Low mileage", "Hybrid drivetrain", "Premium cabin", "Financing support"],
    description:
      "A refined sedan for buyers who want a quiet cabin, efficient driving, and a polished daily car."
  },
  {
    id: "sale-002",
    slug: "business-class-sedan",
    name: "Business Class Sedan",
    type: "Sedan",
    year: 2021,
    mileage: 34000,
    transmission: "Automatic",
    fuelType: "Gasoline",
    price: 980000,
    financingAvailable: true,
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Comfort seating", "Clean service record", "Smooth automatic drive", "Finance-ready"],
    description:
      "A business-class sedan suited for daily executive travel and practical ownership costs."
  },
  {
    id: "sale-003",
    slug: "family-suv-2020",
    name: "Family SUV 2020",
    type: "SUV",
    year: 2020,
    mileage: 47000,
    transmission: "Automatic",
    fuelType: "Diesel",
    price: 1320000,
    financingAvailable: true,
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Seven seats", "Diesel economy", "Family cargo space", "Viewing available"],
    description:
      "A family SUV with flexible seating and practical diesel performance for everyday routes."
  },
  {
    id: "sale-004",
    slug: "budget-hatchback-2020",
    name: "Budget Hatchback 2020",
    type: "Hatchback",
    year: 2020,
    mileage: 52000,
    transmission: "Manual",
    fuelType: "Gasoline",
    price: 520000,
    financingAvailable: false,
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Affordable price", "Manual control", "Compact size", "Easy maintenance"],
    description:
      "A straightforward hatchback for first-time buyers or anyone needing an affordable city car."
  },
  {
    id: "sale-005",
    slug: "sport-coupe-edition",
    name: "Sport Coupe Edition",
    type: "Coupe",
    year: 2019,
    mileage: 39000,
    transmission: "Automatic",
    fuelType: "Gasoline",
    price: 1450000,
    financingAvailable: true,
    status: "Coming Soon",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Sport profile", "Low stance", "Automatic transmission", "Pre-listing inquiries"],
    description:
      "A sport coupe prepared for customers looking for expressive styling and a more focused drive."
  },
  {
    id: "sale-006",
    slug: "long-drive-suv-2021",
    name: "Long Drive SUV 2021",
    type: "SUV",
    year: 2021,
    mileage: 31000,
    transmission: "Automatic",
    fuelType: "Diesel",
    price: 1560000,
    financingAvailable: true,
    status: "Sold",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Highway comfort", "Diesel drivetrain", "Seven-seat layout", "Recently sold"],
    description:
      "A comfortable SUV example retained in the showroom to show the kind of units AutoPrime sources."
  }
];
