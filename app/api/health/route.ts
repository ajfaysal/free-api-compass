import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "free-api-compass",
    mode: "public — no API keys used anywhere",
  });
}
