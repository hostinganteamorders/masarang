import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";

/**
 * Penyimpanan admin. Di Vercel: Supabase (tabel `cms_docs` untuk dokumen JSON, Storage bucket `cms` untuk berkas),
 * dipanggil lewat REST dengan kunci service role (hanya di server, tidak pernah ke peramban).
 * Tanpa itu (komputer sendiri): berkas di folder `.cms-data/` dan foto di `public/uploads/`.
 * Dokumen: "draft" (yang sedang diedit), "published" (yang dipakai build), "users", "log", "owner".
 * Tabel dan bucket dibuat sekali lewat `supabase/setup.sql`.
 */
const SUPABASE_URL = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
const BUCKET = "cms";
const MEDIA_BUCKET = "media";

export const remote = Boolean(SUPABASE_URL && SERVICE_KEY);
/** Berkas (foto/PDF) disimpan di Supabase Storage bersama dokumen, jadi siap bila `remote`. */
export const blobReady = remote;
/** Di Vercel penyimpanan harus dipasang; berkas lokal tidak bisa ditulis di sana. */
export const misconfigured = Boolean(process.env.VERCEL) && !remote;

const DIR = path.join(process.cwd(), ".cms-data");

// Kunci lama (service_role) berbentuk JWT "eyJ..." dan dikirim juga sebagai Bearer. Kunci baru ("sb_secret_...") bukan JWT:
// cukup dikirim lewat header apikey.
const authHeaders = (): Record<string, string> =>
  SERVICE_KEY.startsWith("eyJ") ? { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` } : { apikey: SERVICE_KEY };

async function rest<T>(pathAndQuery: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${pathAndQuery}`, {
    ...init,
    headers: { ...authHeaders(), "Content-Type": "application/json", ...(init.headers as Record<string, string>) },
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) {
    let msg = text;
    try {
      msg = (JSON.parse(text) as { message?: string }).message ?? text;
    } catch {}
    throw new Error(`Supabase: ${msg || res.status}`);
  }
  return (text ? JSON.parse(text) : null) as T;
}

export async function readDoc<T>(name: string, fallback: T): Promise<T> {
  if (misconfigured) return fallback;
  if (remote) {
    const rows = await rest<{ value: T }[]>(`cms_docs?name=eq.${encodeURIComponent(name)}&select=value`);
    return rows.length ? rows[0].value : fallback;
  }
  try {
    return JSON.parse(await readFile(path.join(DIR, `${name}.json`), "utf8")) as T;
  } catch {
    return fallback;
  }
}

export async function writeDoc(name: string, value: unknown): Promise<void> {
  if (misconfigured) throw new Error("Penyimpanan belum dipasang di Vercel (lihat panduan admin di README).");
  if (remote) {
    await rest("cms_docs?on_conflict=name", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ name, value, updated_at: new Date().toISOString() }),
    });
    return;
  }
  const text = JSON.stringify(value);
  await mkdir(DIR, { recursive: true });
  const file = path.join(DIR, `${name}.json`);
  await writeFile(`${file}.tmp`, text);
  await rename(`${file}.tmp`, file);
}

/** Penghitung dengan masa berlaku, untuk membatasi percobaan masuk. */
const memory = new Map<string, { n: number; until: number }>();
export async function bump(key: string, windowSeconds: number): Promise<number> {
  if (remote) {
    return rest<number>("rpc/cms_bump", { method: "POST", body: JSON.stringify({ k: key, win: windowSeconds }) });
  }
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.until < now) {
    memory.set(key, { n: 1, until: now + windowSeconds * 1000 });
    return 1;
  }
  entry.n += 1;
  return entry.n;
}
export async function clearBump(key: string) {
  if (remote) await rest(`cms_counters?key=eq.${encodeURIComponent(key)}`, { method: "DELETE" });
  else memory.delete(key);
}

/** Simpan berkas (foto atau PDF) dan kembalikan alamat publiknya. */
export async function putFile(name: string, data: Buffer, contentType: string): Promise<string> {
  const safe = name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "berkas";
  if (remote) {
    const objectPath = `${randomBytes(6).toString("hex")}-${safe}`;
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${objectPath}`, {
      method: "POST",
      headers: { ...authHeaders(), "Content-Type": contentType, "x-upsert": "false" },
      body: new Uint8Array(data),
      cache: "no-store",
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Supabase Storage: ${body || res.status} (bucket "${BUCKET}" sudah dibuat lewat supabase/setup.sql?)`);
    }
    return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${objectPath}`;
  }
  if (process.env.VERCEL) throw new Error("Supabase belum dipasang (lihat panduan admin di README).");
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const unique = `${Date.now().toString(36)}-${safe}`;
  await writeFile(path.join(dir, unique), data);
  return `/uploads/${unique}`;
}

/**
 * Video terlalu besar untuk dikirim lewat server Vercel (batas sekitar 4 MB), jadi browser mengunggah langsung ke
 * Supabase Storage lewat alamat bertanda tangan sekali pakai. Server hanya membuat alamat itu setelah admin masuk.
 */
export async function signVideoUpload(fileName: string, ext: "mp4" | "webm"): Promise<{ uploadUrl: string; publicUrl: string }> {
  if (!remote) throw new Error("Unggah video memerlukan Supabase (tidak tersedia di mode lokal). Tempel alamat video saja.");
  const base = fileName.toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "video";
  const objectPath = `${randomBytes(6).toString("hex")}-${base}.${ext}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/upload/sign/${MEDIA_BUCKET}/${objectPath}`, {
    method: "POST",
    headers: { ...authHeaders(), "Content-Type": "application/json", "x-upsert": "false" },
    body: "{}",
    cache: "no-store",
  });
  const body = (await res.json().catch(() => ({}))) as { url?: string; message?: string };
  if (!res.ok || !body.url) {
    throw new Error(`Supabase Storage: ${body.message ?? res.status} (bucket "${MEDIA_BUCKET}" sudah dibuat? Jalankan bagian video di supabase/setup.sql.)`);
  }
  const uploadUrl = body.url.startsWith("http") ? body.url : `${SUPABASE_URL}/storage/v1${body.url}`;
  return { uploadUrl, publicUrl: `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${objectPath}` };
}
