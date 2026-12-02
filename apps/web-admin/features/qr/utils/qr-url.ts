export function buildCustomerQRUrl(restaurantSlug: string, qrToken: string): string {
  const base =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_ORDER_BASE_URL ?? "https://order.shopflow.com";
  return `${base}/r/${encodeURIComponent(restaurantSlug)}/table/${encodeURIComponent(qrToken)}`;
}
