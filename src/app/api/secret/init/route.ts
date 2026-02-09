import { NextResponse } from "next/server";

export async function GET() {
  const response = NextResponse.json(
    {
      status: "initialized",
      message: "[J.A.R.V.I.S.] Stark Industries defense grid online. All systems nominal.",
      hint: "Well done, Agent. But this response body is just the surface. A skilled operative checks the Response Headers in the Network tab. Look for X-Quantum-Next — that's where the real intelligence is."
    },
    { status: 200 }
  );

  response.headers.set("X-Quantum-Next", "inspect-svg-logo-path");
  response.headers.set("X-Debug-Mode", "false");
  response.headers.set("X-API-Version", "2.1.0");

  return response;
}
