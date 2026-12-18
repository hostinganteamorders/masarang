import { cmsText } from "@/cms/apply";
import type { Locale } from "@/lib/i18n";

const en = {
  meta: {
    title: "Quarterly Reports",
    description:
      "Quarterly Reports from Masarang Foundation's work in restoration, conservation and education in North Sulawesi.",
  },
  hero: {
    title: "Quarterly Reports",
    lede: "Each quarter's results are collected in the Quarterly Report, with the full report available to download.",
  },
  reports: { title: "Quarterly Reports", lede: "The newest report comes first.", earlier: "Earlier reports" },
  notes: { title: "Field updates", lede: "Short notes from the sites, with the evidence behind each one." },
  list: "Field updates",
  filterLabel: "Filter by site",
  all: "All",
  mailSubject: "Evidence request: {title}",
  count: "{n} entries",
  empty: "No entries for this site yet.",
};

const id: typeof en = {
  meta: {
    title: "Laporan Triwulan",
    description:
      "Quarterly Report dari kerja Yayasan Masarang di bidang restorasi, konservasi, dan edukasi di Sulawesi Utara.",
  },
  hero: {
    title: "Quarterly Report",
    lede: "Hasil tiap triwulan dihimpun dalam Quarterly Report, dan laporan lengkapnya dapat diunduh.",
  },
  reports: { title: "Quarterly Report", lede: "Laporan terbaru ada di urutan pertama.", earlier: "Laporan sebelumnya" },
  notes: { title: "Kabar lapangan", lede: "Catatan singkat dari lokasi, lengkap dengan bukti pendukungnya." },
  list: "Kabar lapangan",
  filterLabel: "Saring menurut lokasi",
  all: "Semua",
  mailSubject: "Permintaan bukti: {title}",
  count: "{n} catatan",
  empty: "Belum ada catatan untuk lokasi ini.",
};

export const updatesCopy: Record<Locale, typeof en> = cmsText("updates", { en, id });
