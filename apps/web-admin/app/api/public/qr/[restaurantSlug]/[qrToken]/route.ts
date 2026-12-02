import { NextRequest, NextResponse } from "next/server";
import {
  placePublicOrder,
  QRStoreError,
  resolvePublicQRSession,
} from "@/features/qr/server/qr-store";
import type { CustomerOrderItemInput } from "@/features/qr/types/qr.types";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ restaurantSlug: string; qrToken: string }> }
) {
  try {
    const { restaurantSlug, qrToken } = await context.params;
    const session = resolvePublicQRSession(restaurantSlug, qrToken, true);
    return NextResponse.json(session);
  } catch (err) {
    if (err instanceof QRStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Failed to verify QR code." }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ restaurantSlug: string; qrToken: string }> }
) {
  try {
    const { restaurantSlug, qrToken } = await context.params;
    const body = (await req.json()) as { items: CustomerOrderItemInput[] };
    const confirmation = placePublicOrder(restaurantSlug, qrToken, body.items);
    return NextResponse.json(confirmation, { status: 201 });
  } catch (err) {
    if (err instanceof QRStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Failed to place order." }, { status: 500 });
  }
}
