"use client";

import { ChevronLeft, ChevronRight, QrCode } from "lucide-react";
import QRCodePreview from "./QRCodePreview";
import QRCodeActions from "./QRCodeActions";
import { buildCustomerQRUrl } from "../utils/qr-url";
import type { QRCodeRecord } from "../types/qr.types";

interface QRCodeTableProps {
  records: QRCodeRecord[];
  loading: boolean;
  page: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onView: (record: QRCodeRecord) => void;
  onDownloadPng: (record: QRCodeRecord) => void;
  onPrint: (record: QRCodeRecord) => void;
  onEdit: (record: QRCodeRecord) => void;
  onRegenerate: (record: QRCodeRecord) => void;
  onToggleStatus: (record: QRCodeRecord) => void;
  onDelete: (record: QRCodeRecord) => void;
  onCreateNew: () => void;
}

export default function QRCodeTable({
  records,
  loading,
  page,
  pageSize,
  totalCount,
  onPageChange,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onView,
  onDownloadPng,
  onPrint,
  onEdit,
  onRegenerate,
  onToggleStatus,
  onDelete,
  onCreateNew,
}: QRCodeTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const allOnPageSelected =
    records.length > 0 && records.every((r) => selectedIds.includes(r.id));

  return (
    <section className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
              <th className="w-10 px-4 py-3.5">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all QR codes on page"
                  className="h-3.5 w-3.5 cursor-pointer rounded border-white/20 bg-transparent accent-[#2563eb]"
                />
              </th>
              <th className="px-3 py-3.5">QR Preview</th>
              <th className="px-3 py-3.5">QR Name</th>
              <th className="px-3 py-3.5">Branch</th>
              <th className="px-3 py-3.5">Table</th>
              <th className="px-3 py-3.5">QR Type</th>
              <th className="px-3 py-3.5">Created Date</th>
              <th className="px-3 py-3.5">Scans</th>
              <th className="px-3 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.05]">
            {loading ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <tr key={idx}>
                  <td colSpan={10} className="px-4 py-4">
                    <div className="h-9 w-full animate-pulse rounded-lg bg-white/[0.04]" />
                  </td>
                </tr>
              ))
            ) : records.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-6 py-14 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
                    <QrCode size={22} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">
                    No QR codes found
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Try adjusting your filters or generate a new QR code for a
                    table.
                  </p>
                  <button
                    type="button"
                    onClick={onCreateNew}
                    className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
                  >
                    Generate QR Code
                  </button>
                </td>
              </tr>
            ) : (
              records.map((record) => {
                const url = buildCustomerQRUrl(
                  record.restaurantSlug,
                  record.token
                );
                const isSelected = selectedIds.includes(record.id);
                const createdLabel = new Date(
                  record.createdAt
                ).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                });

                return (
                  <tr
                    key={record.id}
                    className={`transition hover:bg-white/[0.02] ${
                      isSelected ? "bg-[#0d1b36]/30" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelect(record.id)}
                        aria-label={`Select ${record.name}`}
                        className="h-3.5 w-3.5 cursor-pointer rounded border-white/20 bg-transparent accent-[#2563eb]"
                      />
                    </td>

                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => onView(record)}
                        className="cursor-pointer transition hover:scale-105"
                        title="Click to preview QR code"
                      >
                        <QRCodePreview value={url} size={44} />
                      </button>
                    </td>

                    <td className="px-3 py-3">
                      <p className="font-semibold text-white">{record.name}</p>
                      {record.expiresAt && (
                        <p className="mt-0.5 text-[10px] text-zinc-500">
                          Expires{" "}
                          {new Date(record.expiresAt).toLocaleDateString()}
                        </p>
                      )}
                    </td>

                    <td className="px-3 py-3 text-zinc-300">
                      {record.branchName}
                    </td>

                    <td className="px-3 py-3">
                      <span className="inline-flex rounded-md border border-[#1e3a6e] bg-[#0d1b36] px-2 py-0.5 font-semibold text-[#60a5fa]">
                        {record.tableNumber}
                      </span>
                    </td>

                    <td className="px-3 py-3 text-zinc-300">
                      {record.type === "table_ordering"
                        ? "Table Ordering"
                        : "Menu Only"}
                    </td>

                    <td className="px-3 py-3 text-zinc-400">{createdLabel}</td>

                    <td className="px-3 py-3 text-zinc-300">
                      {record.scanCount !== null ? record.scanCount : "—"}
                    </td>

                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          record.status === "active"
                            ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                            : "border-zinc-600/30 bg-zinc-500/10 text-zinc-400"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {record.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <QRCodeActions
                        record={record}
                        onView={onView}
                        onDownloadPng={onDownloadPng}
                        onPrint={onPrint}
                        onEdit={onEdit}
                        onRegenerate={onRegenerate}
                        onToggleStatus={onToggleStatus}
                        onDelete={onDelete}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3 text-xs text-zinc-400">
          <span>
            Showing{" "}
            <strong className="text-zinc-200">
              {(page - 1) * pageSize + 1}
            </strong>{" "}
            to{" "}
            <strong className="text-zinc-200">
              {Math.min(page * pageSize, totalCount)}
            </strong>{" "}
            of <strong className="text-zinc-200">{totalCount}</strong> QR codes
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141c] px-2.5 py-1.5 text-zinc-300 transition hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={14} />
              Prev
            </button>

            <span className="px-2 text-zinc-300">
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141c] px-2.5 py-1.5 text-zinc-300 transition hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
