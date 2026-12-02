"use client";

import { useState } from "react";
import { Save, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [restaurantName, setRestaurantName] = useState("ShopFlow Bistro");
  const [gstNumber, setGstNumber] = useState("29ABCDE1234F1Z5");
  const [currency, setCurrency] = useState("INR (₹)");
  const [defaultTax, setDefaultTax] = useState("5");
  const [autoAcceptQr, setAutoAcceptQr] = useState(false);
  const [printKot, setPrintKot] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="max-w-3xl space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">Settings</h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Configure restaurant profile, tax rules, POS, and QR ordering
            preferences.
          </p>
        </div>

        <button
          type="submit"
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Save size={14} />
          Save Settings
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-[#1e3a6e] bg-[#0d1b36] px-4 py-3 text-xs font-medium text-[#60a5fa]">
          <CheckCircle2 size={16} />
          Settings saved successfully.
        </div>
      )}

      <section className="space-y-4 rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
        <h2 className="text-sm font-bold text-white">Restaurant Profile</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold text-zinc-400 uppercase">
              Restaurant Name
            </label>
            <input
              type="text"
              value={restaurantName}
              onChange={(e) => setRestaurantName(e.target.value)}
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold text-zinc-400 uppercase">
              GSTIN / Tax ID
            </label>
            <input
              type="text"
              value={gstNumber}
              onChange={(e) => setGstNumber(e.target.value)}
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 font-mono text-xs text-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold text-zinc-400 uppercase">
              Currency
            </label>
            <input
              type="text"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold text-zinc-400 uppercase">
              Default GST (%)
            </label>
            <input
              type="number"
              value={defaultTax}
              onChange={(e) => setDefaultTax(e.target.value)}
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 text-xs">
        <h2 className="text-sm font-bold text-white">POS &amp; QR Preferences</h2>
        <label className="flex cursor-pointer items-center justify-between rounded-lg border border-white/[0.06] bg-[#12141c] px-4 py-3">
          <span className="text-zinc-200">
            Auto-accept incoming QR table orders into KDS
          </span>
          <input
            type="checkbox"
            checked={autoAcceptQr}
            onChange={(e) => setAutoAcceptQr(e.target.checked)}
            className="h-4 w-4 accent-[#2563eb]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between rounded-lg border border-white/[0.06] bg-[#12141c] px-4 py-3">
          <span className="text-zinc-200">
            Automatically print Kitchen Order Ticket (KOT) on confirmation
          </span>
          <input
            type="checkbox"
            checked={printKot}
            onChange={(e) => setPrintKot(e.target.checked)}
            className="h-4 w-4 accent-[#2563eb]"
          />
        </label>
      </section>
    </form>
  );
}
