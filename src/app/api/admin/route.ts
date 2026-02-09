import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      error: "Forbidden",
      message: "Admin access requires Stark authentication token",
      hint: "Check /api/auth for token generation",
    },
    { status: 403 }
  );
}
