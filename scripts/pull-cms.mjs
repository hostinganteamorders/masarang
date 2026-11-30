// Dijalankan otomatis sebelum `next build` (prebuild). Mengambil isi yang DITERBITKAN di admin dari Supabase dan
// menulisnya ke src/cms/overrides.json, sehingga build membawa perubahan staf. Tanpa Supabase (komputer sendiri),
// berkas yang ada dibiarkan.
import { mkdir, writeFile } from "node:fs/promises";

const base = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
const target = new URL("../src/cms/overrides.json", import.meta.url);

if (!base || !key) {
  console.log("[cms] Supabase tidak diatur: memakai src/cms/overrides.json apa adanya.");
  process.exit(0);
}

try {
  const res = await fetch(`${base}/rest/v1/cms_docs?name=eq.published&select=value`, {
    headers: key.startsWith("eyJ") ? { apikey: key, Authorization: `Bearer ${key}` } : { apikey: key },
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body?.message ?? `HTTP ${res.status}`);
  const data = Array.isArray(body) && body.length ? body[0].value : {};
  const out = { text: {}, values: {}, photos: {}, lists: {}, ...data };
  await mkdir(new URL("./", target), { recursive: true });
  await writeFile(target, JSON.stringify(out, null, 2) + "\n");
  const n = Object.values(out).reduce((a, o) => a + Object.keys(o).length, 0);
  console.log(`[cms] ${n} perubahan dari admin dimuat ke overrides.json.`);
} catch (e) {
  // Gagal membangun lebih baik daripada menerbitkan situs tanpa perubahan staf.
  console.error(`[cms] Gagal mengambil isi admin: ${e.message}`);
  process.exit(1);
}
