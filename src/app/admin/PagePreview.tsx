"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Pratinjau di halaman situs yang sebenarnya (versi yang sudah terbit). Perubahan yang belum disimpan ditempelkan ke
 * halaman di dalam bingkai ini, dan bagian yang berubah diberi bingkai berwarna. Hanya tampilan: tidak ada yang disimpan.
 * Situs dan admin satu alamat, jadi dokumen bingkai bisa diubah dari sini.
 */
export type PreviewChange =
  | { kind: "text"; key: string; /** Kemungkinan teks yang sedang tampil di situs (terbit, awal, draf). */ from: string[]; to: string }
  | { kind: "img"; key: string; from: string[]; to: string; focus?: string };

type Found = { el: HTMLElement; node?: Text; base: string; html: string; srcset?: string | null; src?: string; pos?: string };

const norm = (s: string) => s.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/;
const ELS = "h1,h2,h3,h4,h5,h6,p,li,span,a,button,div,td,th,figcaption,blockquote,label,summary,dd,dt,small,strong,em";

function findText(doc: Document, targets: string[]): { el: HTMLElement; node?: Text; base: string } | null {
  const want = targets.map(norm).filter(Boolean);
  if (!want.length) return null;
  const walker = doc.createTreeWalker(doc.body, 4, {
    acceptNode: (n) => (n.parentElement && !SKIP.test(n.parentElement.tagName) ? 1 : 2),
  });
  let n: Node | null;
  while ((n = walker.nextNode())) {
    const t = norm(n.nodeValue ?? "");
    if (t && want.includes(t)) return { node: n as Text, el: n.parentElement as HTMLElement, base: t };
  }
  // Teks dengan huruf tebal atau tautan di dalamnya: cari elemen terdalam yang seluruh isinya cocok.
  let best: { el: HTMLElement; base: string } | null = null;
  for (const el of Array.from(doc.body.querySelectorAll<HTMLElement>(ELS))) {
    if (SKIP.test(el.tagName)) continue;
    const t = norm(el.textContent ?? "");
    if (t && want.includes(t) && (!best || best.el.contains(el))) best = { el, base: t };
  }
  return best;
}

function findImg(doc: Document, srcs: string[]): HTMLImageElement | null {
  const want = srcs.filter(Boolean);
  for (const img of Array.from(doc.images)) {
    let hay = "";
    try {
      hay = decodeURIComponent(`${img.getAttribute("src") ?? ""} ${img.getAttribute("srcset") ?? ""}`);
    } catch {
      hay = `${img.getAttribute("src") ?? ""} ${img.getAttribute("srcset") ?? ""}`;
    }
    if (want.some((s) => hay.includes(s))) return img;
  }
  return null;
}

export function PagePreview({
  pages,
  initialLang,
  changes,
  focusKey,
  onClose,
}: {
  pages: string[];
  initialLang: "en" | "id";
  changes: PreviewChange[];
  focusKey: string | null;
  onClose: () => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const found = useRef(new Map<string, Found>());
  const [lang, setLang] = useState(initialLang);
  const [page, setPage] = useState(pages[0] ?? "");
  // Alamat bingkai yang sudah selesai dimuat; perubahan baru ditempelkan hanya bila sama dengan alamat sekarang.
  const [loadedSrc, setLoadedSrc] = useState("");
  const [note, setNote] = useState("");
  // Bahasa mengikuti kolom yang sedang diedit.
  const [prevInitial, setPrevInitial] = useState(initialLang);
  if (prevInitial !== initialLang) {
    setPrevInitial(initialLang);
    setLang(initialLang);
  }

  // Muat ulang bingkai: lupakan semua bagian yang pernah ditemukan.
  const src = `/${lang}${page}`;
  const ready = loadedSrc === src;
  useEffect(() => {
    found.current = new Map();
  }, [src]);
  // Halaman yang sudah dicoba untuk bagian yang sedang dipilih (dicari otomatis di halaman lain bila tidak ketemu).
  const tried = useRef(new Set<string>());
  useEffect(() => {
    tried.current = new Set();
  }, [focusKey]);

  useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (!doc || !doc.body || !ready) return;
    let focusedMissing = false;
    let focusedEl: HTMLElement | null = null;
    for (const c of changes) {
      let f = found.current.get(c.key);
      if (!f) {
        if (c.kind === "text") {
          const hit = findText(doc, c.from);
          if (hit) f = { ...hit, html: hit.el.innerHTML };
        } else {
          const img = findImg(doc, c.from);
          if (img) f = { el: img, base: "", html: "", srcset: img.getAttribute("srcset"), src: img.getAttribute("src") ?? "", pos: img.style.objectPosition };
        }
        if (f) found.current.set(c.key, f);
      }
      if (!f) {
        if (c.key === focusKey) focusedMissing = true;
        continue;
      }
      const changed = c.kind === "text" ? norm(c.to) !== f.base : c.to !== "" && !c.from.includes(c.to);
      if (c.kind === "text") {
        if (changed) {
          if (f.node) f.node.nodeValue = c.to.replace(/\*\*/g, "");
          else f.el.textContent = c.to.replace(/\*\*/g, "");
        } else if (f.node) f.node.nodeValue = f.base;
        else f.el.innerHTML = f.html;
      } else {
        const img = f.el as HTMLImageElement;
        if (changed) {
          img.removeAttribute("srcset");
          img.removeAttribute("sizes");
          img.src = c.to;
          if (c.focus) img.style.objectPosition = c.focus;
        } else {
          if (f.srcset) img.setAttribute("srcset", f.srcset);
          img.setAttribute("src", f.src ?? "");
          img.style.objectPosition = f.pos ?? "";
        }
      }
      const isFocus = c.key === focusKey;
      f.el.style.outline = isFocus ? "3px solid #e87b36" : changed ? "2px dashed #e87b36" : "";
      f.el.style.outlineOffset = isFocus || changed ? "3px" : "";
      if (isFocus) focusedEl = f.el;
    }
    if (focusedEl) focusedEl.scrollIntoView({ block: "center", behavior: "smooth" });
    if (focusedMissing) {
      tried.current.add(page);
      const next = pages.find((p) => !tried.current.has(p));
      if (next !== undefined) {
        setNote("Mencari di halaman lain…");
        setPage(next);
        return;
      }
    }
    setNote(focusedMissing ? "Bagian ini tidak ditemukan di halaman ini. Coba pilih halaman lain di atas." : "");
  }, [changes, focusKey, ready, page, pages]);

  return (
    <aside className="preview" aria-label="Pratinjau halaman">
      <div className="row" style={{ gap: "0.5rem", marginBottom: "0.5rem" }}>
        <strong>Pratinjau</strong>
        <select aria-label="Halaman" value={page} onChange={(e) => setPage(e.target.value)} style={{ width: "auto", maxWidth: "14rem" }}>
          {pages.map((p) => (
            <option key={p} value={p}>
              {p || "Beranda"}
            </option>
          ))}
        </select>
        <select aria-label="Bahasa halaman" value={lang} onChange={(e) => setLang(e.target.value as "en" | "id")} style={{ width: "auto" }}>
          <option value="id">Indonesia</option>
          <option value="en">English</option>
        </select>
        <span className="spacer" />
        <button type="button" className="btn small" onClick={onClose}>
          Tutup
        </button>
      </div>
      {note && (
        <p className="note warn small" role="status" style={{ margin: "0 0 0.5rem" }}>
          {note}
        </p>
      )}
      <p className="muted small" style={{ margin: "0 0 0.5rem" }}>
        Menampilkan versi yang sudah terbit; perubahan Anda (belum disimpan) ditempelkan dan diberi bingkai oranye. Tampilan
        sempit, seperti tablet.
      </p>
      <iframe
        ref={frame}
        key={src}
        title="Pratinjau halaman situs"
        src={src}
        onLoad={() => {
          // Beri waktu agar halaman selesai tampil (hidrasi) sebelum teksnya diganti.
          window.setTimeout(() => setLoadedSrc(src), 600);
        }}
      />
    </aside>
  );
}
