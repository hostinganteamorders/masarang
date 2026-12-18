import { cmsList } from "@/cms/apply";
import type { L10n } from "@/lib/i18n";

export type UpdateSite = "temboan" | "tasikoki";

export type FieldUpdate = {
  id: string;
  /** yyyy-mm */
  date: string;
  site: UpdateSite;
  title: L10n;
  body: L10n;
  /** Bukti pendukung; pengunjung dapat memintanya. */
  evidence: L10n;
  /** true = entri contoh yang harus diganti. */
  ph?: boolean;
};

/** Terbaru lebih dulu. */
export const updates: FieldUpdate[] = cmsList<FieldUpdate>("updates", [
  {
    id: "turtle-baseline",
    date: "2026-09",
    site: "tasikoki",
    title: {
      en: "Sea turtle baseline survey at Desa Tulap",
      id: "Survei awal penyu di Desa Tulap",
    },
    body: {
      en: "First survey of nesting beaches, households and current egg collection in Kecamatan Kombi. Results will set the targets for the school program and the livelihood pilot.",
      id: "Survei pertama terhadap pantai peneluran, rumah tangga, dan pengambilan telur yang masih berlangsung di Kecamatan Kombi. Hasilnya akan menentukan target program sekolah dan pilot mata pencaharian.",
    },
    evidence: {
      en: "Survey report (in preparation)",
      id: "Laporan survei (sedang disusun)",
    },
  },
  {
    id: "release-example",
    date: "2026-03",
    site: "tasikoki",
    ph: true,
    title: {
      en: "[Example] Release of rehabilitated animals",
      id: "[Contoh] Pelepasliaran satwa hasil rehabilitasi",
    },
    body: {
      en: "Placeholder entry. Describe the species, number of animals, release site and the agency (BKSDA) that approved it.",
      id: "Catatan contoh. Jelaskan spesies, jumlah satwa, lokasi pelepasliaran, dan lembaga (BKSDA) yang menyetujuinya.",
    },
    evidence: {
      en: "BKSDA release record, photos",
      id: "Berita acara BKSDA, foto",
    },
  },
]);
