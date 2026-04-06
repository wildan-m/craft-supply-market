import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generateOrderNumber } from "@/lib/types";

export async function GET() {
  const orders = await prisma.order.findMany({
    include: {
      user: true,
      deliveryAgent: true,
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(orders);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customer, shippingAddress, shippingCity, shippingZip, notes, items } =
      body;

    if (
      !customer?.name ||
      !customer?.email ||
      !shippingAddress ||
      !shippingCity ||
      !shippingZip ||
      !items?.length
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { email: customer.email },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone || null,
          address: shippingAddress,
        },
      });
    }

    // Fetch products and calculate total
    const productIds = items.map((i: { productId: string }) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    const productMap = new Map(products.map((p) => [p.id, p]));
    let totalAmount = 0;

    const orderItems = items.map(
      (item: { productId: string; quantity: number }) => {
        const product = productMap.get(item.productId);
        if (!product) {
          throw new Error(`Product ${item.productId} not found`);
        }
        totalAmount += product.price * item.quantity;
        return {
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: product.price,
        };
      }
    );

    // Assign an available delivery agent
    const availableAgent = await prisma.deliveryAgent.findFirst({
      where: { available: true },
    });

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        status: "PLACED",
        totalAmount,
        shippingAddress,
        shippingCity,
        shippingZip,
        notes: notes || null,
        userId: user.id,
        deliveryAgentId: availableAgent?.id || null,
        items: {
          create: orderItems,
        },
        statusHistory: {
          create: {
            status: "PLACED",
            note: "Order has been placed successfully",
          },
        },
      },
      include: {
        items: { include: { product: true } },
        deliveryAgent: true,
        user: true,
        statusHistory: true,
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Failed to create order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
