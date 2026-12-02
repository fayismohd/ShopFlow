"use client";

import { useState } from "react";
import {
  X,
  Download,
  Printer,
  RefreshCw,
  ExternalLink,
  QrCode,
} from "lucide-react";
import QRCodePreview from "./QRCodePreview";
import { buildCustomerQRUrl } from "../utils/qr-url";
import { downloadQRAsPng, downloadQRAsSvg } from "../utils/qr-download";
import type {
  BranchOption,
  CreateQRPayload,
  QRCodeRecord,
  QRCodeStatus,
  QRCodeType,
  TableOption,
  TenantRole,
} from "../types/qr.types";

interface GenerateQRCodeModalProps {
  open: boolean;
  role: TenantRole;
  branches: BranchOption[];
  tables: TableOption[];
  editingRecord: QRCodeRecord | null;
  submitting: boolean;
  onClose: () => void;
  onCreate: (payload: CreateQRPayload) => Promise<QRCodeRecord | null>;
  onUpdate: (
    id: string,
    payload: CreateQRPayload
  ) => Promise<QRCodeRecord | null>;
  onRequestRegenerate: (record: QRCodeRecord) => void;
  onPrintRecord: (record: QRCodeRecord) => void;
}

export default function GenerateQRCodeModal({
  open,
  role,
  branches,
  tables,
  editingRecord,
  submitting,
  onClose,
  onCreate,
  onUpdate,
  onRequestRegenerate,
  onPrintRecord,
}: GenerateQRCodeModalProps) {
  const defaultBranch = editingRecord?.branchId ?? branches[0]?.id ?? "";
  const defaultTable =
    editingRecord?.tableId ??
    tables.find((t) => t.branchId === defaultBranch)?.id ??
    "";

  const [branchId, setBranchId] = useState<string>(defaultBranch);
  const [tableId, setTableId] = useState<string>(defaultTable);
  const [name, setName] = useState<string>(editingRecord?.name ?? "");
  const [type, setType] = useState<QRCodeType>(
    editingRecord?.type ?? "table_ordering"
  );
  const [status, setStatus] = useState<QRCodeStatus>(
    editingRecord?.status ?? "active"
  );
  const [expiresAt, setExpiresAt] = useState<string>(
    editingRecord?.expiresAt ? editingRecord.expiresAt.slice(0, 10) : ""
  );
  const [allowDuplicateActive, setAllowDuplicateActive] = useState(false);
  const [generatedRecord, setGeneratedRecord] = useState<QRCodeRecord | null>(
    editingRecord
  );
  const [formError, setFormError] = useState<string | null>(null);

  if (!open) return null;

  const branchTables = tables.filter((t) => t.branchId === branchId);

  const handleBranchChange = (nextBranchId: string) => {
    setBranchId(nextBranchId);
    const firstTable = tables.find((t) => t.branchId === nextBranchId);
    setTableId(firstTable?.id ?? "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!branchId || !tableId) {
      setFormError("Please select both a branch and a table.");
      return;
    }
    if (!name.trim()) {
      setFormError("Please enter a QR code name.");
      return;
    }

    const payload: CreateQRPayload = {
      branchId,
      tableId,
      name: name.trim(),
      type,
      status,
      expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
      allowDuplicateActive,
    };

    try {
      if (editingRecord) {
        const updated = await onUpdate(editingRecord.id, payload);
        if (updated) setGeneratedRecord(updated);
      } else {
        const created = await onCreate(payload);
        if (created) setGeneratedRecord(created);
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Operation failed.");
    }
  };

  const activePreviewRecord = generatedRecord ?? editingRecord;
  const previewUrl = activePreviewRecord
    ? buildCustomerQRUrl(
        activePreviewRecord.restaurantSlug,
        activePreviewRecord.token
      )
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
              <QrCode size={18} />
            </span>
            <div>
              <h2 className="text-lg font-bold text-white">
                {editingRecord ? "Edit QR Code" : "Generate QR Code"}
              </h2>
              <p className="text-xs text-zinc-400">
                Create a unique, table-specific QR code for customer ordering.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
              <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                {formError}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                Restaurant Branch
              </label>
              <select
                value={branchId}
                onChange={(e) => handleBranchChange(e.target.value)}
                disabled={role === "manager"}
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white focus:border-[#3b82f6]/70 focus:outline-none disabled:opacity-70"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id} className="bg-[#0e1017]">
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                Table
              </label>
              <select
                value={tableId}
                onChange={(e) => setTableId(e.target.value)}
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white focus:border-[#3b82f6]/70 focus:outline-none"
              >
                {branchTables.length === 0 ? (
                  <option value="">No tables available</option>
                ) : (
                  branchTables.map((t) => (
                    <option key={t.id} value={t.id} className="bg-[#0e1017]">
                      {t.tableNumber} ({t.seats} seats)
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                QR Code Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Window Table 03"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  QR Code Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as QRCodeType)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white focus:border-[#3b82f6]/70 focus:outline-none"
                >
                  <option value="table_ordering" className="bg-[#0e1017]">
                    Table Ordering
                  </option>
                  <option value="menu_only" className="bg-[#0e1017]">
                    Menu Only
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as QRCodeStatus)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white focus:border-[#3b82f6]/70 focus:outline-none"
                >
                  <option value="active" className="bg-[#0e1017]">
                    Active
                  </option>
                  <option value="inactive" className="bg-[#0e1017]">
                    Inactive
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                Optional Expiry Date
              </label>
              <input
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white focus:border-[#3b82f6]/70 focus:outline-none"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-400">
              <input
                type="checkbox"
                checked={allowDuplicateActive}
                onChange={(e) => setAllowDuplicateActive(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-[#2563eb]"
              />
              Allow multiple active QR codes on the same table
            </label>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-white/[0.08] bg-[#12141c] px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/[0.06]"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="cursor-pointer rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition hover:brightness-110 disabled:opacity-50"
              >
                {submitting
                  ? "Saving..."
                  : editingRecord
                    ? "Save Changes"
                    : "Generate QR Code"}
              </button>
            </div>
          </form>

          {/* Live QR Preview Panel */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-[#101219] p-5 text-center">
            {activePreviewRecord && previewUrl ? (
              <>
                <QRCodePreview value={previewUrl} size={172} />
                <p className="mt-3 text-sm font-semibold text-white">
                  {activePreviewRecord.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {activePreviewRecord.branchName} · Table{" "}
                  {activePreviewRecord.tableNumber}
                </p>
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#60a5fa] hover:underline"
                >
                  Open Customer Ordering Page
                  <ExternalLink size={11} />
                </a>

                <div className="mt-4 grid w-full grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      downloadQRAsPng(previewUrl, activePreviewRecord.name)
                    }
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#161922] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.08]"
                  >
                    <Download size={13} />
                    PNG
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadQRAsSvg(previewUrl, activePreviewRecord.name)
                    }
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#161922] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.08]"
                  >
                    <Download size={13} />
                    SVG
                  </button>
                  <button
                    type="button"
                    onClick={() => onPrintRecord(activePreviewRecord)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-3 py-2 text-xs font-semibold text-[#60a5fa] hover:bg-[#13264b]"
                  >
                    <Printer size={13} />
                    Print
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestRegenerate(activePreviewRecord)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-400 hover:bg-amber-500/20"
                  >
                    <RefreshCw size={13} />
                    Regenerate
                  </button>
                </div>
              </>
            ) : (
              <div className="py-8">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
                  <QrCode size={26} />
                </div>
                <p className="mt-3 text-xs font-semibold text-zinc-200">
                  QR Preview
                </p>
                <p className="mt-1 text-[11px] text-zinc-500">
                  Fill out the form and click Generate QR Code to preview,
                  download, or print.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
