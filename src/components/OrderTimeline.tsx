"use client";

import { ORDER_STATUSES, STATUS_LABELS, type OrderStatus } from "@/lib/types";

interface StatusEntry {
  status: string;
  note: string | null;
  createdAt: string;
}

interface OrderTimelineProps {
  currentStatus: OrderStatus;
  statusHistory: StatusEntry[];
}

export default function OrderTimeline({
  currentStatus,
  statusHistory,
}: OrderTimelineProps) {
  const currentIndex = ORDER_STATUSES.indexOf(currentStatus);

  return (
    <div className="py-4">
      <div className="relative">
        {ORDER_STATUSES.map((status, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const historyEntry = statusHistory.find((h) => h.status === status);

          return (
            <div key={status} className="flex items-start mb-8 last:mb-0">
              <div className="flex flex-col items-center mr-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                    isCompleted
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-gray-300 bg-white text-gray-400"
                  } ${isCurrent ? "ring-4 ring-green-100" : ""}`}
                >
                  {isCompleted ? (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                {index < ORDER_STATUSES.length - 1 && (
                  <div
                    className={`mt-1 h-12 w-0.5 ${
                      index < currentIndex ? "bg-green-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
              <div className="pt-1.5">
                <p
                  className={`text-sm font-semibold ${
                    isCompleted ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {STATUS_LABELS[status]}
                </p>
                {historyEntry && (
                  <p className="mt-0.5 text-xs text-gray-500">
                    {new Date(historyEntry.createdAt).toLocaleString()}
                  </p>
                )}
                {historyEntry?.note && (
                  <p className="mt-1 text-sm text-gray-600">
                    {historyEntry.note}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
