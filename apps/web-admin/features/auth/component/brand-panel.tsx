import { Shield, Gauge, Users } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    text: "Secure authentication with encrypted sessions",
  },
  {
    icon: Gauge,
    text: "Real-time dashboard with live analytics",
  },
  {
    icon: Users,
    text: "Complete user and branch management",
  },
];

export default function BrandPanel() {
  return (
    <section className="relative flex min-h-[520px] flex-col justify-center overflow-hidden bg-[#080a0f] px-8 py-14 sm:px-14 lg:min-h-screen lg:px-20 xl:px-28">
      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[#2563eb]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-[#1e3a8a]/20 blur-[130px]"
      />

      <div className="relative z-10 max-w-lg">
        {/* Brand Logo */}
        <div className="flex items-center gap-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M5 6.5C8.5 6.5 9.5 17.5 13 17.5M19 6.5C15.5 6.5 14.5 17.5 11 17.5"
                stroke="#2563eb"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M5 17.5C8.5 17.5 9.5 6.5 13 6.5M19 17.5C15.5 17.5 14.5 6.5 11 6.5"
                stroke="#3b82f6"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
            </svg>
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="text-lg font-light tracking-[0.38em] text-white/95 lowercase">
              shopflow
            </span>
           
          </div>
        </div>

        {/* Welcome Heading */}
        <h1 className="mt-12 text-4xl font-black tracking-tight text-white uppercase sm:text-5xl">
          WELCOME
        </h1>

        <p className="mt-2 text-lg font-semibold text-zinc-400 sm:text-xl">
          Admin Dashboard
        </p>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
          Your central hub for managing orders, kitchen displays, branches, and
          every aspect of the ShopFlow platform with powerful administrative
          tools.
        </p>

        {/* Feature Highlights */}
        <ul className="mt-10 space-y-4">
          {FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
                <Icon size={16} />
              </span>
              <span className="text-sm text-zinc-400">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
