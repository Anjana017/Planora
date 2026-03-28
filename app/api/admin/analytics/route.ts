import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/db";

export async function GET() {
  try {
    // 1️⃣ Get all events with booking count
    const events = await prisma.event.findMany({
      where: {
        city: {
          not: null,
        },
      },
      include: {
        _count: {
          select: { bookings: true },
        },
      },
    });

    // 2️⃣ Group manually by city
    const cityMap: Record<string, number> = {};

    for (const event of events) {
      const city = event.city || "Unknown";
      cityMap[city] =
        (cityMap[city] || 0) + event._count.bookings;
    }

    const cities = Object.entries(cityMap).map(
      ([city, bookings]) => ({
        city,
        bookings,
      })
    );

    // 3️⃣ Most booked event
    const topEvent = await prisma.event.findFirst({
      orderBy: {
        bookings: {
          _count: "desc",
        },
      },
      select: {
        title: true,
      },
    });

    // 4️⃣ Abandoned bookings (PENDING older than 10 mins)
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);

    const abandonedBookings = await prisma.booking.count({
      where: {
        status: "PENDING",
        createdAt: {
          lt: tenMinutesAgo,
        },
      },
    });

    return NextResponse.json({
      cities,
      topEvent: topEvent?.title || null,
      abandonedBookings,
    });
  } catch (error) {
    console.error("Analytics Error:", error);
    return NextResponse.json(
      { error: "Failed" },
      { status: 500 }
    );
  }
}