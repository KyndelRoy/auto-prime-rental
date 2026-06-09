import { NextResponse } from "next/server";
import { getMissingFields } from "@/lib/validations";

const requiredFields = [
  "fullName",
  "email",
  "phone",
  "selectedVehicle",
  "preferredPayment",
  "preferredViewingDate",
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

  // Future: save sale inquiry, attach vehicle record, send email, and notify admins.
  return NextResponse.json({
    success: true,
    message: "Car sale inquiry received. This is a mock success response."
  });
}
