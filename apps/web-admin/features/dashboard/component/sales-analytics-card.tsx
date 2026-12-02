"use client";

import { useState } from "react";
import { ANALYTICS_DATA, type Timeframe } from "../data/mock-dashboard";

const TIMEFRAMES: Timeframe[] = ["Daily", "Weekly", "Monthly"];
const Y_TICKS = [6000, 4500, 3000, 1500, 0];

export default function SalesAnalyticsCard() {
  const [timeframe, setTimeframe] = useState<Timeframe>("Daily");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const points = ANALYTICS_DATA[timeframe];
  const width = 640;
  const height = 220;
  const padX = 44;
  const padTop = 18;
  const padBottom = 28;
  const chartW = width - padX * 2;
  const chartH = height - padTop - padBottom;
  const maxRevenue = 6000;

  const coords = points.map((pt, i) => {
    const x =
      points.length === 1
        ? padX + chartW / 2
        : padX + (i / (points.length - 1)) * chartW;
    const y = padTop + chartH - (pt.revenue / maxRevenue) * chartH;
    const orderY = padTop + chartH - ((pt.orders * 125) / maxRevenue) * chartH;
    return { ...pt, x, y, orderY };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");

  const orderPath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x} ${c.orderY}`)
    .join(" ");

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${
    padTop + chartH
  } L ${coords[0].x} ${padTop + chartH} Z`;

  return (
    <section className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white">
            Sales Analytics
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Revenue (₹) &amp; order volume across service hours
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Legend */}
          <div className="flex items-center gap-3.5 text-[11px] text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#3b82f6]" />
              Revenue (₹)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#60a5fa]" />
              Orders
            </span>
          </div>

          {/* Timeframe Switcher */}
          <div className="flex rounded-lg border border-white/[0.07] bg-[#12141c] p-0.5">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition ${
                  timeframe === tf
                    ? "bg-[#2563eb] text-white shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="relative mt-6 w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-56 w-full overflow-visible"
          role="img"
          aria-label="Sales analytics chart"
        >
          <defs>
            <linearGradient id="blueAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Labels */}
          {Y_TICKS.map((tick) => {
            const y = padTop + chartH - (tick / maxRevenue) * chartH;
            const label =
              tick === 0
                ? "₹0"
                : `₹${tick >= 1000 ? `${tick / 1000}k` : tick}`;
            return (
              <g key={tick}>
                <line
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                />
                <text
                  x={padX - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-zinc-500 text-[10px]"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path d={areaPath} fill="url(#blueAreaGrad)" />

          {/* Orders Dashed Line */}
          <path
            d={orderPath}
            fill="none"
            stroke="#60a5fa"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            strokeOpacity="0.8"
          />

          {/* Revenue Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points & X-Axis Labels */}
          {coords.map((c, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <g
                key={c.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isHovered ? 5 : 3.2}
                  fill="#0d0f15"
                  stroke="#3b82f6"
                  strokeWidth={isHovered ? 2.5 : 2}
                />
                <circle
                  cx={c.x}
                  cy={c.orderY}
                  r={isHovered ? 4 : 2.5}
                  fill="#60a5fa"
                />
                <text
                  x={c.x}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-zinc-500 text-[10px]"
                >
                  {c.label}
                </text>

                {isHovered && (
                  <g>
                    <rect
                      x={Math.min(Math.max(c.x - 52, 8), width - 112)}
                      y={Math.max(c.y - 44, 4)}
                      width="104"
                      height="34"
                      rx="6"
                      fill="#12141c"
                      stroke="rgba(59,130,246,0.45)"
                    />
                    <text
                      x={Math.min(Math.max(c.x, 60), width - 60)}
                      y={Math.max(c.y - 29, 19)}
                      textAnchor="middle"
                      className="fill-white text-[10px] font-semibold"
                    >
                      ₹{c.revenue.toLocaleString("en-IN")}
                    </text>
                    <text
                      x={Math.min(Math.max(c.x, 60), width - 60)}
                      y={Math.max(c.y - 16, 32)}
                      textAnchor="middle"
                      className="fill-[#60a5fa] text-[9px]"
                    >
                      {c.orders} orders
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
