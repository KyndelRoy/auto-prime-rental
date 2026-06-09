export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What are the rental requirements?",
    answer:
      "Prepare a valid driver's license, at least one government ID, contact details, and the required security deposit for the selected vehicle."
  },
  {
    question: "How does the reservation process work?",
    answer:
      "Choose a rental car, send an inquiry with your dates and pickup location, then wait for a mock confirmation in this static version."
  },
  {
    question: "How do I inquire about a car for sale?",
    answer:
      "Open the vehicle detail page and submit the sales inquiry form with your preferred viewing date and payment preference."
  },
  {
    question: "Is financing available?",
    answer:
      "Some vehicles are marked financing available. Final terms will be handled in the future full-stack version."
  },
  {
    question: "Are product stocks live?",
    answer:
      "Not yet. Product stock labels are mock data and will connect to inventory records in a future backend."
  },
  {
    question: "Can I pay online?",
    answer:
      "Online payment is planned for the full-stack version with PayMongo. Current forms only show mock success messages."
  },
  {
    question: "Can products be delivered or picked up?",
    answer:
      "Branch pickup and delivery options are planned. For now, product inquiries capture quantity and contact details only."
  }
];
