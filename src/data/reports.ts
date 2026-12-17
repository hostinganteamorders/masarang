import { cmsList } from "@/cms/apply";
import type { L10n } from "@/lib/i18n";

/**
 * Quarterly Report Masarang. Terbaru lebih dulu. `pdf` kosong = dokumen belum diunggah (tombol unduh belum muncul).
 * Entri di bawah adalah penanda tempat sampai dokumen aslinya ada.
 */
export type QuarterlyReport = {
  id: string;
  year: number;
  quarter: 1 | 2 | 3 | 4;
  title: L10n;
  summary: L10n;
  /** Ringkasan per program; tampil saat kartu laporan dibuka. */
  breakdown: Record<"restoration" | "conservation" | "education", L10n>;
  /** Alamat berkas, mis. /reports/quarterly-2026-q3.pdf (taruh di public/reports). */
  pdf?: string;
  /** true = entri contoh. */
  ph?: boolean;
};

export const reports: QuarterlyReport[] = cmsList<QuarterlyReport>("reports", [
  {
    id: "2026-q3",
    year: 2026,
    quarter: 3,
    title: { en: "Quarterly Report Q3 2026", id: "Quarterly Report Triwulan III 2026" },
    summary: {
      en: "Tasikoki began its shift to focus on Sulawesi's endemic wildlife under a renewed five-year agreement with BKSDA, and Project Exodus started moving non-native animals back to their home regions. Temboan worked through the driest quarter of the year.",
      id: "Tasikoki mulai berfokus pada satwa endemik Sulawesi lewat perjanjian kerja sama lima tahun yang diperbarui dengan BKSDA, dan Project Exodus mulai memulangkan satwa non-endemik ke daerah asalnya. Temboan melewati triwulan terkering tahun ini.",
    },
    breakdown: {
      restoration: {
        en: "Dry-season maintenance across about 21 hectares of Trees For All, monitoring of 3.7 hectares at Thryve, and a bird survey with 1,017 observations of 60 species (up from 51 in 2024). Biochar and sugar palm training also took place.",
        id: "Perawatan musim kemarau di sekitar 21 hektare Trees For All, pemantauan 3,7 hektare di Thryve, dan survei burung dengan 1.017 pengamatan dari 60 jenis (naik dari 51 pada 2024). Pelatihan biochar dan aren juga berlangsung.",
      },
      conservation: {
        en: "58 rehabilitated animals were set to return to North Maluku and two East Javan langurs were prepared for a move to Malang. Tasikoki received 35 reptiles confiscated in Bitung and handled 43 ornate lorikeets confiscated in Gorontalo, and the sea turtle programme protected 17 nests with 2,345 eggs.",
        id: "58 satwa hasil rehabilitasi disiapkan pulang ke Maluku Utara dan dua lutung jawa disiapkan pindah ke Malang. Tasikoki menerima 35 reptil sitaan dari Bitung dan menangani 43 kesturi ternate sitaan dari Gorontalo, dan program penyu melindungi 17 sarang berisi 2.345 telur.",
      },
      education: {
        en: "Three Lokawaya events welcomed 867 visitors and 13 local small businesses. A StoryLab storybook project for Sampiri got under way, and the volunteer and internship programme continued at Tasikoki.",
        id: "Tiga acara Lokawaya menyambut 867 pengunjung dan 13 UMKM lokal. Proyek buku cerita StoryLab untuk Sampiri dimulai, dan program relawan serta magang tetap berjalan di Tasikoki.",
      },
    },
    pdf: "/reports/quarterly-2026-q3.pdf",
  },
  {
    id: "2026-q2",
    year: 2026,
    quarter: 2,
    title: { en: "Quarterly Report Q2 2026", id: "Quarterly Report Triwulan II 2026" },
    summary: {
      en: "Restoration moved into its maintenance phase at Temboan, a 2-hectare organic farming area took shape, and surveys began on Bangka Island for the next restoration site. Staff completed new animal-care and field training.",
      id: "Restorasi di Temboan masuk fase perawatan, area pertanian organik 2 hektare mulai dibangun, dan survei di Pulau Bangka dimulai untuk lokasi restorasi berikutnya. Staf juga menyelesaikan pelatihan perawatan satwa dan lapangan.",
    },
    breakdown: {
      restoration: {
        en: "Maintenance on 23 hectares of Trees For All, a new 2-hectare Integrated Organic Farming area, progress on the biochar retort, and three survey missions on Bangka Island.",
        id: "Perawatan 23 hektare Trees For All, area Integrated Organic Farming baru seluas 2 hektare, kemajuan tungku biochar, dan tiga misi survei di Pulau Bangka.",
      },
      conservation: {
        en: "71 sea turtle nests were rescued from April to June. Tasikoki continued rehabilitation, staff training and, with BKSDA, released confiscated wildlife at Batu Putih in Tangkoko.",
        id: "71 sarang penyu diselamatkan pada April sampai Juni. Tasikoki melanjutkan rehabilitasi dan pelatihan staf, dan bersama BKSDA melepasliarkan satwa sitaan di Batu Putih, Tangkoko.",
      },
      education: {
        en: "10 international volunteers joined the Tasikoki programme, and Lokawaya was developed as a year-round space for culture, workshops and local enterprises.",
        id: "10 relawan internasional bergabung di program Tasikoki, dan Lokawaya dikembangkan sebagai ruang sepanjang tahun untuk budaya, lokakarya, dan usaha lokal.",
      },
    },
    pdf: "/reports/quarterly-2026-q2.pdf",
  },
  {
    id: "2026-q1",
    year: 2026,
    quarter: 1,
    title: { en: "Quarterly Report Q1 2026", id: "Quarterly Report Triwulan I 2026" },
    summary: {
      en: "The last 7,000 trees at Trees For All were planted in January, bringing the project to 26,000 trees of 36 species, and the site moved to maintenance. Tasikoki received 35 animals and rescued 22 sea turtle nests.",
      id: "7.000 pohon terakhir di Trees For All ditanam pada Januari, sehingga proyek mencapai 26.000 pohon dari 36 jenis, dan lokasi masuk fase perawatan. Tasikoki menerima 35 satwa dan menyelamatkan 22 sarang penyu.",
    },
    breakdown: {
      restoration: {
        en: "Planting finished at 26,000 trees. The team began replacing trees that did not survive, started an integrated organic farming system and began building a biochar retort.",
        id: "Penanaman selesai di 26.000 pohon. Tim mulai mengganti pohon yang tidak tumbuh, merintis sistem pertanian organik terpadu, dan mulai membangun tungku biochar.",
      },
      conservation: {
        en: "Tasikoki received 35 animals, mostly confiscated from illegal trade. 22 sea turtle nests with 2,364 eggs were rescued.",
        id: "Tasikoki menerima 35 satwa, sebagian besar hasil sitaan perdagangan ilegal. 22 sarang penyu berisi 2.364 telur diselamatkan.",
      },
      education: {
        en: "140 students, 17 international visitors and 55 local visitors learned at Tasikoki, and the team gave lessons at schools in Bitung and Kasawari.",
        id: "140 siswa, 17 pengunjung mancanegara, dan 55 pengunjung lokal belajar di Tasikoki, dan tim memberi pelajaran di sekolah di Bitung dan Kasawari.",
      },
    },
    pdf: "/reports/quarterly-2026-q1.pdf",
  },
]);

export const latestReport = reports[0];
