import { cmsList } from "@/cms/apply";
import type { L10n } from "@/lib/i18n";

/* ---------------- Dokumen ---------------- */

export type DocStatus = "request" | "preparing";
export type DocType = "legal" | "report" | "finance" | "procedure" | "method";

export type PublicDocument = {
  id: string;
  title: L10n;
  type: DocType;
  year: number | null;
  status: DocStatus;
};

export const documents: PublicDocument[] = cmsList<PublicDocument>("documents", [
  {
    id: "deed",
    title: { en: "Deed of establishment", id: "Akta pendirian yayasan" },
    type: "legal",
    year: null,
    status: "request",
  },
  {
    id: "sk",
    title: {
      en: "Ministry of Law approval (SK Kemenkumham)",
      id: "SK pengesahan Kemenkumham",
    },
    type: "legal",
    year: null,
    status: "request",
  },
  {
    id: "annual-2025",
    title: { en: "Annual report 2025", id: "Laporan tahunan 2025" },
    type: "report",
    year: 2025,
    status: "preparing",
  },
  {
    id: "audit-2025",
    title: {
      en: "Audited financial statements 2025",
      id: "Laporan keuangan teraudit 2025",
    },
    type: "finance",
    year: 2025,
    status: "preparing",
  },
  {
    id: "sop",
    title: { en: "Temboan coconut harvesting SOP", id: "SOP panen kelapa Temboan" },
    type: "procedure",
    year: 2026,
    status: "request",
  },
  {
    id: "protocol",
    title: {
      en: "Restoration monitoring protocol",
      id: "Protokol pemantauan restorasi",
    },
    type: "method",
    year: 2026,
    status: "preparing",
  },
]);

/* ---------------- Tata kelola ---------------- */

/** Kelompok organ yayasan, dipakai di halaman Tentang: Pembina, Pengawas, Pengurus, Deputi. */
export type GovernanceBody = "supervisors" | "oversight" | "board" | "deputy";

export type GovernanceRole = {
  id: string;
  body: GovernanceBody;
  role: L10n;
  name: L10n;
  /** true = nama masih contoh. */
  ph?: boolean;
};

const NAME_PH: L10n = { en: "[Name]", id: "[Nama]" };

export const governance: GovernanceRole[] = cmsList<GovernanceRole>("governance", [
  { id: "supervisors", body: "supervisors", role: { en: "Supervisors", id: "Pembina" }, name: NAME_PH, ph: true },
  {
    id: "chair",
    body: "board",
    role: { en: "Chair, Executive Board", id: "Ketua Pengurus" },
    name: { en: "Aulia Reinozha Akbar", id: "Aulia Reinozha Akbar" },
  },
  { id: "treasurer", body: "board", role: { en: "Treasurer", id: "Bendahara" }, name: NAME_PH, ph: true },
  { id: "oversight", body: "oversight", role: { en: "Oversight Board", id: "Pengawas" }, name: NAME_PH, ph: true },
  { id: "deputy", body: "deputy", role: { en: "Deputy", id: "Deputi" }, name: NAME_PH, ph: true },
]);

export const principles: { id: string; title: L10n; body: L10n }[] = [
  {
    id: "full-cost",
    title: { en: "Full-cost pricing", id: "Biaya penuh" },
    body: {
      en: "Every program budget includes its share of overhead, so donors see the real cost of the work.",
      id: "Setiap anggaran program mencakup porsi biaya operasional, sehingga donatur melihat biaya nyata pekerjaan.",
    },
  },
  {
    id: "surplus",
    title: { en: "Surplus stays in the work", id: "Surplus kembali ke program" },
    body: {
      en: "Income from coconut, clove and palm sugar is reinvested in restoration and animal care. Nothing is paid out to owners.",
      id: "Pendapatan dari kelapa, cengkih, dan gula aren diinvestasikan kembali ke restorasi dan perawatan satwa. Tidak ada pembagian keuntungan kepada pemilik.",
    },
  },
  {
    id: "published",
    title: { en: "Published, then audited", id: "Dipublikasikan, lalu diaudit" },
    body: {
      en: "Quarterly figures appear here first. The audited annual accounts replace them once signed.",
      id: "Angka triwulanan tampil di sini lebih dulu. Laporan tahunan yang telah diaudit menggantikannya setelah ditandatangani.",
    },
  },
];

/* ---------------- Mitra ---------------- */

/** `url` kosong = alamat web mitra belum diisi (tautan baru muncul setelah diisi). */
export type PartnerKind = "network" | "partner" | "government" | "research" | "funder" | "corporate" | "community";

export type Partner = { id: string; name: string; /** Jenis institusi. */ kind: PartnerKind; role: L10n; url?: string; /** Berkas logo, mis. /partners/trees-for-all.svg. Kosong = kotak kosong berlabel nama mitra. */ logo?: string };

export const partners: Partner[] = cmsList<Partner>("partners", [
  {
    id: "masarang-eu",
    logo: "/partners/masarang-eu.png",
    kind: "network",
    name: "Masarang International",
    url: "https://masarang.eu/",
    role: { en: "Masarang network, international", id: "Jaringan Masarang, internasional" },
  },
  {
    id: "the-most-sustainable",
    logo: "/partners/the-most-sustainable.png",
    kind: "network",
    name: "The Most Sustainable (PT Gunung Hijau Masarang)",
    url: "https://www.themostsustainable.com",
    role: { en: "Sustainable palm sugar and farmer partnership", id: "Gula aren berkelanjutan dan kemitraan petani" },
  },
  {
    id: "trees-for-all",
    logo: "/partners/trees-for-all.png",
    kind: "partner",
    name: "Trees For All",
    url: "https://www.treesforall.nl",
    role: { en: "Restoration funding, Netherlands", id: "Pendanaan restorasi, Belanda" },
  },
  {
    id: "aquazoo",
    logo: "/partners/aquazoo.png",
    kind: "partner",
    name: "Aquazoo Löbbecke Museum Düsseldorf",
    url: "https://aquazoo-duesseldorf.de/",
    role: { en: "Museum and zoo, Germany", id: "Museum dan kebun binatang, Jerman" },
  },
  {
    id: "world-parrot-trust",
    logo: "/partners/world-parrot-trust.png",
    kind: "partner",
    name: "World Parrot Trust",
    url: "https://www.parrots.org",
    role: { en: "Parrot conservation and release partner", id: "Mitra konservasi dan pelepasliaran burung paruh bengkok" },
  },
  {
    id: "pge",
    logo: "/partners/pge.png",
    kind: "partner",
    name: "PT Pertamina Geothermal Energy Tbk, Area Lahendong",
    url: "https://www.pge.pertamina.com",
    role: { en: "Geothermal palm sugar processing", id: "Pengolahan gula aren panas bumi" },
  },
  {
    id: "pertamina-patra-niaga",
    logo: "/partners/pertamina-patra-niaga.png",
    kind: "partner",
    name: "PT Pertamina Patra Niaga Regional Sulawesi, Integrated Terminal Bitung",
    role: { en: "Corporate partner", id: "Mitra perusahaan" },
  },
  {
    id: "itm",
    logo: "/partners/itm.png",
    kind: "partner",
    name: "Institut Teknologi Minaesa (ITM)",
    url: "https://itmtomohon.ac.id/",
    role: { en: "Education partner", id: "Mitra pendidikan" },
  },
]);

/* ---------------- Dukungan ---------------- */

export type GivingOption = {
  id: string;
  /** Rupiah */
  amount: number;
  ph: boolean;
  title: L10n;
  body: L10n;
};

export const giving: GivingOption[] = cmsList<GivingOption>("giving", [
  {
    id: "hectare",
    amount: 15_000_000,
    ph: true,
    title: { en: "Restore a hectare", id: "Pulihkan satu hektare" },
    body: {
      en: "Planting, maintenance and 12-month survival monitoring of one hectare at Temboan.",
      id: "Penanaman, perawatan, dan pemantauan daya hidup 12 bulan untuk satu hektare di Temboan.",
    },
  },
  {
    id: "animal",
    amount: 1_500_000,
    ph: true,
    title: { en: "Care for a rescued animal", id: "Rawat satu satwa sitaan" },
    body: {
      en: "Food, veterinary care and keeper time for one animal at Tasikoki for a month.",
      id: "Pakan, perawatan dokter hewan, dan waktu perawat untuk satu satwa di Tasikoki selama sebulan.",
    },
  },
]);

/** Adopsi satwa mulai dari (Rp per bulan): paket Rimba reptil, Rp950.000 untuk 12 bulan. */
export const sponsorFrom = { v: 400_000, ph: false };
