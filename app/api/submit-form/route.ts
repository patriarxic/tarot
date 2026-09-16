import { NextRequest, NextResponse } from "next/server";
import type { IFormData, ISubmissionResponse } from "@/types";
import { validateForm } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const formData: IFormData = await request.json();

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { success: false, error: "Validation failed", details: errors },
        { status: 400 },
      );
    }

    const result: ISubmissionResponse = { success: true };
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { success: false, error: "Submission failed. Please try again." },
      { status: 500 },
    );
  }
}
