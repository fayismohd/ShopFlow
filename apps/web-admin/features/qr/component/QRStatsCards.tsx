import { QrCode, CheckCircle2, Ban, Grid3X3, ScanLine } from "lucide-react";
import type { QRStats } from "../types/qr.types";

interface QRStatsCardsProps {
  stats: QRStats;
  loading?: boolean;
}

export default function QRStatsCards({ stats, loading }: QRStatsCardsProps) {
  const cards = [
    {
      label: "TOTAL QR CODES",
      value: stats.totalQRCodes,
      icon: QrCode,
      tone: "blue" as const,
    },
    {
      label: "ACTIVE QR CODES",
      value: stats.activeQRCodes,
      icon: CheckCircle2,
      tone: "emerald" as const,
    },
    {
      label: "INACTIVE QR CODES",
      value: stats.inactiveQRCodes,
      icon: Ban,
      tone: "amber" as const,
    },
    {
      label: "TOTAL TABLES",
      value: stats.totalTables,
      icon: Grid3X3,
      tone: "blue" as const,
    },
    {
      label: "QR SCANS",
      value: stats.totalScans !== null ? stats.totalScans : "—",
      subtitle: stats.totalScans === null ? "Awaiting live scans" : "Recorded scans",
      icon: ScanLine,
      tone: "sky" as const,
    },
  ];

  const toneClasses = {
    blue: "border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]",
    emerald: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
    amber: "border-amber-500/25 bg-amber-500/10 text-amber-400",
    sky: "border-sky-500/25 bg-sky-500/10 text-sky-400",
  };

  return (
    <section
      aria-label="QR code statistics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4 transition hover:border-[#3b82f6]/35"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                  {card.label}
                </p>
                {loading ? (
                  <div className="mt-2 h-7 w-14 animate-pulse rounded bg-white/[0.06]" />
                ) : (
                  <p className="mt-1.5 text-2xl font-bold tracking-tight text-white">
                    {card.value}
                  </p>
                )}
                {card.subtitle && (
                  <p className="mt-1 text-[11px] text-zinc-500">
                    {card.subtitle}
                  </p>
                )}
              </div>

              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                  toneClasses[card.tone]
                }`}
              >
                <Icon size={16} />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
