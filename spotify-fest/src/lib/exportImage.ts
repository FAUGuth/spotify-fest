import { toBlob } from "html-to-image";

async function renderPoster(node: HTMLElement): Promise<Blob> {
  const blob = await toBlob(node, {
    pixelRatio: 2,
    cacheBust: true,
  });
  if (!blob) throw new Error("Failed to render poster image");
  return blob;
}

export async function downloadPoster(
  node: HTMLElement,
  filename: string,
): Promise<void> {
  const blob = await renderPoster(node);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function canSharePoster(): boolean {
  return (
    typeof navigator.canShare === "function" &&
    navigator.canShare({
      files: [new File([], "poster.png", { type: "image/png" })],
    })
  );
}

export async function sharePoster(
  node: HTMLElement,
  filename: string,
  title: string,
): Promise<void> {
  const blob = await renderPoster(node);
  const file = new File([blob], filename, { type: "image/png" });
  await navigator.share({ files: [file], title });
}
