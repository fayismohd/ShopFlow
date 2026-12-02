import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#e9e9ed] p-6">
      <section className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-xl">
        <h1 className="text-xl font-semibold text-slate-900">
          Password reset
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Password resets are handled by your ShopFlow administrator. Contact
          them for help restoring access to your account.
        </p>
        <Link
          href="/auth/login"
          className="mt-6 inline-flex rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Return to sign in
        </Link>
      </section>
    </main>
  );
}