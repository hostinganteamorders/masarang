import type { NextConfig } from "next";
import { oldPaths } from "./src/data/redirects";

const nextConfig: NextConfig = {
  // Situs ini dirender statis per bahasa (/en dan /id), jadi tidak memakai Cache Components.
  poweredByHeader: false,
  reactStrictMode: true,
  // Foto dioptimalkan ke AVIF (lebih kecil) dengan WebP sebagai cadangan.
  images: {
    formats: ["image/avif", "image/webp"],
    // Foto yang diunggah lewat admin disimpan di Supabase Storage (Vercel Blob dari versi lama tetap dikenali).
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/cms/**" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  // Unggahan foto dari admin dikecilkan di browser (di bawah 2 MB), tetapi beri ruang untuk PDF laporan.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
  // Alamat lama dialihkan permanen ke alamat baru (daftarnya di src/data/redirects.ts).
  // Pengalihan www <-> tanpa www sengaja TIDAK diatur di sini: atur di Vercel (Settings > Domains) agar tidak saling bertabrakan.
  async redirects() {
    const rules: Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>> = [];

    for (const [from, to] of oldPaths) {
      // Alamat dengan awalan bahasa (/en/team) dan tanpa awalan (/about-us).
      rules.push({ source: `/:locale(en|id)${from}`, destination: `/:locale${to === "/" ? "" : to}`, permanent: true });
      if (from !== "/") rules.push({ source: from, destination: to, permanent: true });
    }
    return rules;
  },
};

export default nextConfig;
