import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { status, note } = body as { status: OrderStatus; note?: string };

    if (!status || !ORDER_STATUSES.includes(status)) {
      return NextResponse.json(
        {
          error: `Invalid status. Must be one of: ${ORDER_STATUSES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    const order = await prisma.order.findUnique({
      where: { id: params.id },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    const currentIndex = ORDER_STATUSES.indexOf(
      order.status as OrderStatus
    );
    const newIndex = ORDER_STATUSES.indexOf(status);

    if (newIndex <= currentIndex) {
      return NextResponse.json(
        { error: "Cannot move order to a previous status" },
        { status: 400 }
      );
    }

    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: {
        status,
        statusHistory: {
          create: {
            status,
            note: note || null,
          },
        },
      },
      include: {
        items: { include: { product: true } },
        deliveryAgent: true,
        user: true,
        statusHistory: { orderBy: { createdAt: "asc" } },
      },
    });

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error("Failed to update order status:", error);
    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 500 }
    );
  }
}
