"use server";

import { requireUser } from "@/cms/auth";
import { signVideoUpload } from "@/cms/store";

/** Batas paket gratis Supabase: 50 MB per berkas. */
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

/** Siapkan alamat unggah video langsung ke Supabase. Hanya untuk admin yang sudah masuk. */
export async function prepareVideoUploadAction(
  fileName: string,
  size: number,
  type: string,
): Promise<{ uploadUrl: string; publicUrl: string } | { error: string }> {
  await requireUser();
  const ext = type === "video/mp4" ? "mp4" : type === "video/webm" ? "webm" : null;
  if (!ext) return { error: "Video harus berformat .mp4 atau .webm." };
  if (!Number.isFinite(size) || size <= 0) return { error: "Berkas kosong." };
  if (size > MAX_VIDEO_BYTES) return { error: `Video ${(size / 1048576).toFixed(0)} MB, maksimal 50 MB. Kompres dulu ke 720p.` };
  try {
    return await signVideoUpload(String(fileName).slice(0, 120), ext);
  } catch (e) {
    return { error: (e as Error).message };
  }
}
