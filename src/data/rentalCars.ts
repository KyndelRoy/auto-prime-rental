import type { RentalCar } from "@/types/vehicle";

export const rentalCars: RentalCar[] = [
  {
    id: "rental-001",
    slug: "urban-compact-automatic",
    name: "Urban Compact Automatic",
    type: "Compact",
    transmission: "Automatic",
    fuelType: "Gasoline",
    seats: 5,
    pricePerDay: 1800,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Automatic drive", "Fuel efficient", "City-friendly size", "Bluetooth audio"],
    requirements: ["Valid driver's license", "Two government IDs", "Security deposit"],
    description:
      "A practical automatic compact for errands, short trips, and efficient weekday mobility."
  },
  {
    id: "rental-002",
    slug: "family-suv-weekend",
    name: "Family SUV Weekend",
    type: "SUV",
    transmission: "Automatic",
    fuelType: "Diesel",
    seats: 7,
    pricePerDay: 3400,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Seven seats", "High ground clearance", "Rear air vents", "Weekend cargo space"],
    requirements: ["Valid driver's license", "Proof of billing", "Security deposit"],
    description:
      "A comfortable SUV built for family weekends, airport transfers, and longer provincial drives."
  },
  {
    id: "rental-003",
    slug: "executive-sedan-rental",
    name: "Executive Sedan Rental",
    type: "Sedan",
    transmission: "Automatic",
    fuelType: "Hybrid",
    seats: 5,
    pricePerDay: 4200,
    status: "Reserved",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Quiet cabin", "Hybrid efficiency", "Premium seating", "Driver option available"],
    requirements: ["Valid driver's license", "Two government IDs", "Reservation confirmation"],
    description:
      "A quiet executive sedan for client meetings, business trips, and polished daily transport."
  },
  {
    id: "rental-004",
    slug: "premium-van-rental",
    name: "Premium Van Rental",
    type: "Van",
    transmission: "Automatic",
    fuelType: "Diesel",
    seats: 12,
    pricePerDay: 5200,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Group seating", "Large luggage area", "Driver option", "Rear cabin cooling"],
    requirements: ["Valid driver's license", "Trip itinerary", "Security deposit"],
    description:
      "A spacious van for team travel, family events, and comfortable group transport."
  },
  {
    id: "rental-005",
    slug: "budget-hatchback-daily",
    name: "Budget Hatchback Daily",
    type: "Hatchback",
    transmission: "Manual",
    fuelType: "Gasoline",
    seats: 5,
    pricePerDay: 1400,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Low daily rate", "Easy parking", "Compact cargo space", "Simple controls"],
    requirements: ["Valid driver's license", "One government ID", "Security deposit"],
    description:
      "A budget-friendly hatchback for short rentals, commuting, and simple daily mobility."
  },
  {
    id: "rental-006",
    slug: "long-drive-suv",
    name: "Long Drive SUV",
    type: "SUV",
    transmission: "Automatic",
    fuelType: "Diesel",
    seats: 7,
    pricePerDay: 3900,
    status: "Under Maintenance",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1600&q=80"
    ],
    features: ["Long-range comfort", "Seven seats", "Road trip cargo room", "Diesel economy"],
    requirements: ["Valid driver's license", "Trip itinerary", "Security deposit"],
    description:
      "A long-drive SUV prepared for highway comfort, family luggage, and out-of-town itineraries."
  }
];
