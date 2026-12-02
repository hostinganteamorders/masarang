import "server-only";
import { defaults } from "./apply";
import "@/content/about";
import "@/content/adopt";
import "@/content/adoptplan";
import "@/content/common";
import "@/content/hillside";
import "@/content/home";
import "@/content/drone";
import "@/content/involved";
import "@/content/mail";
import "@/content/merch";
import "@/content/programs";
import "@/content/siteviews";
import "@/content/sites";
import "@/content/support";
import "@/content/team";
import "@/content/transparency";
import "@/content/updates";

/** Berkas teks yang bisa diedit di admin, dengan nama yang dikenal staf dan halaman situs yang memakainya. */
export const TEXT_SCOPES = [
  { id: "home", label: "Beranda", page: "", pages: [""] as string[] },
  { id: "about", label: "Tentang Kami (pendiri, kisah, visi dan pendekatan, lokasi, mitra)", page: "/about", pages: ["/about", "/about/founder", "/about/story", "/about/vision", "/about/sites", "/about/partners"] as string[] },
  { id: "programs", label: "Program (ringkasan, Restorasi, Konservasi, Edukasi)", page: "/programs", pages: ["/programs", "/programs/restoration", "/programs/conservation", "/programs/education"] as string[] },
  { id: "sites", label: "Lokasi: Temboan dan Tasikoki", page: "/programs/restoration", pages: ["/programs/restoration", "/programs/conservation", "/about/sites", "/programs"] as string[] },
  { id: "hillside", label: "Slider lereng pulih", page: "/programs/restoration", pages: ["/programs/restoration"] as string[] },
  { id: "siteviews", label: "Satelit dan 360° (halaman Restorasi)", page: "/programs/restoration", pages: ["/programs/restoration"] as string[] },
  { id: "adopt", label: "Adopsi satwa", page: "/programs/conservation/adopt", pages: ["/programs/conservation/adopt", "/programs/conservation"] as string[] },
  { id: "adoptplan", label: "Halaman Adopsi Satwa: Sahabat Satwa Tasikoki (paket dan harga)", page: "/get-involved/adopt", pages: ["/get-involved/adopt"] as string[] },
  { id: "updates", label: "Updates dan Quarterly Report", page: "/updates", pages: ["/updates"] as string[] },
  { id: "involved", label: "Terlibat (Get involved, mitra, relawan)", page: "/get-involved", pages: ["/get-involved", "/get-involved/partner", "/get-involved/volunteer"] as string[] },
  { id: "support", label: "Dukung kami (donasi)", page: "/support", pages: ["/support", "/support/merchandise"] as string[] },
  { id: "drone", label: "Video drone (halaman Restorasi)", page: "/programs/restoration", pages: ["/programs/restoration"] as string[] },
  { id: "mail", label: "Pesan email siap pakai (tombol Hubungi, Relawan, Mitra, Donasi, Adopsi, Kunjungan)", page: "/get-involved", pages: [] as string[] },
  { id: "merch", label: "Merchandise (halaman Dukung kami)", page: "/support/merchandise", pages: ["/support/merchandise"] as string[] },
  { id: "transparency", label: "Transparansi", page: "/transparency", pages: ["/transparency"] as string[] },
  { id: "team", label: "Halaman tim lengkap", page: "/about/team", pages: ["/about/team"] as string[] },
  { id: "common", label: "Menu, footer, tombol, dan teks umum", page: "", pages: ["", "/about", "/programs"] as string[] },
] as const;

export type ScopeId = (typeof TEXT_SCOPES)[number]["id"];
export const scopeById = (id: string) => TEXT_SCOPES.find((s) => s.id === id);

/** Isi bawaan satu berkas teks ({ en, id }), sebelum perubahan admin. */
export function defaultsFor(id: string): Record<"en" | "id", unknown> | undefined {
  return defaults.text.get(id) as Record<"en" | "id", unknown> | undefined;
}
