import { cmsList, cmsValues } from "@/cms/apply";
import type { Fact } from "@/data/site";
import type { L10n } from "@/lib/i18n";

/**
 * Tampilan lokasi dari angkasa dan udara.
 * - "satellite": citra Esri World Imagery. `release` = nomor rilis Esri Wayback (kosong = citra terbaru);
 *   `date` = bulan rilis itu terbit (foto aslinya bisa lebih lama).
 * - "pano": foto panorama 360° dari drone (equirectangular 2:1). `image` = alamat berkas.
 * Titik tengah peta diambil dari koordinat GPS foto drone 2 Nov 2026; admin dapat mengubahnya di Pengaturan.
 */
export type ViewKind = "satellite" | "pano";

export type SiteView = {
  id: string;
  kind: ViewKind;
  /** tttt-bb */
  date: string;
  release: number | null;
  image: string;
  note: L10n;
};

export const siteViewSpot = {
  lat: cmsValues("siteviews.lat", { v: 1.0434, ph: true } as Fact),
  lon: cmsValues("siteviews.lon", { v: 124.9225, ph: true } as Fact),
  zoom: cmsValues("siteviews.zoom", { v: 16 } as Fact),
};

const none: L10n = { en: "", id: "" };

const seed: SiteView[] = [
  { id: "sat-2014-02", kind: "satellite", date: "2014-02", release: 10, image: "", note: none },
  { id: "sat-2017-02", kind: "satellite", date: "2017-02", release: 31026, image: "", note: none },
  { id: "sat-2020-04", kind: "satellite", date: "2020-04", release: 15045, image: "", note: none },
  { id: "sat-2021-02", kind: "satellite", date: "2021-02", release: 9812, image: "", note: none },
  { id: "sat-2022-02", kind: "satellite", date: "2022-02", release: 26083, image: "", note: none },
  { id: "sat-2022-07", kind: "satellite", date: "2022-07", release: 13851, image: "", note: none },
  { id: "sat-2023-06", kind: "satellite", date: "2023-06", release: 47963, image: "", note: none },
  { id: "sat-2024-06", kind: "satellite", date: "2024-06", release: 12428, image: "", note: none },
  { id: "sat-2025-04", kind: "satellite", date: "2025-04", release: 27982, image: "", note: none },
  { id: "sat-2026-05", kind: "satellite", date: "2026-05", release: 10842, image: "", note: none },
  { id: "pano-2025-04", kind: "pano", date: "2025-04", release: null, image: "/photos/site-views/pano-2025-04.jpg", note: { en: "Drone flight, 4 April 2025", id: "Penerbangan drone, 4 April 2025" } },
  { id: "pano-2025-05", kind: "pano", date: "2025-05", release: null, image: "/photos/site-views/pano-2025-05.jpg", note: { en: "Drone flight, 5 May 2025", id: "Penerbangan drone, 5 Mei 2025" } },
  { id: "pano-2025-06", kind: "pano", date: "2025-06", release: null, image: "/photos/site-views/pano-2025-06.jpg", note: { en: "Drone flight, 9 June 2025", id: "Penerbangan drone, 9 Juni 2025" } },
  { id: "pano-2025-07", kind: "pano", date: "2025-07", release: null, image: "/photos/site-views/pano-2025-07.jpg", note: { en: "Drone flight, 4 July 2025", id: "Penerbangan drone, 4 Juli 2025" } },
  { id: "pano-2025-08", kind: "pano", date: "2025-08", release: null, image: "/photos/site-views/pano-2025-08.jpg", note: { en: "Drone flight, 5 August 2025", id: "Penerbangan drone, 5 Agustus 2025" } },
  { id: "pano-2025-10", kind: "pano", date: "2025-10", release: null, image: "/photos/site-views/pano-2025-10.jpg", note: { en: "Drone flight, 28 October 2025", id: "Penerbangan drone, 28 Oktober 2025" } },
  { id: "pano-2026-01", kind: "pano", date: "2026-01", release: null, image: "/photos/site-views/pano-2026-01.jpg", note: { en: "Drone flight, 14 January 2026", id: "Penerbangan drone, 14 Januari 2026" } },
  { id: "pano-2026-02", kind: "pano", date: "2026-02", release: null, image: "/photos/site-views/pano-2026-02.jpg", note: { en: "Drone flight, 10 February 2026", id: "Penerbangan drone, 10 Februari 2026" } },
  { id: "pano-2026-03", kind: "pano", date: "2026-03", release: null, image: "/photos/site-views/pano-2026-03.jpg", note: { en: "Drone flight, 3 March 2026", id: "Penerbangan drone, 3 Maret 2026" } },
  { id: "pano-2026-04", kind: "pano", date: "2026-04", release: null, image: "/photos/site-views/pano-2026-04.jpg", note: { en: "Drone flight, 15 April 2026", id: "Penerbangan drone, 15 April 2026" } },
  { id: "pano-2026-05", kind: "pano", date: "2026-05", release: null, image: "/photos/site-views/pano-2026-05.jpg", note: { en: "Drone flight, 12 May 2026", id: "Penerbangan drone, 12 Mei 2026" } },
  { id: "pano-2026-06", kind: "pano", date: "2026-06", release: null, image: "/photos/site-views/pano-2026-06.jpg", note: { en: "Drone flight, 10 June 2026", id: "Penerbangan drone, 10 Juni 2026" } },
  { id: "pano-2026-07", kind: "pano", date: "2026-07", release: null, image: "/photos/site-views/pano-2026-07.jpg", note: { en: "Drone flight, 7 July 2026", id: "Penerbangan drone, 7 Juli 2026" } },
  { id: "pano-2026-08", kind: "pano", date: "2026-08", release: null, image: "/photos/site-views/pano-2026-08.jpg", note: { en: "Drone flight, 6 August 2026", id: "Penerbangan drone, 6 Agustus 2026" } },
  { id: "pano-2026-09", kind: "pano", date: "2026-09", release: null, image: "/photos/site-views/pano-2026-09.jpg", note: { en: "Drone flight, 2 September 2026", id: "Penerbangan drone, 2 September 2026" } },
  { id: "pano-2026-10", kind: "pano", date: "2026-10", release: null, image: "/photos/site-views/pano-2026-10.jpg", note: { en: "Drone flight, 7 October 2026", id: "Penerbangan drone, 7 Oktober 2026" } },
  { id: "pano-2026-11", kind: "pano", date: "2026-11", release: null, image: "/photos/site-views/pano-2026-11.jpg", note: { en: "Drone flight, 2 November 2026", id: "Penerbangan drone, 2 November 2026" } },
  { id: "pano-2026-12", kind: "pano", date: "2026-12", release: null, image: "/photos/site-views/pano-2026-12.jpg", note: { en: "Drone flight, 14 December 2026", id: "Penerbangan drone, 14 Desember 2026" } },
];

export const siteViews: SiteView[] = cmsList<SiteView>("siteViews", seed);
