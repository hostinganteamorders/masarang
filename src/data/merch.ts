import { cmsList } from "@/cms/apply";
import type { L10n } from "@/lib/i18n";

export type MerchItem = {
  id: string;
  title: L10n;
  body: L10n;
  /** Rupiah */
  price: number;
  /** Foto produk (alamat berkas); kosong = kotak "Foto menyusul". */
  photo: string;
  /** Tautan ke tempat produk dijual (opsional); bila ada, tombol pesan lewat WhatsApp diganti tautan ini. */
  url?: string;
  /** Produk dan harga masih contoh. */
  ph: boolean;
};

/** Produk contoh sampai tim mengirim daftar resmi. Admin dapat menambah, mengubah, atau menghapusnya. */
export const merch: MerchItem[] = cmsList<MerchItem>("merch", [
  {
    id: "t-shirt",
    title: { en: "T-shirt", id: "Kaos" },
    body: {
      en: "Cotton T-shirt printed with a Sulawesi species.",
      id: "Kaos katun bergambar satwa Sulawesi.",
    },
    price: 200_000,
    photo: "/merch/t-shirt.jpg",
    ph: false,
  },
  {
    id: "palm-sugar",
    title: { en: "Palm sugar", id: "Gula aren" },
    body: {
      en: "Palm sugar made by the farmers we work with in Temboan.",
      id: "Gula aren buatan petani mitra kami di Temboan.",
    },
    price: 35_000,
    photo: "/merch/palm-sugar.jpg",
    /** Dijual lewat situs TMS; kartunya menautkan ke sana. */
    url: "https://www.themostsustainable.com",
    ph: false,
  },
]);
