export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-001",
    name: "Mika Santos",
    role: "Weekend rental customer",
    quote:
      "The inquiry flow felt direct, and the SUV options were easy to compare without noise."
  },
  {
    id: "testimonial-002",
    name: "Rafael Cruz",
    role: "Pre-owned vehicle buyer",
    quote:
      "AutoPrime made the viewing process feel organized, calm, and transparent from the first message."
  },
  {
    id: "testimonial-003",
    name: "Janelle Uy",
    role: "Fleet supply customer",
    quote:
      "It helps to see rentals, sales units, and maintenance products in one clean place."
  }
];
