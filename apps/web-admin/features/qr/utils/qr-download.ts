import QRCode from "qrcode";

function sanitizeFilename(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9-_]+/g, "-").replace(/^-|-$/g, "");
}

export async function downloadQRAsPng(
  url: string,
  fileLabel: string
): Promise<void> {
  const dataUrl = await QRCode.toDataURL(url, {
    width: 512,
    margin: 2,
    color: { dark: "#090b10", light: "#ffffff" },
  });

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `${sanitizeFilename(fileLabel) || "shopflow-qr"}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadQRAsSvg(
  url: string,
  fileLabel: string
): Promise<void> {
  const svgString = await QRCode.toString(url, {
    type: "svg",
    width: 512,
    margin: 2,
    color: { dark: "#090b10", light: "#ffffff" },
  });

  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = `${sanitizeFilename(fileLabel) || "shopflow-qr"}.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
}
