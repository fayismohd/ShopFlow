"use client";

import { AlertTriangle, X } from "lucide-react";

interface ProductConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ProductConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  destructive = true,
  onConfirm,
  onCancel,
}: ProductConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                destructive
                  ? "border-rose-500/30 bg-rose-500/10 text-rose-400"
                  : "border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]"
              }`}
            >
              <AlertTriangle size={18} />
            </span>
            <h3 className="text-base font-semibold text-white">{title}</h3>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg p-1 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
            aria-label="Close dialog"
          >
            <X size={16} />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-zinc-400">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg border border-white/[0.08] bg-[#12141c] px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/[0.06]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold text-white ${
              destructive
                ? "bg-rose-600 hover:bg-rose-700"
                : "bg-[#2563eb] hover:bg-[#1d4ed8]"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
