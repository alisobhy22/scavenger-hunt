import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    debug: true,
    environment: "development",
    secrets: {
      database: "***REDACTED***",
      apiKey: "***REDACTED***",
      hint: "These are not the droids you're looking for",
    },
    timestamp: new Date().toISOString(),
  });
}
