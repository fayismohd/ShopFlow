import { ORDER_QUEUE, type OrderQueueItem } from "../data/mock-dashboard";

const TONE_STYLES: Record<
  OrderQueueItem["tone"],
  { dot: string; bar: string; text: string }
> = {
  blue: {
    dot: "bg-[#3b82f6]",
    bar: "bg-[#2563eb]",
    text: "text-[#60a5fa]",
  },
  sky: {
    dot: "bg-[#38bdf8]",
    bar: "bg-[#0ea5e9]",
    text: "text-[#38bdf8]",
  },
  amber: {
    dot: "bg-amber-400",
    bar: "bg-amber-500",
    text: "text-amber-400",
  },
  emerald: {
    dot: "bg-emerald-400",
    bar: "bg-emerald-500",
    text: "text-emerald-400",
  },
};

export default function OrderSummaryCard() {
  return (
    <section className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white">
              Order Summary
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Live kitchen &amp; counter queue
            </p>
          </div>

          <span className="rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-2.5 py-1 text-[11px] font-semibold text-[#60a5fa]">
            156 Total
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {ORDER_QUEUE.map((item) => {
            const pct = Math.round((item.count / item.total) * 100);
            const styles = TONE_STYLES[item.tone];

            return (
              <div
                key={item.label}
                className="rounded-lg border border-white/[0.05] bg-[#12141c] px-3.5 py-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-zinc-200">
                    <span className={`h-2 w-2 rounded-full ${styles.dot}`} />
                    {item.label}
                  </span>
                  <span className={`font-semibold ${styles.text}`}>
                    {item.count}
                  </span>
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={`h-full rounded-full ${styles.bar}`}
                    style={{ width: `${Math.max(pct, 6)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
        <span className="text-zinc-400">
          Avg. prep time: <strong className="text-zinc-200">11 mins</strong>
        </span>
        <span className="font-semibold text-[#60a5fa]">65.4% fulfilled</span>
      </div>
    </section>
  );
}
