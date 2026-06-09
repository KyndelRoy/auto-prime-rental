import { NextResponse } from "next/server";
import { getMissingFields } from "@/lib/validations";

const requiredFields = [
  "fullName",
  "email",
  "phone",
  "selectedProduct",
  "quantity",
  "message"
];

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>;
  const missingFields = getMissingFields(body, requiredFields);

  if (missingFields.length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: `Missing required fields: ${missingFields.join(", ")}`
      },
      { status: 400 }
    );
  }

  // Future: save product inquiry, check inventory, send email, and notify admins.
  return NextResponse.json({
    success: true,
    message: "Product inquiry received. This is a mock success response."
  });
}
