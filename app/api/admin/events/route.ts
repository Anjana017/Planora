import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/db";

export async function GET() {
  try {
  const events = await prisma.event.findMany({
  orderBy: {
    startDateTime: "asc",
  },
  select: {
    id: true,
    title: true,
    city: true,
    startDateTime: true,
    status: true,
  },
});

    return NextResponse.json(events, { status: 200 });
  } catch (error) {
    console.error("Admin Events Error:", error);
    return NextResponse.json(
      { message: "Failed to fetch events" },
      { status: 500 }
    );
  }
}