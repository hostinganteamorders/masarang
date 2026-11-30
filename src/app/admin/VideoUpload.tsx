"use client";

import { useRef, useState } from "react";
import { prepareVideoUploadAction } from "./video-actions";

const MAX_BYTES = 50 * 1024 * 1024;

function send(url: string, file: File, onProgress: (pct: number) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Unggahan ditolak (kode ${xhr.status}).`)));
    xhr.onerror = () => reject(new Error("Koneksi terputus saat mengunggah. Coba lagi."));
    // Sama seperti klien resmi Supabase: berkas dikirim sebagai form dengan kunci kosong.
    const form = new FormData();
    form.append("cacheControl", "31536000");
    form.append("", file);
    xhr.send(form);
  });
}

/** Tombol unggah video (.mp4/.webm, maks. 50 MB) langsung dari browser ke Supabase. Hasilnya: alamat publik video. */
export function VideoUpload({ label, onDone }: { label: string; onDone: (url: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [pct, setPct] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const busy = pct !== null;

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setErr("");
    if (!/^video\/(mp4|webm)$/.test(file.type)) return setErr("Pilih video berformat .mp4 atau .webm.");
    if (file.size > MAX_BYTES) return setErr(`Video ${(file.size / 1048576).toFixed(0)} MB, maksimal 50 MB. Kompres dulu ke 720p.`);
    setPct(0);
    try {
      const r = await prepareVideoUploadAction(file.name, file.size, file.type);
      if ("error" in r) throw new Error(r.error);
      await send(r.uploadUrl, file, setPct);
      onDone(r.publicUrl);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setPct(null);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <span className="row" style={{ alignItems: "center", gap: "0.5rem" }}>
      <input ref={input} type="file" accept="video/mp4,video/webm" hidden aria-label={`${label}: pilih video`} onChange={(e) => void pick(e.target.files?.[0])} />
      <button type="button" className="btn small" disabled={busy} onClick={() => input.current?.click()}>
        {busy ? `Mengunggah… ${pct}%` : "Unggah video"}
      </button>
      {err && (
        <span className="note bad small" role="status" style={{ margin: 0 }}>
          {err}
        </span>
      )}
    </span>
  );
}
