"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QRCodePreviewProps {
  value: string;
  size?: number;
  className?: string;
}

export default function QRCodePreview({
  value,
  size = 160,
  className = "",
}: QRCodePreviewProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(value, {
      width: Math.max(size * 2, 256),
      margin: 1,
      color: { dark: "#090b10", light: "#ffffff" },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl(null);
      });

    return () => {
      active = false;
    };
  }, [value, size]);

  if (!dataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`animate-pulse rounded-lg bg-white/10 ${className}`}
        aria-label="Generating QR preview"
      />
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`overflow-hidden rounded-lg bg-white p-1.5 shadow-sm ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dataUrl}
        alt="QR Code"
        width={size}
        height={size}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
