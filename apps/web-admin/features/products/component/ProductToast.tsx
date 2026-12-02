"use client";

import { CheckCircle2, AlertCircle, X } from "lucide-react";

export interface ProductToastState {
  id: number;
  type: "success" | "error";
  text: string;
}

export default function ProductToast({
  toast,
  onDismiss,
}: {
  toast: ProductToastState | null;
  onDismiss: () => void;
}) {
  if (!toast) return null;
  const ok = toast.type === "success";

  return (
    <div
      role="status"
      className={`fixed right-5 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-xs shadow-2xl backdrop-blur-md ${
        ok
          ? "border-[#1e3a6e] bg-[#0d1b36]/95 text-white"
          : "border-rose-500/40 bg-[#1f0d14]/95 text-rose-100"
      }`}
    >
      {ok ? (
        <CheckCircle2 size={16} className="shrink-0 text-[#60a5fa]" />
      ) : (
        <AlertCircle size={16} className="shrink-0 text-rose-400" />
      )}
      <span className="flex-1 font-medium">{toast.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="cursor-pointer rounded p-1 text-zinc-400 hover:text-white"
      >
        <X size={14} />
      </button>
    </div>
  );
}
