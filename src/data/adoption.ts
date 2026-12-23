import type { PhotoKey } from "./photo-catalog";
import type { L10n } from "@/lib/i18n";

/**
 * Pilot "Sahabat Satwa Tasikoki" (diluncurkan 1 Desember 2026). Harga dan paket dari dokumen "Narasi Website".
 * Pendaftaran hanya lewat Google Form (`site.adoptionForm`); situs ini tidak menyimpan data pengadopsi.
 */
export type AdoptGroup = "primates" | "sunbears" | "birds" | "reptiles";
export type AdoptPackage = "tunas" | "dahan" | "rimba";

export const adoptGroupOrder: AdoptGroup[] = ["primates", "sunbears", "birds", "reptiles"];

/** Harga paket (Rp) per kelompok. Paket yang tidak ada = tidak ditawarkan untuk kelompok itu. Rimba berlaku 12 bulan. */
export const adoptPrices: Record<AdoptGroup, Partial<Record<AdoptPackage, number>> & { rimba: number; intlUsd: number }> = {
  primates: { tunas: 450_000, dahan: 800_000, rimba: 1_450_000, intlUsd: 120 },
  sunbears: { dahan: 700_000, rimba: 1_300_000, intlUsd: 100 },
  birds: { tunas: 400_000, dahan: 700_000, rimba: 1_300_000, intlUsd: 100 },
  reptiles: { dahan: 550_000, rimba: 950_000, intlUsd: 80 },
};

/** Harga Rimba per bulan, dibulatkan ke ribuan (Rp121.000, Rp108.000, Rp79.000). */
export const perMonth = (group: AdoptGroup): number => Math.round(adoptPrices[group].rimba / 12 / 1000) * 1000;

/** Harga paket termurah untuk satu kelompok (Rp), dan untuk seluruh kelompok. */
export const lowestPrice = (group: AdoptGroup): number =>
  Math.min(...[adoptPrices[group].tunas, adoptPrices[group].dahan, adoptPrices[group].rimba].filter((n): n is number => typeof n === "number"));
export const lowestPriceAll = (): number => Math.min(...(Object.keys(adoptPrices) as AdoptGroup[]).map(lowestPrice));

export const adoptPackageOrder: AdoptPackage[] = ["tunas", "dahan", "rimba"];

export type AdoptAnimal = {
  id: string;
  group: AdoptGroup;
  /** Nama satwa (individu) atau nama jenis (burung diadopsi per jenis, tanpa nama individu). */
  name: L10n;
  species: L10n;
  latin: string;
  /** Foto dari katalog bila ada. Tanpa foto, kartu menampilkan "foto menyusul". */
  photo?: PhotoKey;
  /** Satwa dengan kartu profil yang belum lengkap. */
  pending?: boolean;
  /** Diadopsi berpasangan sebagai satu adopsi. */
  pair?: boolean;
  /** Diisi dari Naskah Sertifikat & Kartu Profil Satwa (tampil bila ada). */
  iucn?: string;
  arrived?: number;
  story?: L10n;
};

export const adoptAnimals: AdoptAnimal[] = [
  { id: "betty", photo: "adopt-betty", group: "primates", name: { en: "Betty", id: "Betty" }, species: { en: "Siamang", id: "Siamang" }, latin: "Symphalangus syndactylus" },
  { id: "samsu", photo: "adopt-samsu", group: "primates", name: { en: "Samsu", id: "Samsu" }, species: { en: "Siamang", id: "Siamang" }, latin: "Symphalangus syndactylus" },
  { id: "luke", photo: "adopt-luke", group: "primates", name: { en: "Luke", id: "Luke" }, species: { en: "Crested black macaque (yaki)", id: "Yaki" }, latin: "Macaca nigra", pending: true },
  { id: "binbin-bonbon", photo: "adopt-binbin-bonbon", group: "sunbears", name: { en: "Binbin & Bonbon", id: "Binbin & Bonbon" }, species: { en: "Sun bear", id: "Beruang madu" }, latin: "Helarctos malayanus", pair: true },
  { id: "jackson", photo: "adopt-jackson", group: "sunbears", name: { en: "Jackson", id: "Jackson" }, species: { en: "Sun bear", id: "Beruang madu" }, latin: "Helarctos malayanus" },
  { id: "cassowary", group: "birds", name: { en: "Double-wattled cassowary", id: "Kasuari gelambir ganda" }, species: { en: "Adopted by species", id: "Diadopsi per jenis" }, latin: "Casuarius casuarius", photo: "cassowary-portrait" },
  { id: "sea-eagle", group: "birds", name: { en: "White-bellied sea eagle", id: "Elang-laut perut putih" }, species: { en: "Adopted by species", id: "Diadopsi per jenis" }, latin: "Haliaeetus leucogaster", photo: "white-bellied-sea-eagle" },
  { id: "cockatoo", group: "birds", name: { en: "Yellow-crested cockatoo", id: "Kakatua jambul kuning" }, species: { en: "Adopted by species", id: "Diadopsi per jenis" }, latin: "Cacatua sulphurea", photo: "cockatoo-on-its-perch" },
  { id: "bandot", photo: "adopt-bandot", group: "reptiles", name: { en: "Bandot", id: "Bandot" }, species: { en: "Saltwater crocodile", id: "Buaya muara" }, latin: "Crocodylus porosus" },
  { id: "arnold", photo: "adopt-arnold", group: "reptiles", name: { en: "Arnold", id: "Arnold" }, species: { en: "Malaysian giant turtle", id: "Bajuku" }, latin: "Orlitia borneensis" },
];
