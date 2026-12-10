import { NextResponse } from "next/server";
import { CATALOG } from "@/lib/catalog";

export async function GET() {
  return NextResponse.json({ count: CATALOG.length, apis: CATALOG });
}
