import { NextRequest, NextResponse } from "next/server";
import {
  deleteQRCodeForTenant,
  QRStoreError,
  updateQRCodeForTenant,
  type TenantAuthContext,
} from "@/features/qr/server/qr-store";
import type { TenantRole, UpdateQRPayload } from "@/features/qr/types/qr.types";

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

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = extractAuth(req);
    const { id } = await context.params;
    const body = (await req.json()) as UpdateQRPayload;
    const updated = updateQRCodeForTenant(auth, id, body);
    return NextResponse.json(updated);
  } catch (err) {
    if (err instanceof QRStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Failed to update QR code." }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = extractAuth(req);
    const { id } = await context.params;
    deleteQRCodeForTenant(auth, id);
    return NextResponse.json({ deleted: true });
  } catch (err) {
    if (err instanceof QRStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Failed to delete QR code." }, { status: 500 });
  }
}
