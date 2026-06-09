export type ContactInquiry = {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: "Car Rental" | "Car Purchase" | "Product Inquiry" | "General Inquiry";
  message: string;
};

export type RentalInquiry = {
  fullName: string;
  email: string;
  phone: string;
  selectedVehicle: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  rentalType: "Self-drive" | "With driver";
  message: string;
};

export type SalesInquiry = {
  fullName: string;
  email: string;
  phone: string;
  selectedVehicle: string;
  preferredPayment: "Cash" | "Financing" | "Not sure";
  preferredViewingDate: string;
  message: string;
};

export type ProductInquiry = {
  fullName: string;
  email: string;
  phone: string;
  selectedProduct: string;
  quantity: string;
  message: string;
};

export type MockApiResponse = {
  success: boolean;
  message: string;
};
