import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/db";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;   // 👈 IMPORTANT FIX
    const { status } = await req.json();

    if (!id || !status) {
      return NextResponse.json(
        { message: "ID and status required" },
        { status: 400 }
      );
    }

    const updated = await prisma.event.update({
      where: { id },
      data: { status: status.toUpperCase() },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json(
      { message: "Failed to update event" },
      { status: 500 }
    );
  }
}
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;   // 👈 SAME FIX

    await prisma.event.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json(
      { message: "Failed to delete event" },
      { status: 500 }
    );
  }
}