import { NextResponse } from "next/server";
import { getMissingFields } from "@/lib/validations";

const requiredFields = ["fullName", "email", "phone", "inquiryType", "message"];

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

  // Future: save contact inquiry, send Resend email, and notify admin dashboard.
  return NextResponse.json({
    success: true,
    message: "Contact inquiry received. This is a mock success response."
  });
}
