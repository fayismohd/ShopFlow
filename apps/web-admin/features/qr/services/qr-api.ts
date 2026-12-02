import type {
  CreateQRPayload,
  CustomerOrderConfirmation,
  CustomerOrderItemInput,
  PublicQRSession,
  QRCodeRecord,
  QRDashboardResponse,
  TenantRole,
  UpdateQRPayload,
} from "../types/qr.types";

export interface TenantSessionHeaders {
  restaurantId: string;
  role: TenantRole;
  branchId?: string;
}

function buildHeaders(session: TenantSessionHeaders): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-restaurant-id": session.restaurantId,
    "x-user-role": session.role,
  };
  if (session.branchId) {
    headers["x-branch-id"] = session.branchId;
  }
  return headers;
}

async function parseResponse<T>(res: Response): Promise<T> {
  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error ?? "Request failed.");
  }
  return data;
}

export async function fetchQRDashboardData(
  session: TenantSessionHeaders
): Promise<QRDashboardResponse> {
  const res = await fetch("/api/qr", {
    method: "GET",
    headers: buildHeaders(session),
    cache: "no-store",
  });
  return parseResponse<QRDashboardResponse>(res);
}

export async function createQRCode(
  session: TenantSessionHeaders,
  payload: CreateQRPayload
): Promise<QRCodeRecord> {
  const res = await fetch("/api/qr", {
    method: "POST",
    headers: buildHeaders(session),
    body: JSON.stringify(payload),
  });
  return parseResponse<QRCodeRecord>(res);
}

export async function updateQRCode(
  session: TenantSessionHeaders,
  qrId: string,
  payload: UpdateQRPayload
): Promise<QRCodeRecord> {
  const res = await fetch(`/api/qr/${encodeURIComponent(qrId)}`, {
    method: "PATCH",
    headers: buildHeaders(session),
    body: JSON.stringify(payload),
  });
  return parseResponse<QRCodeRecord>(res);
}

export async function deleteQRCode(
  session: TenantSessionHeaders,
  qrId: string
): Promise<void> {
  const res = await fetch(`/api/qr/${encodeURIComponent(qrId)}`, {
    method: "DELETE",
    headers: buildHeaders(session),
  });
  await parseResponse<{ deleted: boolean }>(res);
}

export async function fetchPublicQRSession(
  restaurantSlug: string,
  qrToken: string
): Promise<PublicQRSession> {
  const res = await fetch(
    `/api/public/qr/${encodeURIComponent(restaurantSlug)}/${encodeURIComponent(qrToken)}`,
    { cache: "no-store" }
  );
  return parseResponse<PublicQRSession>(res);
}

export async function submitCustomerOrder(
  restaurantSlug: string,
  qrToken: string,
  items: CustomerOrderItemInput[]
): Promise<CustomerOrderConfirmation> {
  const res = await fetch(
    `/api/public/qr/${encodeURIComponent(restaurantSlug)}/${encodeURIComponent(qrToken)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    }
  );
  return parseResponse<CustomerOrderConfirmation>(res);
}
