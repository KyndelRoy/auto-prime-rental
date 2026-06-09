import type {
  ContactInquiry,
  MockApiResponse,
  ProductInquiry,
  RentalInquiry,
  SalesInquiry
} from "@/types/inquiry";

async function postInquiry<TPayload>(
  endpoint: string,
  payload: TPayload
): Promise<MockApiResponse> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = (await response.json()) as MockApiResponse;

  if (!response.ok) {
    throw new Error(data.message || "Unable to submit inquiry.");
  }

  return data;
}

export function submitContactInquiry(payload: ContactInquiry) {
  return postInquiry("/api/contact", payload);
}

export function submitRentalInquiry(payload: RentalInquiry) {
  return postInquiry("/api/rental-inquiries", payload);
}

export function submitSalesInquiry(payload: SalesInquiry) {
  return postInquiry("/api/sale-inquiries", payload);
}

export function submitProductInquiry(payload: ProductInquiry) {
  return postInquiry("/api/product-inquiries", payload);
}
