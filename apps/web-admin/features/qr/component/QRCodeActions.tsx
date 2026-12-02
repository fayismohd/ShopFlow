"use client";

import {
  Eye,
  Download,
  Printer,
  Pencil,
  RefreshCw,
  Power,
  Trash2,
} from "lucide-react";
import type { QRCodeRecord } from "../types/qr.types";

interface QRCodeActionsProps {
  record: QRCodeRecord;
  onView: (record: QRCodeRecord) => void;
  onDownloadPng: (record: QRCodeRecord) => void;
  onPrint: (record: QRCodeRecord) => void;
  onEdit: (record: QRCodeRecord) => void;
  onRegenerate: (record: QRCodeRecord) => void;
  onToggleStatus: (record: QRCodeRecord) => void;
  onDelete: (record: QRCodeRecord) => void;
}

export default function QRCodeActions({
  record,
  onView,
  onDownloadPng,
  onPrint,
  onEdit,
  onRegenerate,
  onToggleStatus,
  onDelete,
}: QRCodeActionsProps) {
  const isActive = record.status === "active";

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={() => onView(record)}
        title="View QR"
        aria-label={`View ${record.name}`}
        className="cursor-pointer rounded-md p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-[#60a5fa]"
      >
        <Eye size={14} />
      </button>

      <button
        type="button"
        onClick={() => onDownloadPng(record)}
        title="Download PNG"
        aria-label={`Download ${record.name}`}
        className="cursor-pointer rounded-md p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-[#60a5fa]"
      >
        <Download size={14} />
      </button>

      <button
        type="button"
        onClick={() => onPrint(record)}
        title="Print QR Card"
        aria-label={`Print ${record.name}`}
        className="cursor-pointer rounded-md p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-[#60a5fa]"
      >
        <Printer size={14} />
      </button>

      <button
        type="button"
        onClick={() => onEdit(record)}
        title="Edit QR"
        aria-label={`Edit ${record.name}`}
        className="cursor-pointer rounded-md p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
      >
        <Pencil size={14} />
      </button>

      <button
        type="button"
        onClick={() => onRegenerate(record)}
        title="Regenerate QR Token"
        aria-label={`Regenerate ${record.name}`}
        className="cursor-pointer rounded-md p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-amber-400"
      >
        <RefreshCw size={14} />
      </button>

      <button
        type="button"
        onClick={() => onToggleStatus(record)}
        title={isActive ? "Deactivate QR" : "Activate QR"}
        aria-label={isActive ? `Deactivate ${record.name}` : `Activate ${record.name}`}
        className={`cursor-pointer rounded-md p-1.5 transition hover:bg-white/[0.06] ${
          isActive
            ? "text-emerald-400 hover:text-amber-400"
            : "text-zinc-500 hover:text-emerald-400"
        }`}
      >
        <Power size={14} />
      </button>

      <button
        type="button"
        onClick={() => onDelete(record)}
        title="Delete QR"
        aria-label={`Delete ${record.name}`}
        className="cursor-pointer rounded-md p-1.5 text-zinc-400 transition hover:bg-rose-500/10 hover:text-rose-400"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
