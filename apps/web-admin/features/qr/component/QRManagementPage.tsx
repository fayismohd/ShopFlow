"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Printer, Download, X, ExternalLink } from "lucide-react";
import QRStatsCards from "./QRStatsCards";
import QRCodeFilters from "./QRCodeFilters";
import QRCodeTable from "./QRCodeTable";
import GenerateQRCodeModal from "./GenerateQRCodeModal";
import QRPrintCard from "./QRPrintCard";
import QRConfirmDialog from "./QRConfirmDialog";
import QRToast, { type ToastMessage } from "./QRToast";
import {
  createQRCode,
  deleteQRCode,
  fetchQRDashboardData,
  updateQRCode,
} from "../services/qr-api";
import { buildCustomerQRUrl } from "../utils/qr-url";
import { downloadQRAsPng, downloadQRAsSvg } from "../utils/qr-download";
import type {
  CreateQRPayload,
  QRCodeRecord,
  QRCodeStatus,
  QRCodeType,
  QRDashboardResponse,
  TenantRole,
} from "../types/qr.types";

interface QRManagementPageProps {
  restaurantId: string;
  role: TenantRole;
  assignedBranchId?: string;
}

const PAGE_SIZE = 6;

export default function QRManagementPage({
  restaurantId,
  role,
  assignedBranchId,
}: QRManagementPageProps) {
  const [data, setData] = useState<QRDashboardResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | QRCodeStatus>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | QRCodeType>("all");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<QRCodeRecord | null>(null);
  const [printRecords, setPrintRecords] = useState<QRCodeRecord[]>([]);

  const [confirmState, setConfirmState] = useState<{
    mode: "delete" | "regenerate";
    record: QRCodeRecord;
  } | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ id: Date.now(), type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const session = useMemo(
    () => ({
      restaurantId,
      role,
      branchId: role === "manager" ? assignedBranchId : undefined,
    }),
    [restaurantId, role, assignedBranchId]
  );

  const loadData = useCallback(async () => {
    try {
      const res = await fetchQRDashboardData(session);
      setData(res);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load QR codes."
      );
    } finally {
      setLoading(false);
    }
  }, [session, showToast]);

  useEffect(() => {
    let active = true;
    fetchQRDashboardData(session)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load QR codes."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [session, showToast]);

  const filteredRecords = useMemo(() => {
    const list = data?.qrCodes ?? [];
    const q = search.trim().toLowerCase();

    return list.filter((item) => {
      if (branchFilter !== "all" && item.branchId !== branchFilter) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (q) {
        const hay = `${item.name} ${item.branchName} ${item.tableNumber}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data?.qrCodes, branchFilter, statusFilter, typeFilter, search]);

  const paginatedRecords = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredRecords.slice(start, start + PAGE_SIZE);
  }, [filteredRecords, page]);

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    const pageIds = paginatedRecords.map((r) => r.id);
    const allSelected =
      pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));

    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleCreate = async (payload: CreateQRPayload) => {
    setSubmitting(true);
    try {
      const created = await createQRCode(session, payload);
      await loadData();
      showToast("success", `QR code "${created.name}" generated.`);
      return created;
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to create QR code."
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (id: string, payload: CreateQRPayload) => {
    setSubmitting(true);
    try {
      const updated = await updateQRCode(session, id, payload);
      await loadData();
      showToast("success", `QR code "${updated.name}" updated.`);
      return updated;
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to update QR code."
      );
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (record: QRCodeRecord) => {
    const nextStatus: QRCodeStatus =
      record.status === "active" ? "inactive" : "active";
    try {
      await updateQRCode(session, record.id, { status: nextStatus });
      await loadData();
      showToast(
        "success",
        `QR code "${record.name}" ${
          nextStatus === "active" ? "activated" : "deactivated"
        }.`
      );
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Could not update status."
      );
    }
  };

  const handleDownloadPng = async (record: QRCodeRecord) => {
    const url = buildCustomerQRUrl(record.restaurantSlug, record.token);
    await downloadQRAsPng(url, `${record.tableNumber}-${record.name}`);
    showToast("success", `Downloaded PNG for "${record.name}".`);
  };

  const handleConfirmAction = async () => {
    if (!confirmState) return;
    setSubmitting(true);
    try {
      if (confirmState.mode === "delete") {
        await deleteQRCode(session, confirmState.record.id);
        setSelectedIds((prev) =>
          prev.filter((id) => id !== confirmState.record.id)
        );
        showToast("success", `Deleted "${confirmState.record.name}".`);
      } else {
        const updated = await updateQRCode(session, confirmState.record.id, {
          regenerateToken: true,
        });
        if (editingRecord?.id === updated.id) {
          setEditingRecord(updated);
        }
        showToast(
          "success",
          `Regenerated token for "${confirmState.record.name}". Previous QR links are now invalid.`
        );
      }
      setConfirmState(null);
      await loadData();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Action failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrintSelected = () => {
    const selected = (data?.qrCodes ?? []).filter((q) =>
      selectedIds.includes(q.id)
    );
    if (selected.length > 0) {
      setPrintRecords(selected);
    }
  };

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center print:hidden">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            QR Management
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Generate and manage QR codes for your restaurant tables.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingRecord(null);
            setModalOpen(true);
          }}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.38)] transition hover:brightness-110"
        >
          <Plus size={16} />
          Generate QR Code
        </button>
      </div>

      {/* Stats */}
      <div className="print:hidden">
        <QRStatsCards
          loading={loading}
          stats={
            data?.stats ?? {
              totalQRCodes: 0,
              activeQRCodes: 0,
              inactiveQRCodes: 0,
              totalTables: 0,
              totalScans: null,
            }
          }
        />
      </div>

      {/* Filters */}
      <div className="print:hidden">
        <QRCodeFilters
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setPage(1);
            setSelectedIds([]);
          }}
          branchFilter={branchFilter}
          onBranchFilterChange={(val) => {
            setBranchFilter(val);
            setPage(1);
            setSelectedIds([]);
          }}
          statusFilter={statusFilter}
          onStatusFilterChange={(val) => {
            setStatusFilter(val);
            setPage(1);
            setSelectedIds([]);
          }}
          typeFilter={typeFilter}
          onTypeFilterChange={(val) => {
            setTypeFilter(val);
            setPage(1);
            setSelectedIds([]);
          }}
          branches={data?.branches ?? []}
          selectedCount={selectedIds.length}
          onPrintSelected={handlePrintSelected}
        />
      </div>

      {/* Table */}
      <div className="print:hidden">
        <QRCodeTable
          records={paginatedRecords}
          loading={loading}
          page={page}
          pageSize={PAGE_SIZE}
          totalCount={filteredRecords.length}
          onPageChange={setPage}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onToggleSelectAll={handleToggleSelectAll}
          onView={(record) => setPrintRecords([record])}
          onDownloadPng={handleDownloadPng}
          onPrint={(record) => setPrintRecords([record])}
          onEdit={(record) => {
            setEditingRecord(record);
            setModalOpen(true);
          }}
          onRegenerate={(record) =>
            setConfirmState({ mode: "regenerate", record })
          }
          onToggleStatus={handleToggleStatus}
          onDelete={(record) => setConfirmState({ mode: "delete", record })}
          onCreateNew={() => {
            setEditingRecord(null);
            setModalOpen(true);
          }}
        />
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <GenerateQRCodeModal
          key={editingRecord?.id ?? "new"}
          open={modalOpen}
          role={role}
          branches={data?.branches ?? []}
          tables={data?.tables ?? []}
          editingRecord={editingRecord}
          submitting={submitting}
          onClose={() => setModalOpen(false)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onRequestRegenerate={(record) =>
            setConfirmState({ mode: "regenerate", record })
          }
          onPrintRecord={(record) => setPrintRecords([record])}
        />
      )}

      {/* View & Print Modal */}
      {printRecords.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs print:static print:block print:bg-white print:p-0"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl print:max-h-none print:border-0 print:bg-white print:p-0 print:shadow-none">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4 print:hidden">
              <div>
                <h2 className="text-base font-bold text-white">
                  Printable QR {printRecords.length > 1 ? "Cards" : "Card"}
                </h2>
                <p className="text-xs text-zinc-400">
                  {printRecords.length} table{" "}
                  {printRecords.length === 1 ? "card" : "cards"} ready for print
                  or download.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {printRecords.length === 1 && (
                  <>
                    <a
                      href={buildCustomerQRUrl(
                        printRecords[0].restaurantSlug,
                        printRecords[0].token
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#12141c] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.06]"
                    >
                      <ExternalLink size={13} />
                      Open Customer Page
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        downloadQRAsPng(
                          buildCustomerQRUrl(
                            printRecords[0].restaurantSlug,
                            printRecords[0].token
                          ),
                          printRecords[0].name
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#12141c] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.06]"
                    >
                      <Download size={13} />
                      PNG
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadQRAsSvg(
                          buildCustomerQRUrl(
                            printRecords[0].restaurantSlug,
                            printRecords[0].token
                          ),
                          printRecords[0].name
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#12141c] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.06]"
                    >
                      <Download size={13} />
                      SVG
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
                >
                  <Printer size={14} />
                  Print
                </button>

                <button
                  type="button"
                  onClick={() => setPrintRecords([])}
                  className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                  aria-label="Close print preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              className={`grid gap-5 ${
                printRecords.length === 1
                  ? "mx-auto max-w-xs grid-cols-1"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {printRecords.map((rec) => (
                <QRPrintCard key={rec.id} record={rec} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      <QRConfirmDialog
        open={Boolean(confirmState)}
        title={
          confirmState?.mode === "delete"
            ? "Delete QR Code"
            : "Regenerate QR Code"
        }
        description={
          confirmState?.mode === "delete"
            ? `Are you sure you want to permanently delete "${confirmState.record.name}" (${confirmState.record.tableNumber})? Any printed QR codes using this token will stop working.`
            : `Regenerating "${confirmState?.record.name}" will issue a new secure token and immediately invalidate the previous QR code.`
        }
        confirmLabel={
          confirmState?.mode === "delete" ? "Delete QR" : "Regenerate Token"
        }
        destructive={confirmState?.mode === "delete"}
        busy={submitting}
        onConfirm={handleConfirmAction}
        onCancel={() => setConfirmState(null)}
      />

      <QRToast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
