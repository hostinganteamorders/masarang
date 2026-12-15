"use client";

import { useEffect, useRef, useState } from "react";
import { useVideoActive } from "@/lib/useVideoActive";
import s from "./SoundVideo.module.css";

/**
 * Video berulang dengan suara. Browser hanya mengizinkan putar otomatis bersuara bila pengunjung sudah berinteraksi
 * dengan situs, jadi dicoba bersuara dulu; kalau ditolak, diputar tanpa suara dan tombol "Sound on" muncul.
 * Dijeda saat keluar layar. Bila pengunjung memilih "kurangi gerak", tidak diputar otomatis dan kontrol biasa tampil.
 */
export function SoundVideo({
  url,
  poster,
  title,
  soundOn,
  soundOff,
}: {
  url: string;
  poster?: string;
  title: string;
  soundOn: string;
  soundOff: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const { active, reduced } = useVideoActive(box);

  useEffect(() => {
    const v = video.current;
    if (!v || reduced) return;
    if (!active) {
      v.pause();
      return;
    }
    v.play().catch(() => {
      // Suara ditolak browser: putar tanpa suara dan tawarkan tombol.
      v.muted = true;
      setMuted(true);
      void v.play().catch(() => {});
    });
  }, [active, reduced]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) void v.play().catch(() => {});
  };

  return (
    <div className={s.frame} ref={box}>
      <video
        ref={video}
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={title}
        controls={reduced}
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      >
        <source src={url} />
      </video>
      {!reduced && (
        <button type="button" className={s.sound} onClick={toggle} aria-pressed={!muted}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 9v6h4l5 4V5L7 9H3Z" fill="currentColor" />
            {muted ? (
              <path d="m16 9 5 6m0-6-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            ) : (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            )}
          </svg>
          {muted ? soundOn : soundOff}
        </button>
      )}
    </div>
  );
}
