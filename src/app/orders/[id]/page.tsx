import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { formatCurrency, type OrderStatus } from "@/lib/types";
import OrderTimeline from "@/components/OrderTimeline";

export const dynamic = "force-dynamic";

export default async function OrderTrackingPage({
  params,
}: {
  params: { id: string };
}) {
  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: {
      items: { include: { product: true } },
      deliveryAgent: true,
      statusHistory: { orderBy: { createdAt: "asc" } },
      user: true,
    },
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Order Tracking</h1>
        <p className="mt-1 text-sm text-gray-500">
          Order #{order.orderNumber}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Timeline */}
        <div className="card p-6 lg:col-span-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Delivery Status
          </h2>
          <OrderTimeline
            currentStatus={order.status as OrderStatus}
            statusHistory={order.statusHistory.map((s) => ({
              status: s.status,
              note: s.note,
              createdAt: s.createdAt.toISOString(),
            }))}
          />
        </div>

        {/* Order Details Sidebar */}
        <div className="space-y-6 lg:col-span-2">
          {/* Delivery Agent */}
          {order.deliveryAgent && (
            <div className="card p-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                Delivery Agent
              </h3>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-700 font-semibold">
                  {order.deliveryAgent.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {order.deliveryAgent.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {order.deliveryAgent.phone}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Shipping Info */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Shipping To
            </h3>
            <div className="mt-2 text-sm text-gray-700">
              <p className="font-medium">{order.user.name}</p>
              <p>{order.shippingAddress}</p>
              <p>
                {order.shippingCity}, {order.shippingZip}
              </p>
            </div>
          </div>

          {/* Order Total */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Order Total
            </h3>
            <p className="mt-2 text-2xl font-bold text-gray-900">
              {formatCurrency(order.totalAmount)}
            </p>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="card mt-6 p-6">
        <h2 className="text-lg font-semibold text-gray-900">Items Ordered</h2>
        <div className="mt-4 space-y-3">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-lg bg-gray-50 p-3"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-200">
                {item.product.imageUrl ? (
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  {item.product.name}
                </p>
                <p className="text-sm text-gray-500">
                  Qty: {item.quantity} x {formatCurrency(item.unitPrice)}
                </p>
              </div>
              <p className="font-semibold text-gray-900">
                {formatCurrency(item.unitPrice * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
