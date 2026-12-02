"use client";

import QRCodePreview from "./QRCodePreview";
import { buildCustomerQRUrl } from "../utils/qr-url";
import type { QRCodeRecord } from "../types/qr.types";

interface QRPrintCardProps {
  record: QRCodeRecord;
}

export default function QRPrintCard({ record }: QRPrintCardProps) {
  const url = buildCustomerQRUrl(record.restaurantSlug, record.token);

  return (
    <article className="flex break-inside-avoid flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-7 text-center text-slate-900 shadow-sm print:border-slate-300 print:shadow-none">
      {/* Restaurant Logo + Name */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563eb] text-white shadow-xs">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path
              d="M5 6.5C8.5 6.5 9.5 17.5 13 17.5M19 6.5C15.5 6.5 14.5 17.5 11 17.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="text-left">
          <p className="text-sm font-bold tracking-tight text-slate-900">
            {record.restaurantName}
          </p>
          <p className="text-[11px] font-medium text-slate-500">
            {record.branchName}
          </p>
        </div>
      </div>

      {/* Large QR Code */}
      <div className="my-5 rounded-xl border border-slate-200 bg-white p-3">
        <QRCodePreview value={url} size={184} />
      </div>

      {/* Table Number */}
      <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-sm font-bold text-[#1d4ed8]">
        Table {record.tableNumber}
      </span>

      <p className="mt-3 text-sm font-semibold text-slate-800">
        Scan to View Menu &amp; Order
      </p>

      <p className="mt-1 text-[11px] text-slate-400">
        {record.type === "table_ordering"
          ? "Instant Table Ordering"
          : "Digital Menu Only"}
      </p>
    </article>
  );
}
