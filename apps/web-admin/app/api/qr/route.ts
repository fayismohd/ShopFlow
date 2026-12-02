import { NextRequest, NextResponse } from "next/server";
import {
  createQRCodeForTenant,
  getQRDashboardForTenant,
  QRStoreError,
  type TenantAuthContext,
} from "@/features/qr/server/qr-store";
import type { CreateQRPayload, TenantRole } from "@/features/qr/types/qr.types";

function extractAuth(req: NextRequest): TenantAuthContext {
  const restaurantId = req.headers.get("x-restaurant-id") ?? "";
  const rawRole = req.headers.get("x-user-role");
  const assignedBranchId = req.headers.get("x-branch-id") ?? undefined;

  if (!restaurantId) {
    throw new QRStoreError("Missing tenant restaurant context.", 401);
  }
  if (rawRole !== "owner" && rawRole !== "manager") {
    throw new QRStoreError("Unauthorized user role.", 403);
  }

  return {
    restaurantId,
    role: rawRole as TenantRole,
    assignedBranchId,
  };
}

export async function GET(req: NextRequest) {
  try {
    const auth = extractAuth(req);
    const data = getQRDashboardForTenant(auth);
    return NextResponse.json(data);
  } catch (err) {
    if (err instanceof QRStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Failed to load QR codes." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = extractAuth(req);
    const body = (await req.json()) as CreateQRPayload;
    const created = createQRCodeForTenant(auth, body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    if (err instanceof QRStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Failed to create QR code." }, { status: 500 });
  }
}
