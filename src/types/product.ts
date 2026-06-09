export type ProductStockStatus =
  | "In Stock"
  | "Limited Stock"
  | "Out of Stock"
  | "Pre-order";

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  stockStatus: ProductStockStatus;
  image: string;
  description: string;
  specs: ProductSpec[];
};
