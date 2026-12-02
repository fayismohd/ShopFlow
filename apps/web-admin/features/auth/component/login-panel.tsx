"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function LoginPanel() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="flex min-h-[540px] flex-col justify-center border-t border-white/[0.06] bg-[#090a0e] px-6 py-12 sm:px-12 lg:min-h-screen lg:border-t-0 lg:border-l">
      <div className="mx-auto w-full max-w-[380px]">
        {/* Top Lock Icon */}
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
          <Lock size={20} />
        </div>

        {/* Heading */}
        <h2 className="mt-5 text-center text-3xl font-bold tracking-tight text-white">
          Sign In
        </h2>
        <p className="mt-2 text-center text-sm text-zinc-400">
          Enter your credentials to access the admin panel
        </p>

        {/* Login Form */}
        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/dashboard");
          }}
        >
          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase"
            >
              <Mail size={12} className="text-zinc-500" />
              EMAIL ADDRESS
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="admin@shopflow.com"
              className="h-12 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-4 text-sm text-white transition placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:ring-1 focus:ring-[#3b82f6]/40 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase"
            >
              <KeyRound size={12} className="text-zinc-500" />
              PASSWORD
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="h-12 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-4 pr-11 text-sm text-white transition placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:ring-1 focus:ring-[#3b82f6]/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 text-zinc-400 transition hover:text-zinc-200"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-sm font-semibold text-white shadow-[0_8px_28px_rgba(37,99,235,0.42)] transition hover:brightness-110 active:scale-[0.99]"
          >
            Sign In
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Divider */}
        <div className="mt-7 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/[0.08]" />
          <span className="text-[10px] font-semibold tracking-[0.22em] text-zinc-500 uppercase">
            SECURE ACCESS
          </span>
          <div className="h-px flex-1 bg-white/[0.08]" />
        </div>

        {/* Security Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-white/[0.06] bg-[#101217] p-3.5">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#3b82f6] text-[10px] font-bold text-white"
          >
            i
          </span>
          <p className="text-xs leading-relaxed text-zinc-400">
            <strong className="font-semibold text-zinc-200">
              Authorized access only.
            </strong>{" "}
            All login attempts are monitored and logged for security purposes.
          </p>
        </div>
      </div>
    </section>
  );
}
