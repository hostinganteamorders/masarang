import { readDoc, remote } from "@/cms/store";

/**
 * Dipanggil sekali sehari oleh Vercel Cron (lihat vercel.json). Satu bacaan kecil ke Supabase menjaga proyek gratis
 * agar tidak dijeda karena tidak aktif seminggu. Tidak mengembalikan data apa pun.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  if (!remote) return Response.json({ ok: true, storage: "local" });
  try {
    await readDoc("log", []);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
