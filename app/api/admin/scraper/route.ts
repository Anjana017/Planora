import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/db";

export async function GET() {
  try {
    const sources = await prisma.scraperSource.findMany({
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(sources);
  } catch (error) {
    console.error("Scraper API Error:", error);
    return NextResponse.json(
      { error: "Failed to load scraper data" },
      { status: 500 }
    );
  }
}