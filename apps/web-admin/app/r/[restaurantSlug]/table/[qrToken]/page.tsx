import { Suspense } from "react";
import CustomerOrderingPage from "@/features/qr/component/CustomerOrderingPage";

async function CustomerOrderLoader({
  params,
}: {
  params: Promise<{ restaurantSlug: string; qrToken: string }>;
}) {
  const { restaurantSlug, qrToken } = await params;
  return (
    <CustomerOrderingPage
      restaurantSlug={restaurantSlug}
      qrToken={qrToken}
    />
  );
}

export default function Page({
  params,
}: {
  params: Promise<{ restaurantSlug: string; qrToken: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#06070b] p-6 text-white">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
        </main>
      }
    >
      <CustomerOrderLoader params={params} />
    </Suspense>
  );
}
